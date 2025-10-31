import React, { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockAISuggest, searchByIngredients } from "@/mock";
import { Wand2, ShoppingCart } from "lucide-react";

export default function RecipeAssistant({ userLocation, radiusKm = 3, onAddToCart, isRegistered }) {
  const [text, setText] = useState("");
  const [useAI, setUseAI] = useState(true);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [aiOut, setAiOut] = useState([]);

  const disabled = useMemo(() => !text.trim(), [text]);

  const run = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      let ai = [];
      if (useAI) {
        const out = await mockAISuggest(text); // MOCKED AI
        ai = out.suggestions || [];
      }
      let cheapest = searchByIngredients(text, userLocation, radiusKm);

      // gating: allow first run for unregistered users; afterwards limit to 1 result
      if (!isRegistered) {
        const count = Number(localStorage.getItem("recipeRuns") || 0) + 1;
        localStorage.setItem("recipeRuns", String(count));
        if (count > 1) {
          cheapest = cheapest.slice(0, 1);
        }
      }

      setAiOut(ai);
      setResults(cheapest);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">🍳 Unesi svoj recept</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Wand2 className="w-4 h-4" /> AI predlozi
          <Switch checked={useAI} onCheckedChange={setUseAI} />
          {useAI ? <Badge className="bg-amber-500 text-white">Demo (mock)</Badge> : null}
        </div>
      </div>
      <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Unesi sastojke, npr: 500g brašna, 3 jaja, mleko..." className="min-h-[100px]" />
      {!isRegistered ? (
        <div className="text-xs text-muted-foreground">Isprobajte prvi recept i automatizaciju, za više morate da se registrujete.</div>
      ) : null}
      <Button disabled={disabled || loading} onClick={run} className="bg-orange-500 hover:bg-orange-600 w-fit">{loading ? "Pretraga..." : "Pronađi najjeftinije"}</Button>

      {useAI && aiOut.length > 0 ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">AI predložene zamene</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {aiOut.map((s, idx) => (
                <Badge key={idx} variant="secondary">{s.from} → {s.to}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}

      <div className="space-y-2">
        {results.length > 0 ? <h3 className="text-base font-medium">Najjeftiniji proizvodi u krugu {radiusKm} km:</h3> : null}
        {results.map((r, idx) => (
          <div key={idx} className="flex items-center justify-between border rounded-md p-2">
            <div>
              <div className="font-medium">{r.name}</div>
              <div className="text-sm text-muted-foreground">{r.store} • {r.price.toFixed(2)} €</div>
            </div>
            <Button size="sm" className="bg-orange-500 hover:bg-orange-600" onClick={() => onAddToCart({ name: r.name, store: r.store, price: r.price })}>
              <ShoppingCart className="w-4 h-4 mr-1" /> Dodaj
            </Button>
          </div>
        ))}
        {results.length === 0 && !loading ? (
          <div className="text-sm text-muted-foreground">Nismo našli proizvode iz recepta u katalogu.</div>
        ) : null}
      </div>
    </div>
  );
}

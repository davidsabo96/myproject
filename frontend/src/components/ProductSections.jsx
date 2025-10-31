import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShoppingCart } from "lucide-react";
import { PRODUCTS, STORES, storesWithinRadius, cheapestOfferForProduct } from "@/mock";

const Section = ({ title, subtitle, children }) => (
  <div className="mb-8">
    <div className="flex items-end gap-3 mb-3">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {subtitle ? <Badge className="bg-orange-500/15 text-orange-600 border-orange-200">{subtitle}</Badge> : null}
    </div>
    {children}
  </div>
);

function rowsFromList(list, rows = 3, perRow = 10) {
  const out = [];
  const needed = rows * perRow;
  const src = list.slice(0, needed);
  for (let r = 0; r < rows; r++) {
    out.push(src.slice(r * perRow, (r + 1) * perRow));
  }
  return out;
}

function CompactProductCard({ p, allowedStores, onAdd }) {
  const best = cheapestOfferForProduct(p, allowedStores);
  const bestStore = STORES.find((s) => s.id === best?.storeId);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="bg-card hover:shadow-md transition-shadow w-[92px] md:w-[160px] lg:w-[180px] cursor-pointer" onClick={() => setOpen(true)}>
        <CardHeader className="p-0">
          <img src={p.img} alt={p.name} className="w-full h-[64px] md:h-[96px] lg:h-[110px] object-cover rounded-t-md" />
        </CardHeader>
        <CardContent className="p-2 md:p-3">
          <div className="flex items-center justify-between mb-1">
            <CardTitle className="text-[11px] md:text-sm font-semibold line-clamp-1">{p.name}</CardTitle>
            {p.type === "sale" ? (
              <Badge className="bg-orange-500 text-white h-5 px-2 text-[10px] md:text-[11px]">Akcija</Badge>
            ) : (
              <Badge variant="secondary" className="h-5 px-2 text-[10px] md:text-[11px]">Redovno</Badge>
            )}
          </div>
          {best ? (
            <div className="text-[10px] md:text-[12px] text-muted-foreground">
              Najniže: <span className="font-medium text-foreground">{best.price.toFixed(2)} €</span>
              {bestStore ? <span className="ml-1 hidden md:inline">@ {bestStore.name}</span> : null}
            </div>
          ) : (
            <div className="text-[10px] text-destructive">Nema u krugu</div>
          )}
          <div className="mt-2">
            <Button size="sm" className="bg-orange-500 hover:bg-orange-600 h-7 px-2 text-[11px] w-full" onClick={(e) => {
              e.stopPropagation();
              if (best && bestStore) onAdd({ name: p.name, store: bestStore.name, price: best.price });
            }}>
              <ShoppingCart className="w-3.5 h-3.5 mr-1" /> Dodaj
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{p.name}</DialogTitle>
            <DialogDescription>Dostupne ponude u izabranom radijusu</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            {p.offers
              .filter((o) => allowedStores.includes(o.storeId))
              .sort((a, b) => a.price - b.price)
              .map((o) => {
                const st = STORES.find((s) => s.id === o.storeId);
                return (
                  <div key={o.storeId} className="flex items-center justify-between border rounded-md p-2">
                    <div className="text-sm">
                      <div className="font-medium">{st?.name}</div>
                      <div className="text-muted-foreground">{o.price.toFixed(2)} €</div>
                    </div>
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600" onClick={() => onAdd({ name: p.name, store: st?.name || "", price: o.price })}>Dodaj</Button>
                  </div>
                );
              })}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function ProductSections({ userLocation, radiusKm = 3, onAddToCart }) {
  const allowedStores = useMemo(() => storesWithinRadius(userLocation, radiusKm).map((s) => s.id), [userLocation, radiusKm]);
  const sale = useMemo(() => PRODUCTS.filter((p) => p.type === "sale"), []);
  const regular = useMemo(() => PRODUCTS.filter((p) => p.type === "regular"), []);

  const saleRows = rowsFromList(sale, 3, 10);
  const regularRows = rowsFromList(regular, 3, 10);

  const Row = ({ items }) => (
    <ScrollArea className="w-full">
      <div className="flex gap-3 pb-2 pr-3 overflow-x-auto">
        {items.map((p) => (
          <CompactProductCard key={p.id} p={p} allowedStores={allowedStores} onAdd={onAddToCart} />
        ))}
      </div>
    </ScrollArea>
  );

  return (
    <div className="space-y-8">
      <Section title="🛒 Akcijski katalog" subtitle="3 reda × 10 proizvoda, 4 vidna (mobilno) sa skrolom">
        <div className="space-y-3">
          {saleRows.map((row, idx) => (
            <Row key={idx} items={row} />
          ))}
        </div>
      </Section>
      <Section title="🛍️ Redovni katalog" subtitle="3 reda × 10 proizvoda, 4 vidna (mobilno) sa skrolom">
        <div className="space-y-3">
          {regularRows.map((row, idx) => (
            <Row key={idx} items={row} />
          ))}
        </div>
      </Section>
    </div>
  );
}

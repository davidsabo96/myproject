import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShoppingCart, Info } from "lucide-react";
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

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export default function ProductSections({ userLocation, radiusKm = 3, onAddToCart }) {
  const [activeProduct, setActiveProduct] = useState(null);
  const [open, setOpen] = useState(false);

  const allowedStores = useMemo(() => storesWithinRadius(userLocation, radiusKm).map((s) => s.id), [userLocation, radiusKm]);

  const sale = useMemo(() => PRODUCTS.filter((p) => p.type === "sale"), []);
  const regular = useMemo(() => PRODUCTS.filter((p) => p.type === "regular"), []);

  // 3 rows x 4 columns per page (12). Smaller cards so 4 are visible before scroll on common widths.
  const perPage = 12;

  const renderPageGrid = (items) => (
    <div
      className="grid grid-rows-3 gap-3 min-w-[720px]"
      style={{ gridTemplateColumns: "repeat(4, 180px)" }}
    >
      {items.map((p) => {
        const best = cheapestOfferForProduct(p, allowedStores);
        const bestStore = STORES.find((s) => s.id === best?.storeId);
        return (
          <Card key={p.id} className="bg-card hover:shadow-md transition-shadow">
            <CardHeader className="p-0">
              <img src={p.img} alt={p.name} className="w-full h-28 object-cover rounded-t-md" />
            </CardHeader>
            <CardContent className="p-2">
              <div className="flex items-center justify-between mb-1">
                <CardTitle className="text-sm font-semibold line-clamp-1">{p.name}</CardTitle>
                {p.type === "sale" ? (
                  <Badge className="bg-orange-500 text-white h-5 px-2 text-[11px]">Akcija</Badge>
                ) : (
                  <Badge variant="secondary" className="h-5 px-2 text-[11px]">Redovno</Badge>
                )}
              </div>
              {best ? (
                <div className="text-[12px] text-muted-foreground">
                  Najniže: <span className="font-medium text-foreground">{best.price.toFixed(2)} €</span>
                  {bestStore ? <span className="ml-1">@ {bestStore.name}</span> : null}
                </div>
              ) : (
                <div className="text-[12px] text-destructive">Nema ponude u krugu</div>
              )}
              <div className="flex gap-2 mt-2">
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600 h-8 px-2 text-[12px]" onClick={() => {
                  if (best && bestStore) {
                    onAddToCart({ name: p.name, store: bestStore.name, price: best.price });
                  }
                }}>
                  <ShoppingCart className="w-4 h-4 mr-1" /> Dodaj
                </Button>
                <Button size="sm" variant="secondary" className="h-8 px-2 text-[12px]" onClick={() => { setActiveProduct(p); setOpen(true); }}>
                  <Info className="w-4 h-4 mr-1" /> Detalji
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  const renderRow = (items) => {
    const pages = chunk(items, perPage);
    return (
      <ScrollArea className="w-full">
        <div className="flex gap-5 pb-2 pr-4 overflow-x-auto">
          {pages.map((page, idx) => (
            <div key={idx} className="flex-shrink-0">
              {renderPageGrid(page)}
            </div>
          ))}
        </div>
      </ScrollArea>
    );
  };

  return (
    <div className="space-y-8">
      <Section title="🛒 Akcijski katalog" subtitle="Top ponude u blizini (10+ proizvoda)">
        {renderRow(sale)}
      </Section>
      <Section title="🛍️ Redovni katalog" subtitle="Standardne cene (10+ proizvoda)">
        {renderRow(regular)}
      </Section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{activeProduct?.name}</DialogTitle>
            <DialogDescription>Lista prodavnica i cena u izabranom radijusu</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            {activeProduct?.offers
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
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600" onClick={() => {
                      onAddToCart({ name: activeProduct.name, store: st?.name || "", price: o.price });
                    }}>Dodaj</Button>
                  </div>
                );
              })}
            {activeProduct && activeProduct.offers.filter((o) => allowedStores.includes(o.storeId)).length === 0 ? (
              <div className="text-sm text-muted-foreground">Nema dostupnih ponuda u izabranom radijusu.</div>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

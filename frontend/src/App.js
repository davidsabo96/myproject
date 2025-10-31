import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import ProductSections from "@/components/ProductSections";
import RecipeAssistant from "@/components/RecipeAssistant";
import MapMarkets from "@/components/MapMarkets";
import { STORES, PDF_CATALOGS } from "@/mock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Crosshair, ShoppingCart, Locate, FileText } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AppPage = () => {
  const { toast } = useToast();
  // location state
  const [coords, setCoords] = useState(() => {
    const raw = localStorage.getItem("coords");
    return raw ? JSON.parse(raw) : { lat: 48.1486, lng: 17.1077 };
  });
  const [address, setAddress] = useState(() => localStorage.getItem("address") || "Bratislava, SK");
  const [radius, setRadius] = useState(() => Number(localStorage.getItem("radius") || 3));

  // auth mock
  const [email, setEmail] = useState("");
  const [registeredEmail, setRegisteredEmail] = useState(() => localStorage.getItem("registeredEmail") || "");

  // cart
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  });

  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.price, 0), [cart]);

  const addToCart = (item) => {
    setCart((prev) => {
      const next = [...prev, { ...item, id: `${item.name}-${item.store}-${Date.now()}` }];
      localStorage.setItem("cart", JSON.stringify(next));
      toast({ title: "Dodat u korpu", description: `${item.name} @ ${item.store}` });
      return next;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const next = prev.filter((i) => i.id !== id);
      localStorage.setItem("cart", JSON.stringify(next));
      return next;
    });
  };

  const register = (e) => {
    e?.preventDefault?.();
    if (!email.trim()) return;
    localStorage.setItem("registeredEmail", email.trim());
    setRegisteredEmail(email.trim());
    toast({ title: "Registracija uspešna", description: email.trim() });
  };

  // get hello from backend just to verify wiring (no dependency)
  useEffect(() => {
    const helloWorldApi = async () => {
      try {
        const response = await axios.get(`${API}/`);
        console.log(response.data.message);
      } catch (e) {
        console.warn("Backend ping failed (ok for now):", e?.message || e);
      }
    };
    helloWorldApi();
  }, []);

  // auto geolocation
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCoords(next);
        localStorage.setItem("coords", JSON.stringify(next));
      },
      () => {},
      { enableHighAccuracy: true, timeout: 5000 },
    );
  }, []);

  const useCurrent = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      setCoords(next);
      localStorage.setItem("coords", JSON.stringify(next));
      toast({ title: "Lokacija ažurirana" });
    });
  };

  const handleManualAddress = (val) => {
    setAddress(val);
    localStorage.setItem("address", val);
    const parts = val.split(",").map((s) => s.trim());
    if (parts.length === 2) {
      const lat = parseFloat(parts[0]);
      const lng = parseFloat(parts[1]);
      if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
        const next = { lat, lng };
        setCoords(next);
        localStorage.setItem("coords", JSON.stringify(next));
      }
    }
  };

  const radiusChange = (v) => {
    const next = v?.[0] || 3;
    setRadius(next);
    localStorage.setItem("radius", String(next));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-white/80 header-blur">
        <div className="container-page flex items-center gap-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-orange-500 text-white grid place-items-center font-bold">K</div>
            <div className="flex flex-col">
              <span className="font-semibold logo-text leading-4">Katalozi</span>
              <span className="text-xs text-muted-foreground leading-4">PWA za markete</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 mx-3">
            {!registeredEmail ? (
              <form onSubmit={register} className="flex items-center gap-2">
                <Input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email za registraciju" className="w-[220px]" />
                <Button type="submit" className="bg-orange-500 hover:bg-orange-600">Registruj se</Button>
              </form>
            ) : (
              <Badge variant="secondary">Registrovan: {registeredEmail}</Badge>
            )}
          </div>

          <div className="flex-1" />

          <div className="hidden md:flex items-center gap-2">
            <Badge variant="secondary" className="badge-dot">Slovačka • Bratislava</Badge>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <Input value={address} onChange={(e) => handleManualAddress(e.target.value)} placeholder="Unesi adresu ili lat, lng" className="w-[260px]" />
              <Button variant="secondary" onClick={useCurrent}>
                <Crosshair className="w-4 h-4 mr-1" /> Trenutna
              </Button>
            </div>
            <div className="w-[180px] flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Radijus: {radius} km</span>
              <Slider value={[radius]} min={1} max={10} step={1} onValueChange={radiusChange} />
            </div>
          </div>

          <Sheet open={cartOpen} onOpenChange={setCartOpen}>
            <SheetTrigger asChild>
              <Button className="relative bg-orange-500 hover:bg-orange-600">
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 ? (
                  <span className="absolute -top-2 -right-2 text-[10px] bg-black text-white rounded-full h-5 w-5 grid place-items-center">
                    {cart.length}
                  </span>
                ) : null}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Korpa</SheetTitle>
              </SheetHeader>
              <div className="mt-4 space-y-2">
                {cart.length === 0 ? (
                  <div className="text-sm text-muted-foreground">Korpa je prazna.</div>
                ) : (
                  cart.map((it) => (
                    <div key={it.id} className="flex items-center justify-between border rounded-md p-2">
                      <div>
                        <div className="font-medium">{it.name}</div>
                        <div className="text-sm text-muted-foreground">{it.store} • {it.price.toFixed(2)} €</div>
                      </div>
                      <Button variant="secondary" size="sm" onClick={() => removeFromCart(it.id)}>Ukloni</Button>
                    </div>
                  ))
                )}
                <div className="pt-2 border-t flex items-center justify-between font-medium">
                  <span>Ukupno</span>
                  <span>{cartTotal.toFixed(2)} €</span>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Mobile controls */}
        <div className="container-page md:hidden flex flex-col gap-2 pb-3">
          {!registeredEmail ? (
            <form onSubmit={register} className="flex items-center gap-2">
              <Input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email za registraciju" />
              <Button type="submit" className="bg-orange-500 hover:bg-orange-600">Registruj</Button>
            </form>
          ) : (
            <Badge variant="secondary">Registrovan: {registeredEmail}</Badge>
          )}
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <Input value={address} onChange={(e) => handleManualAddress(e.target.value)} placeholder="Unesi adresu ili lat, lng" />
            <Button variant="secondary" onClick={useCurrent}><Locate className="w-4 h-4" /></Button>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">Radijus: {radius} km</span>
            <Slider value={[radius]} min={1} max={10} step={1} onValueChange={radiusChange} />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container-page space-y-10">
        <ProductSections userLocation={coords} radiusKm={radius} onAddToCart={addToCart} />

        <RecipeAssistant userLocation={coords} radiusKm={radius} onAddToCart={addToCart} isRegistered={!!registeredEmail} />

        {/* PDF catalogs */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <h2 className="text-xl font-semibold">PDF Katalozi</h2>
          </div>
          <div className="space-y-8">
            {Object.entries(PDF_CATALOGS).map(([market, items]) => (
              <Card key={market} className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{market}</span>
                    <Badge variant="secondary">{items.length} kataloga</Badge>
                  </div>
                </div>
                <Carousel className="w-full">
                  <CarouselContent>
                    {items.map((it, idx) => (
                      <CarouselItem key={idx} className="basis-1/2 lg:basis-1/4">
                        <PdfCard title={it.title} url={it.url} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </Card>
            ))}
          </div>
        </section>

        {/* Map section below catalogs - ideal za pregled lokacije bez smetnje */}
        <MapMarkets initialCoords={coords} />
      </main>

      <footer className="mt-16 border-t">
        <div className="container-page py-6 text-xs text-muted-foreground">© {new Date().getFullYear()} Katalozi PWA • Demo (front-end mock)</div>
      </footer>

      <Toaster />
    </div>
  );
};

function PdfCard({ title, url }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="border rounded-md p-3 hover:shadow-sm transition cursor-pointer" onClick={() => setOpen(true)}>
        <div className="aspect-[3/2] bg-muted grid place-items-center rounded-md mb-2">
          <FileText className="w-8 h-8 text-muted-foreground" />
        </div>
        <div className="text-sm font-medium line-clamp-1">{title}</div>
        <div className="text-xs text-muted-foreground">Klikni da otvoriš</div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl h-[80vh] p-0 overflow-hidden">
          <DialogHeader className="px-4 pt-4">
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          <iframe src={`${url}#view=FitH&toolbar=0&navpanes=0&scrollbar=0`} title={title} className="w-full h-[calc(100%-52px)] border-t" />
        </DialogContent>
      </Dialog>
    </>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppPage />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

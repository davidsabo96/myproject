// Mock data and helpers for the PWA catalogs app
// NOTE: This is purely mocked on the frontend. No backend or external APIs are called yet.

export const STORES = [
  { id: "lidl1", name: "Lidl", lat: 48.1578, lng: 17.1289 },
  { id: "kaufland1", name: "Kaufland", lat: 48.145, lng: 17.119 },
  { id: "tesco1", name: "Tesco", lat: 48.1589, lng: 17.1075 },
  { id: "billa1", name: "Billa", lat: 48.1512, lng: 17.135 },
  { id: "metro1", name: "Metro", lat: 48.175, lng: 17.1505 },
  { id: "coop1", name: "Coop", lat: 48.1395, lng: 17.1182 },
  { id: "terno1", name: "Terno", lat: 48.1602, lng: 17.1455 },
];

const img = (label) => `https://placehold.co/600x400/png?text=${encodeURIComponent(label)}`;

export const PRODUCTS = [
  // Akcijski
  { id: "p_banane", name: "Banane", img: img("Banane"), type: "sale", offers: [
    { storeId: "tesco1", price: 1.10 }, { storeId: "kaufland1", price: 1.15 }, { storeId: "lidl1", price: 1.05 }
  ]},
  { id: "p_jabuke", name: "Jabuke", img: img("Jabuke"), type: "sale", offers: [
    { storeId: "tesco1", price: 1.20 }, { storeId: "kaufland1", price: 1.25 }
  ]},
  { id: "p_kruh", name: "Kruh", img: img("Kruh"), type: "sale", offers: [
    { storeId: "billa1", price: 0.70 }, { storeId: "lidl1", price: 0.75 }
  ]},
  { id: "p_mleko", name: "Mleko", img: img("Mleko"), type: "sale", offers: [
    { storeId: "tesco1", price: 0.90 }, { storeId: "lidl1", price: 0.88 }
  ]},
  { id: "p_sok", name: "Sok", img: img("Sok"), type: "sale", offers: [
    { storeId: "billa1", price: 1.50 }, { storeId: "kaufland1", price: 1.45 }
  ]},
  { id: "p_sir", name: "Sir", img: img("Sir"), type: "sale", offers: [
    { storeId: "tesco1", price: 2.20 }, { storeId: "lidl1", price: 2.15 }
  ]},
  { id: "p_sunka", name: "Šunka", img: img("Šunka"), type: "sale", offers: [
    { storeId: "kaufland1", price: 1.90 }, { storeId: "billa1", price: 1.85 }
  ]},
  { id: "p_jogurt", name: "Jogurt", img: img("Jogurt"), type: "sale", offers: [
    { storeId: "tesco1", price: 0.95 }, { storeId: "lidl1", price: 0.92 }
  ]},
  { id: "p_cokolada", name: "Čokolada", img: img("Čokolada"), type: "sale", offers: [
    { storeId: "coop1", price: 1.20 }, { storeId: "tesco1", price: 1.25 }, { storeId: "lidl1", price: 1.18 }
  ]},
  { id: "p_maslac", name: "Maslac", img: img("Maslac"), type: "sale", offers: [
    { storeId: "billa1", price: 2.10 }, { storeId: "kaufland1", price: 2.05 }
  ]},
  { id: "p_secer", name: "Šećer", img: img("Šećer"), type: "sale", offers: [
    { storeId: "tesco1", price: 0.85 }, { storeId: "metro1", price: 0.80 }, { storeId: "lidl1", price: 0.82 }
  ]},
  { id: "p_piletina", name: "Piletina", img: img("Piletina"), type: "sale", offers: [
    { storeId: "kaufland1", price: 4.50 }, { storeId: "tesco1", price: 4.60 }
  ]},

  // Redovni
  { id: "p_ulje", name: "Ulje", img: img("Ulje"), type: "regular", offers: [
    { storeId: "lidl1", price: 2.00 }, { storeId: "tesco1", price: 1.95 }, { storeId: "coop1", price: 2.05 }
  ]},
  { id: "p_brasno", name: "Brašno", img: img("Brašno"), type: "regular", offers: [
    { storeId: "tesco1", price: 1.10 }, { storeId: "billa1", price: 1.08 }, { storeId: "terno1", price: 1.12 }
  ]},
  { id: "p_so", name: "So", img: img("So"), type: "regular", offers: [
    { storeId: "billa1", price: 0.40 }, { storeId: "lidl1", price: 0.42 }, { storeId: "coop1", price: 0.41 }
  ]},
  { id: "p_paradajz", name: "Paradajz", img: img("Paradajz"), type: "regular", offers: [
    { storeId: "kaufland1", price: 2.50 }, { storeId: "tesco1", price: 2.45 }, { storeId: "metro1", price: 2.55 }
  ]},
  { id: "p_pirinac", name: "Pirinač", img: img("Pirinač"), type: "regular", offers: [
    { storeId: "metro1", price: 1.60 }, { storeId: "lidl1", price: 1.55 }, { storeId: "coop1", price: 1.62 }
  ]},
  { id: "p_krompir", name: "Krompir", img: img("Krompir"), type: "regular", offers: [
    { storeId: "tesco1", price: 1.30 }, { storeId: "lidl1", price: 1.28 }, { storeId: "terno1", price: 1.35 }
  ]},
  { id: "p_mrkva", name: "Mrkva", img: img("Mrkva"), type: "regular", offers: [
    { storeId: "kaufland1", price: 1.20 }, { storeId: "billa1", price: 1.18 }, { storeId: "coop1", price: 1.25 }
  ]},
  { id: "p_jaja", name: "Jaja", img: img("Jaja"), type: "regular", offers: [
    { storeId: "tesco1", price: 2.80 }, { storeId: "lidl1", price: 2.75 }, { storeId: "terno1", price: 2.78 }
  ]},
  { id: "p_luk", name: "Luk", img: img("Luk"), type: "regular", offers: [
    { storeId: "coop1", price: 0.90 }, { storeId: "tesco1", price: 0.95 }
  ]},
  { id: "p_pavlaka", name: "Pavlaka", img: img("Pavlaka"), type: "regular", offers: [
    { storeId: "billa1", price: 1.20 }, { storeId: "kaufland1", price: 1.18 }
  ]},
  { id: "p_sirce", name: "Sirće", img: img("Sirće"), type: "regular", offers: [
    { storeId: "tesco1", price: 0.75 }, { storeId: "lidl1", price: 0.70 }
  ]},
  { id: "p_testenina", name: "Testenina", img: img("Testenina"), type: "regular", offers: [
    { storeId: "metro1", price: 1.10 }, { storeId: "kaufland1", price: 1.12 }
  ]},
];

export const PDF_CATALOGS = {
  Lidl: [
    { title: "Akcija Pon-Pet", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Vikend Akcija", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Specijal za Meso", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Sezonska Akcija", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
  ],
  Kaufland: [
    { title: "Akcija Pon-Pet", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Vikend Akcija", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Specijal za Voće", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
  ],
  Tesco: [
    { title: "Akcija Pon-Pet", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Vikend Akcija", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
  ],
  Billa: [
    { title: "Akcija Pon-Pet", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Vikend Akcija", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
  ],
  Metro: [
    { title: "Akcija Pon-Pet", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
    { title: "Vikend Akcija", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
  ],
  Coop: [
    { title: "Nedeljna ponuda", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
  ],
  Terno: [
    { title: "Vikend specijal", url: "https://api.printnode.com/static/test/pdf/multipage.pdf" },
  ],
};

export function haversineKm(a, b) {
  if (!a || !b || a.lat == null || b.lat == null) return Infinity;
  const toRad = (x) => (x * Math.PI) / 180;
  const R = 6371; // km
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function storesWithinRadius(userLocation, radiusKm) {
  return STORES.filter((s) => haversineKm(userLocation, { lat: s.lat, lng: s.lng }) <= radiusKm);
}

export function cheapestOfferForProduct(product, allowedStoreIds) {
  const candidates = product.offers.filter((o) => allowedStoreIds.includes(o.storeId));
  if (!candidates.length) return null;
  return candidates.reduce((min, o) => (o.price < min.price ? o : min));
}

export function searchByIngredients(ingredients, userLocation, radiusKm) {
  const allowedStores = storesWithinRadius(userLocation, radiusKm).map((s) => s.id);
  const terms = ingredients
    .split(/[\,\n]/)
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);

  const matched = PRODUCTS.filter((p) => terms.some((t) => p.name.toLowerCase().includes(t)));
  const results = matched
    .map((p) => {
      const cheapest = cheapestOfferForProduct(p, allowedStores);
      if (!cheapest) return null;
      const store = STORES.find((s) => s.id === cheapest.storeId);
      return {
        productId: p.id,
        name: p.name,
        store: store?.name || "",
        price: cheapest.price,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.price - b.price);

  return results;
}

// Very simple mocked "AI" suggestor to demonstrate UX; will be replaced by real LLM later
export async function mockAISuggest(recipeText) {
  const text = recipeText.toLowerCase();
  const base = PRODUCTS.map((p) => p.name.toLowerCase());
  const found = base.filter((n) => text.includes(n));
  const suggestions = [];
  if (found.includes("brašno")) suggestions.push({ from: "Brašno", to: "Integralno brašno" });
  if (found.includes("mleko")) suggestions.push({ from: "Mleko", to: "Biljno mleko" });
  if (found.includes("sir")) suggestions.push({ from: "Sir", to: "Posni sir" });
  if (found.includes("šećer")) suggestions.push({ from: "Šećer", to: "Smeđi šećer" });
  return { suggestions };
}

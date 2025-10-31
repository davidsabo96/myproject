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

export const PRODUCTS = [
  // Akcijski
  { id: "p_banane", name: "Banane", img: "https://images.unsplash.com/photo-1571772805064-207c8435df79?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "tesco1", price: 1.10 }, { storeId: "kaufland1", price: 1.15 }, { storeId: "lidl1", price: 1.05 }
  ]},
  { id: "p_jabuke", name: "Jabuke", img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "tesco1", price: 1.20 }, { storeId: "kaufland1", price: 1.25 }
  ]},
  { id: "p_kruh", name: "Kruh", img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "billa1", price: 0.70 }, { storeId: "lidl1", price: 0.75 }
  ]},
  { id: "p_mleko", name: "Mleko", img: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "tesco1", price: 0.90 }, { storeId: "lidl1", price: 0.88 }
  ]},
  { id: "p_sok", name: "Sok", img: "https://images.unsplash.com/photo-1571070851186-7c1b42a74435?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "billa1", price: 1.50 }, { storeId: "kaufland1", price: 1.45 }
  ]},
  { id: "p_sir", name: "Sir", img: "https://images.unsplash.com/photo-1604908176997-43191223e1d9?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "tesco1", price: 2.20 }, { storeId: "lidl1", price: 2.15 }
  ]},
  { id: "p_sunka", name: "Šunka", img: "https://images.unsplash.com/photo-1615937691194-97dbd2f1b9bd?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "kaufland1", price: 1.90 }, { storeId: "billa1", price: 1.85 }
  ]},
  { id: "p_jogurt", name: "Jogurt", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=300&auto=format&fit=crop", type: "sale", offers: [
    { storeId: "tesco1", price: 0.95 }, { storeId: "lidl1", price: 0.92 }
  ]},
  // Redovni
  { id: "p_ulje", name: "Ulje", img: "https://images.unsplash.com/photo-1615486363876-6f8b12b5a92e?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "lidl1", price: 2.00 }, { storeId: "tesco1", price: 1.95 }, { storeId: "coop1", price: 2.05 }
  ]},
  { id: "p_brasno", name: "Brašno", img: "https://images.unsplash.com/photo-1589733900485-cabf59f06ddb?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "tesco1", price: 1.10 }, { storeId: "billa1", price: 1.08 }, { storeId: "terno1", price: 1.12 }
  ]},
  { id: "p_so", name: "So", img: "https://images.unsplash.com/photo-1541178735493-479c1a27ed4f?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "billa1", price: 0.40 }, { storeId: "lidl1", price: 0.42 }, { storeId: "coop1", price: 0.41 }
  ]},
  { id: "p_paradajz", name: "Paradajz", img: "https://images.unsplash.com/photo-1546470426-9f6043d95e58?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "kaufland1", price: 2.50 }, { storeId: "tesco1", price: 2.45 }, { storeId: "metro1", price: 2.55 }
  ]},
  { id: "p_pirinac", name: "Pirinač", img: "https://images.unsplash.com/photo-1604335399105-a0d7b2409d5d?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "metro1", price: 1.60 }, { storeId: "lidl1", price: 1.55 }, { storeId: "coop1", price: 1.62 }
  ]},
  { id: "p_krompir", name: "Krompir", img: "https://images.unsplash.com/photo-1584270354949-c26b0e8c6b4a?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "tesco1", price: 1.30 }, { storeId: "lidl1", price: 1.28 }, { storeId: "terno1", price: 1.35 }
  ]},
  { id: "p_mrkva", name: "Mrkva", img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "kaufland1", price: 1.20 }, { storeId: "billa1", price: 1.18 }, { storeId: "coop1", price: 1.25 }
  ]},
  { id: "p_jaja", name: "Jaja", img: "https://images.unsplash.com/photo-1517959105821-eaf2591984dd?q=80&w=300&auto=format&fit=crop", type: "regular", offers: [
    { storeId: "tesco1", price: 2.80 }, { storeId: "lidl1", price: 2.75 }, { storeId: "terno1", price: 2.78 }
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
    .split(/[,\n]/)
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
  // Look for known items and propose one substitution if exists
  const text = recipeText.toLowerCase();
  const base = PRODUCTS.map((p) => p.name.toLowerCase());
  const found = base.filter((n) => text.includes(n));
  const suggestions = [];
  if (found.includes("brašno")) suggestions.push({ from: "Brašno", to: "Integralno brašno" });
  if (found.includes("mleko")) suggestions.push({ from: "Mleko", to: "Biljno mleko" });
  if (found.includes("sir")) suggestions.push({ from: "Sir", to: "Posni sir" });
  return { suggestions };
}

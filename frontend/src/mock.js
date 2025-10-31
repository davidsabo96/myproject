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

const img = (label) => `https://placehold.co/300x200/png?text=${encodeURIComponent(label)}`;

function pickStores(n = 3) {
  const ids = STORES.map((s) => s.id);
  const out = new Set();
  while (out.size < Math.min(n, ids.length)) {
    out.add(ids[Math.floor(Math.random() * ids.length)]);
  }
  return Array.from(out);
}

function priceFromBase(base) {
  const delta = (Math.random() * 0.4 - 0.2) * base; // ±20%
  return Math.max(0.2, +(base + delta).toFixed(2));
}

function makeProduct(name, type, idx) {
  const base = type === "sale" ? 2.0 : 2.2; // arbitrary base
  const stores = pickStores(3);
  const offers = stores.map((sid, i) => ({ storeId: sid, price: priceFromBase(base + i * 0.1) }));
  return {
    id: `${type}_${name}_${idx}`.replace(/\s+/g, "_"),
    name,
    img: img(name),
    type,
    offers,
  };
}

const SALE_NAMES = [
  "Banane","Jabuke","Kruh","Mleko","Sok","Sir","Šunka","Jogurt","Čokolada","Maslac",
  "Šećer","Piletina","Kafa","Čips","Tuna","Pecivo","Keks","Puding","Majonez","Kečap"
];
const REGULAR_NAMES = [
  "Ulje","Brašno","So","Paradajz","Pirinač","Krompir","Mrkva","Jaja","Luk","Pavlaka",
  "Sirće","Testenina","Pasulj","Grašak","Soja","Paprika","Krastavac","Kupus","Nutelа","Jogurt"
];

function buildList(names, type, count) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const baseName = names[i % names.length];
    const name = i < names.length ? baseName : `${baseName} ${Math.floor(i / names.length) + 1}`;
    list.push(makeProduct(name, type, i));
  }
  return list;
}

export const PRODUCTS = [
  ...buildList(SALE_NAMES, "sale", 30),
  ...buildList(REGULAR_NAMES, "regular", 30),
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

// Mocked AI
export async function mockAISuggest(recipeText) {
  const text = recipeText.toLowerCase();
  const suggestions = [];
  if (text.includes("brašno")) suggestions.push({ from: "Brašno", to: "Integralno brašno" });
  if (text.includes("mleko")) suggestions.push({ from: "Mleko", to: "Biljno mleko" });
  if (text.includes("sir")) suggestions.push({ from: "Sir", to: "Posni sir" });
  if (text.includes("šećer")) suggestions.push({ from: "Šećer", to: "Smeđi šećer" });
  return { suggestions };
}

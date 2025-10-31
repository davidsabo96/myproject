import React, { useEffect, useRef, useState } from "react";

// Lightweight Leaflet loader without extra deps
function useLeaflet() {
  const [ready, setReady] = useState(!!window.L);
  useEffect(() => {
    if (window.L) { setReady(true); return; }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () => setReady(true);
    document.body.appendChild(script);
    return () => {
      try { document.head.removeChild(link); } catch {}
      try { document.body.removeChild(script); } catch {}
    };
  }, []);
  return ready;
}

const LOCATIONIQ_TOKEN = "pk.8c538d1daf4105202238f8bd2965d021"; // provided token (for demo only)
const OVERPASS_ENDPOINTS = [
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass-api.de/api/interpreter",
  "https://overpass.openstreetmap.fr/api/interpreter",
];
const RADIUS_METERS = 5000;
const MAX_RESULTS = 50;
const BRAND_REGEX = "Tesco|Kaufland|Coop|Jednota|Billa|Lidl|Aldi|Spar";

function distanceMeters(lat1,lon1,lat2,lon2){
  const R = 6371e3; const toRad = v=>v*Math.PI/180;
  const φ1=toRad(lat1), φ2=toRad(lat2); const Δφ=toRad(lat2-lat1), Δλ=toRad(lon2-lon1);
  const a = Math.sin(Δφ/2)**2 + Math.cos(φ1)*Math.cos(φ2)*Math.sin(Δλ/2)**2; const c = 2*Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R*c;
}

export default function MapMarkets({ initialCoords }) {
  const ready = useLeaflet();
  const mapRef = useRef(null);
  const marketsLayerRef = useRef(null);
  const circleRef = useRef(null);
  const userMarkerRef = useRef(null);
  const [status, setStatus] = useState("--");
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!ready || mapRef.current) return;
    const L = window.L;
    const map = L.map("mapContainer").setView([initialCoords?.lat || 48.1486, initialCoords?.lng || 17.1077], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
    marketsLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    // locate immediately
    locateAndLoad();
  }, [ready]);

  function setUser(lat, lon, label) {
    const L = window.L; const map = mapRef.current; if (!L || !map) return;
    if (userMarkerRef.current) userMarkerRef.current.setLatLng([lat, lon]);
    else userMarkerRef.current = L.marker([lat, lon]).addTo(map);
    userMarkerRef.current.bindPopup(label || "Vi ste ovde");
    map.setView([lat, lon], 14);
    if (circleRef.current) { map.removeLayer(circleRef.current); }
    circleRef.current = L.circle([lat, lon], { radius: RADIUS_METERS, color: '#1976d2', fill:false }).addTo(marketsLayerRef.current);
  }

  async function fetchOverpass(query){
    for (const url of OVERPASS_ENDPOINTS){
      try {
        const t0 = performance.now();
        const res = await fetch(url, { method: 'POST', body: query });
        const t1 = performance.now();
        if (!res.ok) throw new Error("HTTP "+res.status);
        const data = await res.json();
        return {data, elapsed: Math.round(t1-t0), endpoint: url};
      } catch (e) { /* try next */ }
    }
    throw new Error("Overpass mirrors down");
  }

  function shopRegex(){ return filter || "supermarket|convenience|bakery|butcher|deli|greengrocer"; }

  function buildQuery(lat, lon){
    return `
      [out:json][timeout:25];
      (
        node["shop"~"${shopRegex()}"](around:${RADIUS_METERS},${lat},${lon});
        way["shop"~"${shopRegex()}"](around:${RADIUS_METERS},${lat},${lon});
        node["brand"~"${BRAND_REGEX}"](around:${RADIUS_METERS},${lat},${lon});
        way["brand"~"${BRAND_REGEX}"](around:${RADIUS_METERS},${lat},${lon});
      );
      out center ${MAX_RESULTS};
    `;
  }

  async function loadAround(lat, lon){
    const L = window.L; const map = mapRef.current; if (!L || !map) return;
    setStatus("Učitavam...");
    const query = buildQuery(lat, lon);
    try{
      const {data, elapsed, endpoint} = await fetchOverpass(query);
      const elems = data.elements || [];
      const markets = elems.map(el => {
        const lt = ('lat' in el) ? el.lat : (el.center && el.center.lat);
        const ln = ('lon' in el) ? el.lon : (el.center && el.center.lon);
        if (lt == null || ln == null) return null;
        const name = (el.tags && (el.tags.name || el.tags.brand)) || "Nepoznati objekat";
        const shop = (el.tags && el.tags.shop) || (el.tags && el.tags.brand) || "radnja";
        return { id: el.id, lat: lt, lon: ln, name, shop };
      }).filter(Boolean).map(m => ({...m, distance: distanceMeters(lat, lon, m.lat, m.lon)})).sort((a,b)=>a.distance-b.distance).slice(0, MAX_RESULTS);

      // draw
      marketsLayerRef.current.clearLayers();
      markets.forEach(m => {
        const marker = L.marker([m.lat, m.lon]).addTo(marketsLayerRef.current);
        const distText = (m.distance<1000) ? `${Math.round(m.distance)} m` : `${(m.distance/1000).toFixed(2)} km`;
        marker.bindPopup(`<b>${m.name}</b><br>${m.shop}<br>Udaljenost: ${distText}`);
      });

      setList(markets);
      setStatus(`${markets.length} radnji • ${elapsed} ms @ ${endpoint.replace('https://','')}`);
    } catch(e){ setStatus("Greška pri dohvatu podataka"); }
  }

  function locateAndLoad(){
    if (!navigator.geolocation){ setStatus("Geolokacija nije podržana"); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      const lat = pos.coords.latitude, lon = pos.coords.longitude;
      setUser(lat, lon, "Vi ste ovde");
      loadAround(lat, lon);
    }, _err => {
      // fallback to initial coords
      setUser(initialCoords?.lat || 48.1486, initialCoords?.lng || 17.1077);
      loadAround(initialCoords?.lat || 48.1486, initialCoords?.lng || 17.1077);
    }, { enableHighAccuracy: true, timeout: 10000 });
  }

  async function onSearch(){
    if (!q.trim() || !LOCATIONIQ_TOKEN) return;
    try{
      const url = `https://us1.locationiq.com/v1/autocomplete.php?key=${encodeURIComponent(LOCATIONIQ_TOKEN)}&q=${encodeURIComponent(q)}&format=json&limit=1`;
      const r = await fetch(url); if (!r.ok) throw new Error("autocomplete fail");
      const [p] = await r.json(); if (!p) return;
      const lat = Number(p.lat), lon = Number(p.lon);
      setUser(lat, lon, p.display_name);
      loadAround(lat, lon);
    }catch(e){ setStatus("Greška pretrage"); }
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-semibold">📍 Najbliži marketi (mapa)</h2>
        <span className="text-xs text-muted-foreground">5 km radijus</span>
      </div>
      <div className="flex flex-col md:flex-row gap-2 md:items-center">
        <input className="border rounded-md px-3 py-2 text-sm w-full md:w-[320px]" placeholder="Unesi adresu ili mesto" value={q} onChange={(e)=>setQ(e.target.value)} />
        <select className="border rounded-md px-3 py-2 text-sm w-full md:w-[200px]" value={filter} onChange={(e)=>setFilter(e.target.value)}>
          <option value="">Sve radnje</option>
          <option value="supermarket">Supermarket</option>
          <option value="convenience">Prodavnica (convenience)</option>
          <option value="bakery">Pekara</option>
          <option value="butcher">Mesara</option>
          <option value="deli">Delikates</option>
          <option value="greengrocer">Pijaca / Voće i povrće</option>
        </select>
        <button className="bg-orange-500 hover:bg-orange-600 text-white rounded-md px-3 py-2 text-sm" onClick={locateAndLoad}>🔄 Lokacija</button>
        <button className="border rounded-md px-3 py-2 text-sm" onClick={onSearch}>🔎 Pretraga</button>
        <div className="text-xs text-muted-foreground">{status}</div>
      </div>
      <div id="mapContainer" className="w-full h-[360px] md:h-[520px] rounded-md border overflow-hidden"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {list.map((m) => {
          const distText = (m.distance<1000) ? `${Math.round(m.distance)} m` : `${(m.distance/1000).toFixed(2)} km`;
          return (
            <div key={m.id} className="border rounded-md p-2 flex items-center justify-between">
              <div>
                <div className="font-medium">{m.name}</div>
                <div className="text-xs text-muted-foreground">{m.shop}</div>
              </div>
              <div className="text-sm">{distText}</div>
            </div>
          );
        })}
        {list.length===0 ? <div className="text-sm text-muted-foreground">Lista najbližih radnji će se pojaviti ovde.</div> : null}
      </div>
    </section>
  );
}

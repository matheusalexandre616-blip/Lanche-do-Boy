// Distância de entrega pela rua (OpenRouteService), assinada para o banco conferir.
// A chave do ORS e o segredo da assinatura ficam só nas variáveis de ambiente do Vercel.
const crypto = require('crypto');
const STORE = { lat: +(process.env.STORE_LAT || -19.8841297), lng: +(process.env.STORE_LNG || -44.0290117) };

function reta(a, b) {
  const R = 6371, r = x => x * Math.PI / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

module.exports = async (req, res) => {
  const lat = Number(req.query.lat), lng = Number(req.query.lng);
  if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return res.status(400).json({ error: 'coordenadas inválidas' });
  const dest = { lat: +lat.toFixed(5), lng: +lng.toFixed(5) };
  if (reta(STORE, dest) > 40) return res.status(200).json({ far: true, km: +reta(STORE, dest).toFixed(1) });
  const key = process.env.ORS_KEY, sec = process.env.FRETE_SECRET;
  if (!key || !sec) return res.status(503).json({ error: 'frete não configurado' });
  let km;
  try {
    const u = `https://api.heigit.org/openrouteservice/v2/directions/driving-car?api_key=${encodeURIComponent(key)}&start=${STORE.lng},${STORE.lat}&end=${dest.lng},${dest.lat}`;
    const r = await fetch(u, { headers: { Accept: 'application/geo+json' } });
    if (!r.ok) throw new Error('ORS ' + r.status + ' ' + (await r.text()).slice(0, 160));
    const j = await r.json();
    km = j.features[0].properties.summary.distance / 1000;
  } catch (e) {
    return res.status(502).json({ error: 'não foi possível calcular a rota agora', detail: String(e.message || e).replace(key, '***') });
  }
  const out = { lat: dest.lat.toFixed(5), lng: dest.lng.toFixed(5), km: km.toFixed(2), exp: String(Math.floor(Date.now() / 1000) + 3 * 3600) };
  out.sig = crypto.createHmac('sha256', sec).update(`${out.lat}|${out.lng}|${out.km}|${out.exp}`).digest('hex');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json(out);
};

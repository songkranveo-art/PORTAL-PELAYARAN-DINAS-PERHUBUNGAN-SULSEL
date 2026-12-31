// Data Kualitas Udara Terbuka BMKG (PM2.5, resmi JSON)
// Referensi resmi: https://github.com/infoBMKG/data-pm25
// Endpoint: https://www.bmkg.go.id/publik/pm25
// Wajib mencantumkan BMKG sebagai sumber data.

const ENDPOINT = 'https://www.bmkg.go.id/publik/pm25';
const SULSEL_RE = /maros|makassar|gowa|sulawesi\s*selatan|sulsel|barombong|parepare|bone/i;

function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

module.exports = async (req, res) => {
  try {
    const response = await fetchWithTimeout(ENDPOINT, {
      headers: { 'User-Agent': 'Portal-Cuaca-Dishub-Sulsel/1.0' },
    }, 8000);
    if (!response.ok) throw new Error('BMKG PM2.5 ' + response.status);
    const list = await response.json();
    if (!Array.isArray(list) || !list.length) throw new Error('Data PM2.5 kosong.');

    const hit = list.find((s) => SULSEL_RE.test(String(s && s.location || '')));
    if (!hit) {
      return res.status(200).json({
        available: false,
        source: 'BMKG — Data Kualitas Udara Terbuka',
        sourceUrl: 'https://www.bmkg.go.id/data/kualitas-udara',
        fetchedAt: new Date().toISOString(),
      });
    }

    res.setHeader('Cache-Control', 'public, s-maxage=1800, max-age=600');
    return res.status(200).json({
      available: true,
      station: String(hit.location || 'Maros'),
      pm25: Number.isFinite(Number(hit.pm25)) ? Number(hit.pm25) : null,
      category: hit.category ? String(hit.category) : null,
      time: hit.time || null,
      lat: Number.isFinite(Number(hit.lat)) ? Number(hit.lat) : null,
      lon: Number.isFinite(Number(hit.lon)) ? Number(hit.lon) : null,
      source: 'BMKG — Data Kualitas Udara Terbuka',
      sourceUrl: 'https://www.bmkg.go.id/data/kualitas-udara',
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(502).json({ error: 'Data kualitas udara BMKG sementara belum dapat dimuat.' });
  }
};

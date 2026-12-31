// Data Cuaca Maritim Terbuka BMKG (resmi, JSON):
// Referensi resmi: https://github.com/infoBMKG/data-maritim
// Endpoint: https://www.bmkg.go.id/publik/maritim/{code}
// Wajib mencantumkan BMKG (Badan Meteorologi, Klimatologi, dan Geofisika) sebagai sumber data.

const BMKG_CODES = {
  'Perairan Makassar': { code: 'P.AE.04', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-makassar' },
  'Perairan Barru': { code: 'P.AE.02', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-barru' },
  'Perairan Pangkep': { code: 'P.AE.03', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-pangkep' },
  'Selat Makassar bagian selatan': { code: 'M.24', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/selat-makassar-bagian-selatan' },
  'Teluk Bone': { code: 'M.28', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/teluk-bone' },
  'Perairan Bulukumba': { code: 'P.AE.06', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-bulukumba' },
  'Perairan Laut Jeneponto': { code: 'P.AE.05', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-jeneponto' },
  'Perairan Bone': { code: 'P.AE.10', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-bone' },
  'Perairan Luwu (Luwu Timur)': { code: 'P.AE.12', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-luwu' },
  'Perairan Kep. Selayar': { code: 'P.AE.07', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-kep-selayar' },
  'Perairan Pinrang': { code: 'P.AE.01', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-pinrang' },
  'Perairan Kep. Takabonerate': { code: 'P.AE.08', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-kep-takabonerate' },
  'Perairan Sinjai': { code: 'P.AE.09', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-sinjai' },
  'Perairan Wajo': { code: 'P.AE.11', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-wajo' },
  'Perairan Luwu Utara': { code: 'P.AE.13', webUrl: 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-luwu-utara' },
  'Pelabuhan Soekarno Hatta - Makassar': { code: 'P.AE.04', webUrl: 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-soekarno-hatta-makassar' },
  'Pelabuhan Garongkong - Barru': { code: 'P.AE.02', webUrl: 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-garongkong-barru' },
  'Pelabuhan Nusantara - Pare Pare': { code: 'P.AE.01', webUrl: 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-nusantara-pare-pare' },
  'Pelabuhan Bajoe - Bone': { code: 'P.AE.10', webUrl: 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-bajoe-bone' },
  'Pelabuhan Bira - Bulukumba': { code: 'P.AE.06', webUrl: 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-bira-bulukumba' },
  'Pelabuhan Pamatata - Selayar': { code: 'P.AE.07', webUrl: 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-pamatata-selayar' },
  'Pelabuhan Maccini Baji - Pangkep': { code: 'P.AE.03', webUrl: 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-maccini-baji-pangkajene-kepulauan' },
};

const COORDS = {
  'Perairan Makassar': [-5.18, 119.30],
  'Perairan Barru': [-4.44, 119.62],
  'Perairan Pangkep': [-4.75, 119.35],
  'Selat Makassar bagian selatan': [-5.75, 118.60],
  'Teluk Bone': [-4.30, 120.70],
  'Perairan Bulukumba': [-5.95, 120.35],
  'Perairan Laut Jeneponto': [-5.70, 119.78],
  'Perairan Bone': [-4.30, 120.55],
  'Perairan Luwu (Luwu Timur)': [-2.80, 120.95],
  'Perairan Kep. Selayar': [-6.30, 120.60],
  'Perairan Pinrang': [-3.82, 119.50],
  'Perairan Kep. Takabonerate': [-6.85, 121.08],
  'Perairan Sinjai': [-5.14, 120.38],
  'Perairan Wajo': [-3.82, 120.48],
  'Perairan Luwu Utara': [-2.88, 120.42],
  'Pelabuhan Soekarno Hatta - Makassar': [-5.129, 119.405],
  'Pelabuhan Garongkong - Barru': [-4.418, 119.616],
  'Pelabuhan Nusantara - Pare Pare': [-4.013, 119.623],
  'Pelabuhan Bajoe - Bone': [-4.533, 120.363],
  'Pelabuhan Bira - Bulukumba': [-5.605, 120.456],
  'Pelabuhan Pamatata - Selayar': [-6.122, 120.463],
  'Pelabuhan Maccini Baji - Pangkep': [-4.7747778, 119.4923889],
};

const COMPASS_DIRS = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
function degToDirection(deg) {
  if (!Number.isFinite(deg)) return 'Tidak diketahui';
  return COMPASS_DIRS[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
}

function wmoWeather(code) {
  if (code === 0) return 'Cerah';
  if (code === 1 || code === 2) return 'Cerah Berawan';
  if (code === 3) return 'Berawan Tebal';
  if (code === 45 || code === 48) return 'Berawan';
  if ((code >= 51 && code <= 61) || code === 80) return 'Hujan Ringan';
  if ((code >= 63 && code <= 65) || code === 81) return 'Hujan Sedang';
  if (code === 82) return 'Hujan Lebat';
  if (code >= 95) return 'Petir';
  return 'Berawan';
}

function category(meters) {
  if (meters > 6) return 'EKSTREM';
  if (meters >= 4) return 'SANGAT TINGGI';
  if (meters >= 2.5) return 'TINGGI';
  if (meters >= 1.25) return 'SEDANG';
  if (meters >= 0.5) return 'RENDAH';
  return 'TENANG';
}

function statusFor(meters) {
  if (meters >= 2.5) return { label: 'TUNDA', tone: 'red', note: 'Gelombang tinggi — periksa arahan otoritas.' };
  if (meters >= 1.25) return { label: 'WASPADA', tone: 'amber', note: 'Gelombang sedang — pantau pembaruan BMKG.' };
  return { label: 'AMAN', tone: 'green', note: 'Kondisi rendah/tenang — tetap pantau pembaruan.' };
}

function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

function pickCurrentIndex(slots) {
  const now = Date.now();
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < slots.length; i++) {
    const raw = slots[i].utc_datetime ? (slots[i].utc_datetime + 'Z') : slots[i].local_datetime;
    const t = Date.parse(raw);
    if (!Number.isFinite(t)) continue;
    const diff = Math.abs(t - now);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
}

async function fetchBmkgOfficial(location, meta) {
  const apiUrl = `https://www.bmkg.go.id/publik/maritim/${encodeURIComponent(meta.code)}`;
  const response = await fetchWithTimeout(apiUrl, {
    headers: { 'User-Agent': 'Portal-Cuaca-Dishub-Sulsel/1.0' },
  }, 6000);
  if (!response.ok) throw new Error(`BMKG publik/maritim ${response.status}`);
  const data = await response.json();
  const slots = Array.isArray(data && data.forecast) ? data.forecast : [];
  if (!slots.length) throw new Error('Data prakiraan maritim BMKG kosong.');

  const idx = pickCurrentIndex(slots);
  const cur = slots[idx] || slots[0];
  const waveMeters = Number(cur.wave_height);
  if (!Number.isFinite(waveMeters)) throw new Error('Tinggi gelombang tidak valid.');

  const nextSlots = slots.slice(idx, idx + 6).map((s) => ({
    time: s.local_datetime ? String(s.local_datetime).slice(11, 16) : '',
    date: s.local_datetime ? String(s.local_datetime).slice(0, 10) : '',
    wave: Number.isFinite(Number(s.wave_height)) ? Number(s.wave_height) : null,
    wind: Number.isFinite(Number(s.wind_speed)) ? Number(s.wind_speed) : null,
    windFrom: s.wind_from || null,
    weather: s.weather || null,
  }));

  const status = statusFor(waveMeters);
  const warnText = waveMeters >= 1.25
    ? `BMKG ${data.name || location}: gelombang ${waveMeters.toFixed(1)} m (${cur.wave_cat || category(waveMeters)}). Tetap ikuti arahan Syahbandar.`
    : null;

  return {
    location,
    sourceUrl: meta.webUrl,
    source: 'BMKG — Data Cuaca Maritim Terbuka',
    bmkgCode: data.code || meta.code,
    bmkgArea: data.name || null,
    fallback: false,
    fetchedAt: new Date().toISOString(),
    wave: { meters: waveMeters, category: String(cur.wave_cat || category(waveMeters)).toUpperCase() },
    wind: { direction: String(cur.wind_from || 'Tidak diketahui').trim(), knots: Number(cur.wind_speed) || 0 },
    weather: cur.weather || 'Lihat sumber BMKG',
    temperature: Number.isFinite(Number(cur.temp_avg)) ? Number(cur.temp_avg) : null,
    humidity: Number.isFinite(Number(cur.rh_avg)) ? Number(cur.rh_avg) : null,
    period: cur.local_datetime ? `Valid: ${String(cur.local_datetime).replace('T', ' ').slice(0, 16)} WITA` : null,
    gust: Number.isFinite(Number(cur.wind_gust)) ? Number(cur.wind_gust) : null,
    current: (cur.current_to && Number.isFinite(Number(cur.current_speed)))
      ? { direction: String(cur.current_to).trim(), knots: Math.round(Number(cur.current_speed) * 100) / 100 }
      : null,
    warning: warnText,
    status,
    timeline: nextSlots,
  };
}

async function fetchOpenMeteoFallback(location, sourceUrl) {
  const pair = COORDS[location];
  if (!pair) throw new Error('Koordinat lokasi tidak tersedia.');
  const [lat, lon] = pair;
  const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&current=wave_height,wave_direction,wave_period,ocean_current_velocity,ocean_current_direction`;
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m,temperature_2m,relative_humidity_2m,weather_code&wind_speed_unit=kn&timezone=Asia%2FMakassar`;

  const [marineRes, wxRes] = await Promise.all([
    fetchWithTimeout(marineUrl, { headers: { 'User-Agent': 'Portal-Cuaca-Sulsel/1.0' } }, 5000),
    fetchWithTimeout(weatherUrl, { headers: { 'User-Agent': 'Portal-Cuaca-Sulsel/1.0' } }, 5000),
  ]);
  if (!marineRes.ok || !wxRes.ok) throw new Error('Open-Meteo tidak tersedia.');
  const marine = await marineRes.json();
  const wx = await wxRes.json();
  const mc = marine && marine.current ? marine.current : {};
  const wc = wx && wx.current ? wx.current : {};

  if (typeof mc.wave_height !== 'number' || typeof wc.wind_speed_10m !== 'number') {
    throw new Error('Data Open-Meteo tidak lengkap.');
  }
  const waveMeters = Math.round(mc.wave_height * 10) / 10;
  const currentKnots = typeof mc.ocean_current_velocity === 'number'
    ? Math.round((mc.ocean_current_velocity / 1.852) * 10) / 10
    : null;

  return {
    location,
    sourceUrl,
    source: 'Open-Meteo Marine',
    fallback: true,
    fetchedAt: new Date().toISOString(),
    wave: { meters: waveMeters, category: category(waveMeters) },
    wind: { direction: degToDirection(wc.wind_direction_10m), knots: Math.round(wc.wind_speed_10m) },
    weather: wmoWeather(wc.weather_code),
    temperature: typeof wc.temperature_2m === 'number' ? Math.round(wc.temperature_2m) : null,
    humidity: typeof wc.relative_humidity_2m === 'number' ? Math.round(wc.relative_humidity_2m) : null,
    period: typeof mc.wave_period === 'number' ? `Periode gelombang ${mc.wave_period.toFixed(1)} dtk` : null,
    gust: typeof wc.wind_gusts_10m === 'number' ? Math.round(wc.wind_gusts_10m) : null,
    current: currentKnots != null ? { direction: degToDirection(mc.ocean_current_direction), knots: currentKnots } : null,
    warning: null,
    status: statusFor(waveMeters),
    timeline: [],
  };
}

module.exports = async (req, res) => {
  const location = req.query?.location || 'Perairan Makassar';
  const meta = Object.prototype.hasOwnProperty.call(BMKG_CODES, location) ? BMKG_CODES[location] : null;
  if (!meta) return res.status(400).json({ error: 'Lokasi tidak didukung.' });

  try {
    const official = await fetchBmkgOfficial(location, meta);
    res.setHeader('Cache-Control', 'public, s-maxage=900, max-age=300');
    return res.status(200).json(official);
  } catch (error) {
    try {
      const backup = await fetchOpenMeteoFallback(location, meta.webUrl);
      res.setHeader('Cache-Control', 'public, s-maxage=600, max-age=300');
      return res.status(200).json(backup);
    } catch (fallbackError) {
      return res.status(502).json({ error: 'Data cuaca maritim sementara belum dapat diperbarui.' });
    }
  }
};

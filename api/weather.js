const SOURCES = {
  'Perairan Makassar': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-makassar',
  'Perairan Barru': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-barru',
  'Perairan Pangkep': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-pangkep',
  'Selat Makassar bagian selatan': 'https://maritim.bmkg.go.id/cuaca/perairan/selat-makassar-bagian-selatan',
  'Teluk Bone': 'https://maritim.bmkg.go.id/cuaca/perairan/teluk-bone',
  'Perairan Bulukumba': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-bulukumba',
  'Perairan Laut Jeneponto': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-jeneponto',
  'Perairan Bone': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-bone',
  'Perairan Luwu (Luwu Timur)': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-luwu',
  'Perairan Kep. Selayar': 'https://maritim.bmkg.go.id/cuaca/perairan/perairan-kep-selayar',
  'Pelabuhan Soekarno Hatta - Makassar': 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-soekarno-hatta-makassar',
  'Pelabuhan Garongkong - Barru': 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-garongkong-barru',
  'Pelabuhan Nusantara - Pare Pare': 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-nusantara-pare-pare',
  'Pelabuhan Bajoe - Bone': 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-bajoe-bone',
  'Pelabuhan Bira - Bulukumba': 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-bira-bulukumba',
  'Pelabuhan Pamatata - Selayar': 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-pamatata-selayar',
  'Pelabuhan Maccini Baji - Pangkep': 'https://maritim.bmkg.go.id/cuaca/pelabuhan/pelabuhan-maccini-baji-pangkajene-kepulauan',
};

function cleanHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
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
  };
}

function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

module.exports = async (req, res) => {
  const location = req.query?.location || 'Perairan Makassar';
  const sourceUrl = Object.prototype.hasOwnProperty.call(SOURCES, location) ? SOURCES[location] : null;
  if (!sourceUrl) return res.status(400).json({ error: 'Lokasi tidak didukung.' });

  try {
    const response = await fetchWithTimeout(sourceUrl, { headers: { 'User-Agent': 'Portal-Cuaca-Sulsel/1.0' } }, 4500);
    if (!response.ok) throw new Error(`BMKG returned ${response.status}`);
    const text = cleanHtml(await response.text());
    const waveMatch = text.match(/Gelombang\s+([0-9]+(?:[.,][0-9]+)?)\s*m\s*(Tenang|Rendah|Sedang|Tinggi|Sangat Tinggi|Ekstrem)?/i);
    const windMatch = text.match(/Angin dari\s+([A-Za-z ]+?)\s+([0-9]+)\s*kt/i);
    const weatherMatch = text.match(/\b(Cerah Berawan|Berawan Tebal|Hujan Ringan|Hujan Sedang|Hujan Lebat|Cerah|Berawan|Petir)\b/i);
    const tempMatch = text.match(/([0-9]{2})\s*°C\s*([0-9]{2,3})%\s*RH/i);
    const periodMatch = text.match(/Periode Valid:\s*(.{0,120}?)(?:Download PDF|Suhu & Kelembaban|Angin dari)/i);
    const gustMatch = text.match(/Hembusan:\s*([0-9]+)\s*kt/i);
    const currentMatch = text.match(/Arus ke\s+([A-Za-z ]+?)\s+([0-9]+(?:[.,][0-9]+)?)\s*Knots/i);
    const warningMatch = text.match(/Terdapat potensi[\s\S]*?(?:otoritas setempat|arahan dari[^.]*)\./i);

    if (!waveMatch || !windMatch) throw new Error('Format data BMKG berubah atau data belum tersedia.');
    const waveMeters = Number(waveMatch[1].replace(',', '.'));
    const status = statusFor(waveMeters);
    res.setHeader('Cache-Control', 'public, s-maxage=900, max-age=300');
    return res.status(200).json({
      location, sourceUrl, source: 'BMKG Maritim', fallback: false, fetchedAt: new Date().toISOString(),
      wave: { meters: waveMeters, category: waveMatch[2]?.toUpperCase() || category(waveMeters) },
      wind: { direction: windMatch[1].trim(), knots: Number(windMatch[2]) },
      weather: weatherMatch?.[1] || 'Lihat sumber BMKG',
      temperature: tempMatch ? Number(tempMatch[1]) : null,
      humidity: tempMatch ? Number(tempMatch[2]) : null,
      period: periodMatch?.[1]?.trim() || null,
      gust: gustMatch ? Number(gustMatch[1]) : null,
      current: currentMatch ? { direction: currentMatch[1].trim(), knots: Number(currentMatch[2].replace(',', '.')) } : null,
      warning: warningMatch ? warningMatch[0].replace(/\s+/g, ' ').trim() : null,
      status,
    });
  } catch (error) {
    try {
      const backup = await fetchOpenMeteoFallback(location, sourceUrl);
      res.setHeader('Cache-Control', 'public, s-maxage=600, max-age=300');
      return res.status(200).json(backup);
    } catch (fallbackError) {
      return res.status(502).json({ error: 'Data cuaca maritim sementara belum dapat diperbarui.' });
    }
  }
};

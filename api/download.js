const SOURCES = {
  'perairan-makassar': {
    url: 'https://maritim.bmkg.go.id/marine2026-data/doc/cuaca/perairan/P.AE.04.pdf',
    filename: 'prakiraan-perairan-makassar-bmkg.pdf',
  },
  bulletin: {
    url: 'https://maritim.bmkg.go.id/marine2026-data/wbfs/wbfs.pdf',
    filename: 'buletin-cuaca-pelayaran-bmkg.pdf',
  },
  gelombang: {
    url: 'https://maritim.bmkg.go.id/marine2026-data/doc/gelombang_7hari_kedepan.pdf',
    filename: 'prakiraan-gelombang-7-hari-bmkg.pdf',
  },
  'rute-makassar': {
    url: 'https://maritim.bmkg.go.id/marine2026-data/rute/pdf/makassar.pdf',
    filename: 'prakiraan-rute-pelayaran-makassar-bmkg.pdf',
  },
};

function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

module.exports = async (req, res) => {
  const file = req.query?.file;
  const source = Object.prototype.hasOwnProperty.call(SOURCES, file) ? SOURCES[file] : null;
  if (!source) {
    return res.status(404).send('Dokumen tidak ditemukan.');
  }

  try {
    const response = await fetchWithTimeout(source.url, {
      headers: { 'User-Agent': 'Portal-Cuaca-Dishub-Sulsel/1.0' },
    }, 12000);
    if (!response.ok) {
      res.setHeader('Cache-Control', 'no-store');
      return res.redirect(302, source.url);
    }

    const data = Buffer.from(await response.arrayBuffer());
    res.setHeader('Content-Type', response.headers.get('content-type') || 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${source.filename}"`);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(data);
  } catch (error) {
    res.setHeader('Cache-Control', 'no-store');
    return res.redirect(302, source.url);
  }
};

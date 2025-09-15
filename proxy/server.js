const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(cors());

app.get('/api/searchalbum', async (req, res) => {
  const { s } = req.query;
  const url = `https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(s)}`;
  console.log('Consultando URL:', url);
  try {
    const response = await fetch(url);
    console.log('Status:', response.status);
    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error:', errorText);
      return res.status(response.status).json({ error: 'API error', status: response.status, details: errorText });
    }
    const text = await response.text();
    if (!text) {
      console.log('Respuesta vacía de la API');
      return res.json({ track: [] });
    }
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error('Error al parsear JSON:', err);
      return res.json({ track: [] });
    }
    console.log('Respuesta:', data);
    res.json(data);
  } catch (err) {
    console.error('Error al consultar la API:', err);
    res.status(500).json({ error: 'Error al consultar la API', details: err.message });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3001;
const DB_PATH = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(bodyParser.json());

// Helper function to read data
async function readData() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    // If file doesn't exist, return default structure
    return {
      kullanici_id: "user_001",
      izlenenler: [],
      favoriler: []
    };
  }
}

// Helper function to write data
async function writeData(data) {
  try {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing database:', error);
    return false;
  }
}

// GET all data
app.get('/api/data', async (req, res) => {
  const data = await readData();
  res.json(data);
});

// POST - Add or Update Watched Item (İzlenenler)
app.post('/api/watched', async (req, res) => {
  const { anime_id, son_izlenen_bolum, durum, puan, tarih, title, type, image } = req.body;
  
  if (!anime_id || !durum) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const data = await readData();
  const existingIndex = data.izlenenler.findIndex(item => item.anime_id === anime_id);

  const newItem = {
    anime_id,
    son_izlenen_bolum: son_izlenen_bolum || 0,
    durum,
    puan: puan || 0,
    tarih: tarih || new Date().toISOString().split('T')[0],
    title: title || 'Unknown Title', // Storing title for display purposes since we don't have an external DB
    type: type || 'anime',
    image: image || ''
  };

  if (existingIndex >= 0) {
    data.izlenenler[existingIndex] = { ...data.izlenenler[existingIndex], ...newItem };
  } else {
    data.izlenenler.push(newItem);
  }

  await writeData(data);
  res.json(data.izlenenler);
});

// DELETE - Remove Watched Item
app.delete('/api/watched/:id', async (req, res) => {
  const { id } = req.params;
  const data = await readData();
  
  data.izlenenler = data.izlenenler.filter(item => item.anime_id !== id);
  
  await writeData(data);
  res.json(data.izlenenler);
});

// POST - Add Favorite (Favoriler)
app.post('/api/favorites', async (req, res) => {
  const { anime_id, kategori, notlar, title, image } = req.body;

  if (!anime_id) {
    return res.status(400).json({ error: 'Missing anime_id' });
  }

  const data = await readData();
  
  // Check if already exists
  if (data.favoriler.some(fav => fav.anime_id === anime_id)) {
    return res.status(400).json({ error: 'Already in favorites' });
  }

  const newFav = {
    anime_id,
    eklenme_tarihi: new Date().toISOString().split('T')[0],
    kategori: kategori || 'Genel',
    notlar: notlar || '',
    title: title || 'Unknown Title',
    image: image || ''
  };

  data.favoriler.push(newFav);
  await writeData(data);
  res.json(data.favoriler);
});

// DELETE - Remove Favorite
app.delete('/api/favorites/:id', async (req, res) => {
  const { id } = req.params;
  const data = await readData();
  
  data.favoriler = data.favoriler.filter(item => item.anime_id !== id);
  
  await writeData(data);
  res.json(data.favoriler);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

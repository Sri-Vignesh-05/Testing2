import express from 'express';
import cors from 'cors';
import { MongoClient, ServerApiVersion } from 'mongodb';

// Prefer environment variable for Atlas/remote connection
const envUri = process.env.MONGODB_URI;
const fallbackUri = "mongodb+srv://srivigneshr_db_user:vignesh@cluster1.ddwngay.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster1";
const uri = envUri || fallbackUri;

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });
let db;

client.connect()
  .then(() => {
    db = client.db();
    console.log('✅ Connected to MongoDB');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
  });

// Health check route
app.get('/health', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ status: 'error', message: 'MongoDB not connected' });
    const count = await db.collection('selected_items').countDocuments();
    res.json({ status: 'ok', message: 'MongoDB connected', count });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// Route to store selected item
app.post('/select-item', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ status: 'error', message: 'MongoDB not connected' });
    const item = req.body;
    const result = await db.collection('selected_items').insertOne(item);
    res.json({ status: 'ok', message: 'Item stored', insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// Route to store multiple selected items (e.g., whole cart)
app.post('/select-items', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ status: 'error', message: 'MongoDB not connected' });
    const items = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ status: 'error', message: 'Expected an array of items' });
    }
    if (items.length === 0) {
      return res.status(400).json({ status: 'error', message: 'Empty items array' });
    }
    const result = await db.collection('selected_items').insertMany(items);
    res.json({ status: 'ok', message: 'Items stored', insertedCount: result.insertedCount });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// Route to get all selected items
app.get('/selected-items', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ status: 'error', message: 'MongoDB not connected' });
    const items = await db.collection('selected_items').find({}).toArray();
    res.json({ status: 'ok', items });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

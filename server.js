const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb+srv://yrohan645:yoHHVZ82lZkG4Kt3@rohan.zysfuhl.mongodb.net/New?retryWrites=true&w=majority&appName=Rohan')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Schema & Model
const formSchema = new mongoose.Schema({
  customerName: String,
  phoneNumber: String,
  price: Number,
  gst: Number,
  unit: String,
});

const FormModel = mongoose.model('FormSubmission', formSchema);

// POST route to save multiple entries
app.post('/save-all', async (req, res) => {
  try {
    const entries = req.body;

    if (!Array.isArray(entries) || entries.length === 0) {
      return res.status(400).json({ error: 'No entries provided' });
    }

    await FormModel.insertMany(entries);

    console.log('✅ All entries saved.');
    res.status(200).json({ message: 'All entries saved successfully' });
  } catch (error) {
    console.error('❌ Error saving entries:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Optional: GET route to view saved entries
app.get('/', async (req, res) => {
  try {
    const forms = await FormModel.find();
    res.status(200).json(forms);
  } catch (err) {
    console.error('❌ Error fetching form data:', err);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

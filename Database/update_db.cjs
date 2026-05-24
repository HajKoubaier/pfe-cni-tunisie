const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/cni_db';
const DATA_FILE = path.join(__dirname, 'site_data.json');

const SiteData = mongoose.model('SiteData', new mongoose.Schema({
  _id: { type: String, default: 'main' },
  data: mongoose.Schema.Types.Mixed
}, { strict: false }));

async function update() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    await SiteData.findByIdAndUpdate('main', { ...data }, { upsert: true });
    console.log('✅ MongoDB updated from site_data.json');
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

update();

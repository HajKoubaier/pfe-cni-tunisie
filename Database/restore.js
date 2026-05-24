const fs = require('fs');
const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/cni_db').then(async () => {
  const db = mongoose.connection.db;
  try {
    const data = JSON.parse(fs.readFileSync('./site_data.json', 'utf8'));
    data._id = 'main';
    await db.collection('sitedata').updateOne({_id: 'main'}, {'$set': data}, {upsert: true});
    console.log('✅ Successfully restored data from site_data.json to MongoDB!');
  } catch(e) {
    console.error('Error restoring:', e);
  }
  process.exit(0);
});

const mongoose = require('mongoose');
const fs = require('fs');

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/cni_db');
  const collection = mongoose.connection.db.collection('sitedata');
  
  const data = JSON.parse(fs.readFileSync('sitedata_dump.json', 'utf8'));
  
  await collection.updateOne({ _id: 'main' }, { $set: data }, { upsert: true });
  
  console.log('Restored sitedata successfully from sitedata_dump.json!');
  await mongoose.disconnect();
}

main().catch(console.error);

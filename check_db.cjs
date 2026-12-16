const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: './.env.local' });

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('MONGODB_URI not found');
  process.exit(1);
}

async function main() {
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
  
  // Check admins
  const Admin = mongoose.model('Admin', new mongoose.Schema({
    name: String, email: String, password: String, role: String, isActive: Boolean
  }));
  
  const adminCount = await Admin.countDocuments();
  console.log('Admin count:', adminCount);
  
  // Check DailyRate
  const DailyRate = mongoose.model('DailyRate', new mongoose.Schema({
    date: Date, gold: {}, silver: Object, status: String
  }));
  
  const rateCount = await DailyRate.countDocuments();
  console.log('DailyRate count:', rateCount);
  
  // Check ShopSettings
  const ShopSettings = mongoose.model('ShopSettings', new mongoose.Schema({
    shopName: String, address: String, phone: String
  }, { _id: false }));
  
  const settingsCount = await ShopSettings.countDocuments();
  console.log('ShopSettings count:', settingsCount);
  
  mongoose.connection.close();
  console.log('Done');
}

main().catch(err => {
  console.error('Error:', err);
  mongoose.connection.close();
  process.exit(1);
});
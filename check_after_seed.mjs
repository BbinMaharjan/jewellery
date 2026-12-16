import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./.env.local" });

const uri = process.env.MONGODB_URI;

mongoose.connect(uri).then(() => {
  console.log("Connected to MongoDB");
  console.log("Connection state:", mongoose.connection.readyState);
  
  // Check Admin
  const Admin = mongoose.model("Admin", new mongoose.Schema({
    name: String, email: String, password: String, role: String, isActive: Boolean
  }));
  
  Admin.findOne({ email: "admin@jewellers.com" }).then(admin => {
    console.log("Admin found:", admin ? "yes" : "no");
  });
  
  // Check DailyRate
  const DailyRate = mongoose.model("DailyRate", new mongoose.Schema({
    date: Date, gold: {}, silver: Object, status: String
  }));
  
  DailyRate.countDocuments().then(count => {
    console.log("DailyRate count:", count);
  });
  
  // Check ShopSettings
  const ShopSettings = mongoose.model("ShopSettings", new mongoose.Schema({
    shopName: String, address: String, phone: String
  }, { _id: false }));
  
  ShopSettings.findOne().then(settings => {
    console.log("ShopSettings found:", settings ? "yes" : "no");
    if (settings) {
      console.log("Shop name:", settings.shopName);
    }
  });
  
  setTimeout(() => {
    mongoose.connection.close();
    console.log("Done");
  }, 500);
}).catch(err => {
  console.error("Error:", err.message);
});
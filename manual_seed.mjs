import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./.env.local" });

const uri = process.env.MONGODB_URI;

async function runSeed() {
  await mongoose.connect(uri);
  console.log("Connected to MongoDB");
  
  // Check Admin
  const Admin = mongoose.model("Admin", new mongoose.Schema({
    name: String, email: String, password: String, role: String, isActive: Boolean
  }));
  
  const existingAdmin = await Admin.findOne({ email: "admin@jewellers.com" });
  console.log("Existing admin:", existingAdmin ? "yes" : "no");
  
  if (!existingAdmin) {
    const adminData = {
      name: "System Administrator",
      email: "admin@jewellers.com",
      password: "admin123",
      role: "admin",
      isActive: true,
    };
    const admin = new Admin(adminData);
    await admin.save();
    console.log("Admin created successfully");
  }
  
  // Check ShopSettings - use the model from the project
  let ShopSettings;
  try {
    // Try to use the existing model
    ShopSettings = mongoose.model("ShopSettings");
  } catch (e) {
    // Create model without _id: false restriction
    ShopSettings = mongoose.model("ShopSettings", new mongoose.Schema({
      shopName: { type: String, required: true, trim: true },
      address: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
    }, { timestamps: true }));
  }
  
  const existingSettings = await ShopSettings.findOne();
  console.log("Existing settings:", existingSettings ? "yes" : "no");
  
  if (!existingSettings) {
    const settings = new ShopSettings({
      shopName: "Premium Jewellery Shop",
      address: "Kathmandu, Nepal",
      phone: "+977-1-1234567",
    });
    await settings.save();
    console.log("Shop settings created successfully");
  }
  
  // Check DailyRate
  const DailyRate = mongoose.model("DailyRate", new mongoose.Schema({
    date: Date,
    gold: {
      gold24K: { perTola: Number, per10Gram: Number },
      gold22K: { perTola: Number, per10Gram: Number }
    },
    silver: { perTola: Number, per10Gram: Number },
    status: { type: String, enum: ["draft", "published"], default: "published" },
    remarks: String,
    createdBy: Object,
  }, { timestamps: true }));
  
  const existingCount = await DailyRate.countDocuments();
  console.log("Existing rates:", existingCount > 0 ? "yes" : "no");
  
  if (existingCount === 0) {
    const sampleDates = [
      new Date("2026-12-10T00:00:00Z"),
      new Date("2026-12-09T00:00:00Z")
    ];
    
    for (const date of sampleDates) {
      const rate = new DailyRate({
        date,
        gold: {
          gold24K: { perTola: 125400, per10Gram: 10820 },
          gold22K: { perTola: 118900, per10Gram: 10240 }
        },
        silver: { perTola: 1450, per10Gram: 125 },
        status: "published",
        remarks: "Latest rates",
        createdBy: "admin-session-id"
      });
      await rate.save();
    }
    console.log("Sample rates seeded successfully (2 records)");
  }
  
  mongoose.connection.close();
  console.log("Database seeding completed");
}

runSeed().catch(err => {
  console.error("Error seeding database:", err);
  mongoose.connection.close();
  process.exit(1);
});
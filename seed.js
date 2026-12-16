import mongoose from "mongoose";
import Admin from "./models/Admin.ts";
import DailyRate from "./models/DailyRate.ts";
import ShopSettings from "./models/ShopSettings.ts";

(async () => {
  // Connect to MongoDB
  if (mongoose.connection.readyState >= 1) {
    console.log("Already connected to MongoDB");
  } else {
    await mongoose.connect(process.env.MONGODB_URI || '');
    console.log("Connected to MongoDB");
  }

  // Seed the initial admin user
  try {
    const existingAdmin = await Admin.findOne({ email: "admin@jewellery.com" });
    if (existingAdmin) {
      console.log("Admin already exists, skipping seed.");
    } else {
      const adminData = {
        name: "System Administrator",
        email: "admin@jewellery.com",
        password: "admin123",
        role: "admin",
        isActive: true,
      };
      const admin = new Admin(adminData);
      await admin.save();
      console.log("Initial admin created successfully:");
      console.log("  Email: admin@jewellery.com");
      console.log("  Password: admin123");
      console.log("  Please change the password after first login.");
    }
  } catch (error) {
    console.error("Error seeding admin:", error);
  }

  // Seed the default shop settings
  try {
    const existingSettings = await ShopSettings.findOne();
    if (existingSettings) {
      console.log("Shop settings already exist, skipping seed.");
    } else {
      const settingsData = {
        shopName: "Premium Jewellery Shop",
        address: "Kathmandu, Nepal",
        phone: "+977-1-1234567",
      };
      const settings = new ShopSettings(settingsData);
      await settings.save();
      console.log("Default shop settings created successfully.");
    }
  } catch (error) {
    console.error("Error seeding shop settings:", error);
  }

  // Seed sample historical rates
  try {
    const existingCount = await DailyRate.countDocuments();
    if (existingCount > 0) {
      console.log("Rate records already exist, skipping sample rates seed.");
    } else {
      const sampleDates = [
        {
          date: new Date("2026-12-10T00:00:00Z"),
          gold: {
            gold24K: { perTola: 125400, per10Gram: 10820 },
            gold22K: { perTola: 118900, per10Gram: 10240 },
          },
          silver: { perTola: 1450, per10Gram: 125 },
          status: "published",
          remarks: "Latest rates",
          createdBy: "admin-session-id",
        },
        {
          date: new Date("2026-12-09T00:00:00Z"),
          gold: {
            gold24K: { perTola: 125000, per10Gram: 10780 },
            gold22K: { perTola: 118500, per10Gram: 10200 },
          },
          silver: { perTola: 1440, per10Gram: 124 },
          status: "published",
          remarks: "Previous day rates",
          createdBy: "admin-session-id",
        },
      ];

      for (const rateData of sampleDates) {
        const rate = new DailyRate(rateData);
        await rate.save();
      }
      console.log(`Sample rates seeded successfully (${sampleDates.length} records).`);
    }
  } catch (error) {
    console.error("Error seeding sample rates:", error);
  }

  mongoose.connection.close();
  console.log("Database seeding completed.");
})();
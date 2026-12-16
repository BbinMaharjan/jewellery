/**
 * Database Seeding Script for Jewellers Rate Management System
 * 
 * Run with: npx ts-node --transpile-only lib/dbSeed.ts
 * Or: npm run seed (once script is added to package.json)
 */

import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use absolute path to models directory
const MODELS_DIR = path.resolve(__dirname, "..", "models");

import Admin from "../models/Admin";
import DailyRate from "../models/DailyRate";
import ShopSettings from "../models/ShopSettings";

// Connect to MongoDB
async function connectDB() {
  if (mongoose.connection.readyState >= 1) {
    console.log("Already connected to MongoDB");
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI!);
  console.log("Connected to MongoDB");
}

// Seed the initial admin user
async function seedAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: "admin@jewellers.com" });

    if (existingAdmin) {
      // If admin exists but has old 'password' field (no passwordHash), migrate it
      if (!existingAdmin.passwordHash && existingAdmin.password) {
        existingAdmin.passwordHash = existingAdmin.password;
        existingAdmin.password = undefined; // Remove old field
        await existingAdmin.save();
        console.log("Admin password migrated to passwordHash format.");
      }
      console.log("Admin already exists, skipping seed.");
      return;
    }

    // Create the initial admin
    const adminData = {
      name: "System Administrator",
      email: "admin@jewellers.com",
      passwordHash: "admin123", // This will be hashed by the pre-save hook
      role: "admin",
      isActive: true,
    };

    const admin = new Admin(adminData);
    await admin.save();

    console.log("Initial admin created successfully:");
    console.log("  Email: admin@jewellers.com");
    console.log("  Please change the password after first login.");
  } catch (error) {
    console.error("Error seeding admin:", error);
    throw error;
  }
}

// Seed the default shop settings
async function seedShopSettings() {
  try {
    // Check if settings already exist
    const existingSettings = await ShopSettings.findOne();

    if (existingSettings) {
      console.log("Shop settings already exist, skipping seed.");
      return;
    }

    // Create default shop settings
    const settingsData = {
      shopName: "Premium Jewellers Shop",
      address: "Kathmandu, Nepal",
      phone: "+977-1-1234567",
    };

    const settings = new ShopSettings(settingsData);
    await settings.save();

    console.log("Default shop settings created successfully.");
  } catch (error) {
    console.error("Error seeding shop settings:", error);
    throw error;
  }
}

// Seed sample historical rates (optional)
async function seedSampleRates() {
  try {
    // Check if rates already exist
    const existingCount = await DailyRate.countDocuments();

    if (existingCount > 0) {
      console.log("Rate records already exist, skipping sample rates seed.");
      return;
    }

    // Sample rates - using Nepal time normalized dates
    const sampleDates = [
      // December 2026 rates
      {
        date: new Date("2026-12-10T00:00:00Z"), // Will be normalized to Nepal time
        gold: {
          gold24K: { perTola: 125400, per10Gram: 10820 },
          gold22K: { perTola: 118900, per10Gram: 10240 },
        },
        silver: { perTola: 1450, per10Gram: 125 },
        status: "published" as const,
        remarks: "Latest rates",
        createdBy: "admin-session-id", // Will be replaced with actual ObjectId
      },
      {
        date: new Date("2026-12-09T00:00:00Z"),
        gold: {
          gold24K: { perTola: 125000, per10Gram: 10780 },
          gold22K: { perTola: 118500, per10Gram: 10200 },
        },
        silver: { perTola: 1440, per10Gram: 124 },
        status: "published" as const,
        remarks: "Previous day rates",
        createdBy: "admin-session-id",
      },
    ];

    for (const rateData of sampleDates) {
      const rate = new DailyRate(rateData);
      await rate.save();
    }

    console.log(`Sample rates seeded successfully (${sampleDates.length} records).`);
  } catch (error) {
    console.error("Error seeding sample rates:", error);
    throw error;
  }
}

// Main seed function
async function seedDatabase() {
  await connectDB();

  await seedAdmin();
  await seedShopSettings();
  // Only seed sample rates if the database is empty
  await seedSampleRates();

  mongoose.connection.close();
  console.log("Database seeding completed.");
}

export default seedDatabase;
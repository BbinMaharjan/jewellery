import { config } from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../lib/mongoose";
import { Admin } from "../models/Admin";
import { DailyRate } from "../models/DailyRate";
import { ShopSettings } from "../models/ShopSettings";
import { getDateStrings, getRateDateLabels } from "../utils/nepali-date";

// .env.local wins over a shell MONGODB_URI (for example localhost).
// .env only fills keys that are still missing.
config({ path: ".env.local", override: true });
config();

const requiredEnv = ["ADMIN_EMAIL", "ADMIN_PASSWORD"] as const;
const missingEnv = requiredEnv.filter((key) => !process.env[key]?.trim());

if (missingEnv.length > 0) {
  console.error(
    `Missing required environment variables: ${missingEnv.join(", ")}`,
  );
  console.error("Please set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local");
  process.exit(1);
}

async function seed() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL!.toLowerCase().trim();
  const rawPassword = process.env.ADMIN_PASSWORD!;

  // 1. Seed Admin user if not already present
  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) {
    console.log(`Admin user already exists (${email}). Skipping creation.`);
  } else {
    const passwordHash = await bcrypt.hash(rawPassword, 12);
    const admin = new Admin({
      name: "Super Admin",
      email,
      passwordHash,
      isActive: true,
      role: "admin",
    });
    await admin.save();
    console.log(`Admin user created: ${email}`);
  }

  // 2. Seed default ShopSettings if not already present
  const existingSettings = await ShopSettings.findOne();
  if (!existingSettings) {
    const defaultSettings = new ShopSettings({
      shopName: "D Square Jewellers",
      tagline: "GOLD | SILVER | DIAMONDS",
      updateNotice:
        "Rates update once every morning based on daily market openings.",
      address: "Kirtipur, Kathmandu",
      phones: "9851132038 | 9869222022",
      email: "dsquarejewellers2075@gmail.com",
    });
    await defaultSettings.save();
    console.log("Default shop settings created.");
  }

  // 3. Seed sample DailyRate if not already present
  const existingRate = await DailyRate.findOne();
  if (!existingRate) {
    const today = new Date();
    const dateStrings = getDateStrings(today);
    const labels = getRateDateLabels(today);

    const sampleRate = new DailyRate({
      rateKey: today,
      adDateLabel: labels?.adDateLabel ?? dateStrings.english,
      adWeekday:
        labels?.adWeekday ??
        today.toLocaleDateString("en-US", {
          weekday: "long",
          timeZone: "Asia/Kathmandu",
        }),
      bsDateLabel: labels?.bsDateLabel ?? dateStrings.nepali,
      bsWeekday: labels?.bsWeekday ?? "",
      gold24K_perTola: 196200,
      gold24K_per10Gram: 168500,
      silver_perTola: 2150,
      silver_per10Gram: 1842,
      status: "published",
      remarks: "Initial sample rate",
    });
    await sampleRate.save();
    console.log("Sample daily rate created.");
  }
}

seed()
  .then(async () => {
    await mongoose.connection.close();
    process.exit(0);
  })
  .catch(async (error) => {
    console.error("Error seeding database:", error);
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  });

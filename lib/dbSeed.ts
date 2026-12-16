import "./mongoose";

import { Admin } from "../models/Admin";
import { DailyRate } from "../models/DailyRate";
import { ShopSettings } from "../models/ShopSettings";
import bcrypt from "bcryptjs";
import { config } from "dotenv";

// Load environment variables
config();

// Required env vars for admin seed
const requiredEnv = ["ADMIN_EMAIL", "ADMIN_PASSWORD"];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);

if (missingEnv.length > 0) {
  console.error(
    `Missing required environment variables: ${missingEnv.join(", ")}`
  );
  console.error(
    "Please set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local"
  );
  process.exit(1);
}

async function seedAdmin() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  // Check if admin already exists
  const existingAdmin = await Admin.findOne({ email: ADMIN_EMAIL });

  if (existingAdmin) {
    console.log("Admin user already exists. Skipping creation.");
    return;
  }

  // Hash the password
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, saltRounds);

  // Create the admin user
  const admin = new Admin({
    name: "Super Admin",
    email: ADMIN_EMAIL,
    passwordHash,
    isActive: true,
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  await admin.save();
  console.log(`Admin user created: ${ADMIN_EMAIL}`);

  // Also create initial shop settings if not exists
  const existingSettings = await ShopSettings.findOne();
  if (!existingSettings) {
    const defaultSettings = new ShopSettings({
      shopName: "D Square Jewellers",
      tagline: "GOLD | SILVER | DIAMONDS",
      updateNotice: "Rates update once every morning based on daily market openings.",
      address: "Kirtipur, Kathmandu",
      phones: "9851132038 | 9869222022",
      email: "dsquarejewellers2075@gmail.com",
    });
    await defaultSettings.save();
    console.log("Default shop settings created.");
  }

  // Also create a sample daily rate if not exists
  const existingRate = await DailyRate.findOne();
  if (!existingRate) {
    const today = new Date();
    const dateStrings = getDateStrings(today);
    const englishDay = today.toLocaleDateString("en-US", {
      weekday: "long",
    });

    const sampleRate = new DailyRate({
      rateKey: today,
      adDateLabel: dateStrings.english,
      adWeekday: englishDay,
      bsDateLabel: dateStrings.nepali,
      bsWeekday: `(${englishDay})`,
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

seedAdmin().then(() => {
  process.exit(0);
}).catch((error) => {
  console.error("Error seeding admin:", error);
  process.exit(1);
});
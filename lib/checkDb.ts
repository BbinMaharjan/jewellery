import { config } from "dotenv";
import mongoose from "mongoose";

// Load .env.local variables (same as Next.js does)
config({ path: ".env.local", override: true });
config();

import { connectToDatabase } from "./mongoose";

async function main() {
  try {
    await connectToDatabase();
    console.log("✅ MongoDB connected successfully");

    const db = mongoose.connection.db;
    if (!db) {
      throw new Error("Database connection is not ready");
    }
    const stats = await db.stats();

    console.log("\n📊 MongoDB Statistics:");
    console.log(`   - Collections: ${stats.collections}`);
    console.log(`   - Data Size: ${(stats.dataSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   - Storage Size: ${(stats.storageSize / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   - Index Size: ${(stats.indexSize / 1024 / 1024).toFixed(2)} MB`);

    // Check if DailyRate collection exists and has data
    const count = await db.collection("dailyrates").countDocuments();
    console.log(`\n📝 DailyRate records: ${count}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    if (error instanceof Error) {
      console.error("   Message:", error.message);
      console.error("   Stack:", error.stack);
    }
    process.exit(1);
  }
}

main();
import { config } from "dotenv";
config({ path: ".env.local", override: true });
config();

import mongoose from "mongoose";
import { connectToDatabase } from "../lib/mongoose";
import { Admin } from "../models/Admin";

async function main() {
  await connectToDatabase();
  
  // Test 1: Find admin by exact email
  const adminByEmail = await Admin.findOne({ email: "root@dsquarejewellers.com" }).lean();
  console.log("Test 1 - Find by exact email:");
  console.log("  Admin found:", adminByEmail ? "YES" : "NO");
  
  // Test 2: Find admin with lowercase email
  const adminLower = await Admin.findOne({ email: "root@dsquarejewellers.com".toLowerCase() }).lean();
  console.log("Test 2 - Find by lowercase email:");
  console.log("  Admin found:", adminLower ? "YES" : "NO");
  
  // Test 3: Check if the email stored matches
  if (adminByEmail) {
    console.log("Test 3 - Stored email:", adminByEmail.email);
    console.log("Test 3 - Email matches:", adminByEmail.email === "root@dsquarejewellers.com");
  }
  
  process.exit(0);
}

main().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
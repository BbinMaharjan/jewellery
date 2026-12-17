import { config } from "dotenv";
config({ path: ".env.local", override: true });
config();

import mongoose from "mongoose";
import { connectToDatabase } from "../lib/mongoose";
import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin";

async function main() {
  await connectToDatabase();
  
  const admin = await Admin.findOne({ email: "root@dsquarejewellers.com" }).lean();
  
  if (!admin) {
    console.log("Admin not found!");
    process.exit(1);
  }
  
  const password = "your-admin123";
  const passwordMatch = await bcrypt.compare(password, admin.passwordHash as string);
  
  console.log("Password entered:", password);
  console.log("Password match:", passwordMatch);
  console.log("Stored hash:", admin.passwordHash);
  
  if (!passwordMatch) {
    console.log("\n❌ Password does NOT match!");
    process.exit(1);
  } else {
    console.log("\n✅ Password matches!");
  }
  
  process.exit(0);
}

main().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
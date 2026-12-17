import { config } from "dotenv";
config({ path: ".env.local", override: true });
config();

import mongoose from "mongoose";
import { connectToDatabase } from "../lib/mongoose";
import { Admin } from "../models/Admin";

async function main() {
  await connectToDatabase();
  
  const admin = await Admin.findOne({ email: "root@dsquarejewellers.com" }).lean();
  console.log("Admin found:", admin ? "YES" : "NO");
  if (admin) {
    console.log("  _id:", admin._id);
    console.log("  email:", admin.email);
    console.log("  isActive:", admin.isActive);
    console.log("  role:", admin.role);
    console.log("  passwordHash length:", admin.passwordHash?.length);
  }
  
  const allAdmins = await Admin.find({}).lean();
  console.log("\nAll admins:", allAdmins.length);
  allAdmins.forEach((a: any) => console.log("  -", a.email, "active:", a.isActive));
  
  process.exit(0);
}

main().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
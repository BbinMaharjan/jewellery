import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./.env.local" });

const uri = process.env.MONGODB_URI;
console.log("URI:", uri?.substring(0, 50) + "...");

mongoose.connect(uri).then(() => {
  console.log("Connected to MongoDB");
  
  const Admin = mongoose.model("Admin", new mongoose.Schema({
    name: String, email: String, password: String, role: String, isActive: Boolean
  }));
  
  Admin.findOne({ email: "admin@jewellery.com" }).then(admin => {
    console.log("Admin found:", admin ? "yes" : "no");
    if (admin) {
      console.log("Admin email:", admin.email);
    }
  });
  
  // Try counting
  Admin.countDocuments().then(count => {
    console.log("Admin count:", count);
  });
  
  setTimeout(() => {
    mongoose.connection.close();
    console.log("Done");
  }, 500);
}).catch(err => {
  console.error("Error:", err.message);
});
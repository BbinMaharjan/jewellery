import mongoose, { Schema, Document } from "mongoose";

export interface IShopSettings extends Document {
  shopName: string;
  logo?: string;
  address: string;
  phone: string;
  email?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  googleMapsUrl?: string;
  aboutDescription?: string;
  updatedAt: Date;
}

// Singleton pattern: ensure only one document exists
// We use a fixed _id to enforce single document
const ShopSettingsSchema: Schema = new Schema(
  {
    shopName: {
      type: String,
      required: [true, "Shop name is required"],
      trim: true,
    },
    logo: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      required: [true, "Shop address is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Shop phone is required"],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    facebookUrl: {
      type: String,
      default: "",
    },
    instagramUrl: {
      type: String,
      default: "",
    },
    googleMapsUrl: {
      type: String,
      default: "",
    },
    aboutDescription: {
      type: String,
      default: "",
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    _id: false, // We'll manage _id manually for singleton
  }
);

// Pre-save to ensure updatedAt is set
ShopSettingsSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

// Static method to get the single settings document
ShopSettingsSchema.statics.getSingleton = async function () {
  let settings = await this.findOne();
  
  if (!settings) {
    // Create default settings if none exist
    settings = await this.create({
      shopName: "Jewellery Shop",
      address: "",
      phone: "",
    });
  }
  
  return settings;
};

export default mongoose.model<IShopSettings>("ShopSettings", ShopSettingsSchema);
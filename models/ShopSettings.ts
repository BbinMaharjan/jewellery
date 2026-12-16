import mongoose, { Model, Schema, Types } from "mongoose";

export interface IShopSettings {
  _id: Types.ObjectId;
  shopName: string;
  tagline: string;
  updateNotice: string;
  address: string;
  phones: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ShopSettingsModel = Model<IShopSettings>;

const ShopSettingsSchema = new Schema<IShopSettings, ShopSettingsModel>(
  {
    shopName: { type: String, trim: true, default: "D Square Jewellers" },
    tagline: { type: String, trim: true, default: "GOLD | SILVER | DIAMONDS" },
    updateNotice: {
      type: String,
      trim: true,
      default:
        "Rates update once every morning based on daily market openings.",
    },
    address: { type: String, trim: true, default: "Kirtipur, Kathmandu" },
    phones: { type: String, trim: true, default: "9851132038 | 9869222022" },
    email: {
      type: String,
      trim: true,
      default: "dsquarejewellers2075@gmail.com",
    },
  },
  { timestamps: true },
);

export const ShopSettings: ShopSettingsModel =
  (mongoose.models.ShopSettings as ShopSettingsModel) ||
  mongoose.model<IShopSettings, ShopSettingsModel>(
    "ShopSettings",
    ShopSettingsSchema,
  );

export default ShopSettings;

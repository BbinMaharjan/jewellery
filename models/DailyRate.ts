import mongoose, { Model, Schema, Types } from "mongoose";

export interface IDailyRate {
  _id: Types.ObjectId;
  rateKey: Date;
  adDateLabel: string;
  adWeekday: string;
  bsDateLabel: string;
  bsWeekday: string;
  gold24K_perTola: number;
  gold24K_per10Gram: number;
  silver_perTola: number;
  silver_per10Gram: number;
  status: "published" | "draft";
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type DailyRateModel = Model<IDailyRate>;

const DailyRateSchema = new Schema<IDailyRate, DailyRateModel>(
  {
    rateKey: { type: Date, required: true, unique: true },
    adDateLabel: { type: String, required: true, trim: true },
    adWeekday: { type: String, required: true, trim: true },
    bsDateLabel: { type: String, required: true, trim: true },
    bsWeekday: { type: String, required: true, trim: true },
    gold24K_perTola: { type: Number, required: true, min: 1 },
    gold24K_per10Gram: { type: Number, required: true, min: 1 },
    silver_perTola: { type: Number, required: true, min: 1 },
    silver_per10Gram: { type: Number, required: true, min: 1 },
    status: { type: String, enum: ["published", "draft"], default: "draft" },
    remarks: { type: String, trim: true },
  },
  { timestamps: true },
);

export const DailyRate: DailyRateModel =
  (mongoose.models.DailyRate as DailyRateModel) ||
  mongoose.model<IDailyRate, DailyRateModel>("DailyRate", DailyRateSchema);

export default DailyRate;

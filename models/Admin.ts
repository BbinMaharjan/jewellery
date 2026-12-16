import mongoose, { Model, Schema, Types } from "mongoose";

export interface IAdmin {
  _id: Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type AdminModel = Model<IAdmin>;

const AdminSchema = new Schema<IAdmin, AdminModel>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Admin: AdminModel =
  (mongoose.models.Admin as AdminModel) ||
  mongoose.model<IAdmin, AdminModel>("Admin", AdminSchema);

export default Admin;

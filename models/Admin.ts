import mongoose, { Schema, Document, Model, Types } from "mongoose";
import bcrypt from "bcryptjs";

export interface IAdmin extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAdminMethods {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export type AdminModel = Model<IAdmin, Record<string, never>, IAdminMethods>;

const AdminSchema = new Schema<IAdmin, AdminModel, IAdminMethods>(
  {
    name: {
      type: String,
      required: [true, "Admin name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Admin email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: [true, "Admin password hash is required"],
      minlength: [6, "Password must be at least 6 characters"],
    },
    role: {
      type: String,
      enum: ["admin"],
      default: "admin",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving (async middleware in Mongoose does not use next())
AdminSchema.pre("save", async function () {
  if (!this.isModified("passwordHash")) return;

  // Prevent double-hashing if a bcrypt hash was already passed
  if (/^\$2[aby]\$\d{2}\$/.test(this.passwordHash)) return;

  const salt = await bcrypt.genSalt(12);
  this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
});

// Method to compare candidate password against stored hash
AdminSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

// Reuse compiled model in Next.js hot-reload environment
const Admin =
  (mongoose.models.Admin as AdminModel) ||
  mongoose.model<IAdmin, AdminModel>("Admin", AdminSchema);

export default Admin;
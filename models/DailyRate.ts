import mongoose, { Schema, Document, ObjectId } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

export interface IDailyRate extends Document {
  date: Date;
  gold: {
    gold24K: {
      perTola: number;
      per10Gram: number;
    };
    gold22K: {
      perTola: number;
      per10Gram: number;
    };
  };
  silver: {
    perTola: number;
    per10Gram: number;
  };
  status: "draft" | "published";
  remarks?: string;
  createdBy: ObjectId;
  updatedBy?: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Schema with timezone-aware date handling
const DailyRateSchema: Schema = new Schema(
  {
    date: {
      type: Date,
      required: [true, "Rate date is required"],
      // Index will enforce uniqueness at the database level
    },
    gold: {
      gold24K: {
        perTola: {
          type: Number,
          required: [true, "24K gold per Tola price is required"],
          min: [0, "Price must be a positive number"],
        },
        per10Gram: {
          type: Number,
          required: [true, "24K gold per 10 Gram price is required"],
          min: [0, "Price must be a positive number"],
        },
      },
      gold22K: {
        perTola: {
          type: Number,
          required: [true, "22K gold per Tola price is required"],
          min: [0, "Price must be a positive number"],
        },
        per10Gram: {
          type: Number,
          required: [true, "22K gold per 10 Gram price is required"],
          min: [0, "Price must be a positive number"],
        },
      },
    },
    silver: {
      perTola: {
        type: Number,
        required: [true, "Silver per Tola price is required"],
        min: [0, "Price must be a positive number"],
      },
      per10Gram: {
        type: Number,
        required: [true, "Silver per 10 Gram price is required"],
        min: [0, "Price must be a positive number"],
      },
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    remarks: {
      type: String,
      default: "",
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Creator is required"],
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Index to prevent duplicate rates on the same date
// We normalize the date to Nepal time before indexing
DailyRateSchema.index({ date: 1 }, { unique: true, sparse: true });

// Virtual to get the normalized Nepal date for display/querying
DailyRateSchema.virtual("nepalDate").get(function (this: any) {
  if (this.date) {
    const offset = 5.75 * 60 * 60 * 1000;
    const nepalTime = new Date(this.date.getTime() + offset);
    nepalTime.setUTCHours(0, 0, 0, 0);
    return nepalTime;
  }
  return null;
});

// Pre-save hook to normalize the date to Nepal time before saving
DailyRateSchema.pre("save", function (next) {
  if (this.date) {
    const offset = 5.75 * 60 * 60 * 1000;
    this.date = new Date(this.date.getTime() + offset);
    this.date.setUTCHours(0, 0, 0, 0);
  }
  next();
});

// Plugin for pagination
DailyRateSchema.plugin(mongoosePaginate);

export default mongoose.model<IDailyRate>("DailyRate", DailyRateSchema);
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importStar(require("mongoose"));
var mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
// Schema with timezone-aware date handling
var DailyRateSchema = new mongoose_1.Schema({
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
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Admin",
        required: [true, "Creator is required"],
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Admin",
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
// Index to prevent duplicate rates on the same date
// We normalize the date to Nepal time before indexing
DailyRateSchema.index({ date: 1 }, { unique: true, sparse: true });
// Virtual to get the normalized Nepal date for display/querying
DailyRateSchema.virtual("nepalDate").get(function () {
    if (this.date) {
        var offset = 5.75 * 60 * 60 * 1000;
        var nepalTime = new Date(this.date.getTime() + offset);
        nepalTime.setUTCHours(0, 0, 0, 0);
        return nepalTime;
    }
    return null;
});
// Pre-save hook to normalize the date to Nepal time before saving
DailyRateSchema.pre("save", function (next) {
    if (this.date) {
        var offset = 5.75 * 60 * 60 * 1000;
        this.date = new Date(this.date.getTime() + offset);
        this.date.setUTCHours(0, 0, 0, 0);
    }
    next();
});
// Plugin for pagination
DailyRateSchema.plugin(mongoose_paginate_v2_1.default);
exports.default = mongoose_1.default.model("DailyRate", DailyRateSchema);

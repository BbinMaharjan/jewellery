"use strict";
/**
 * Database Seeding Script for Jewellery Rate Management System
 *
 * Run with: npx ts-node --transpile-only lib/dbSeed.ts
 * Or: npm run seed (once script is added to package.json)
 */
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = __importDefault(require("mongoose"));
var path_1 = __importDefault(require("path"));
var url_1 = require("url");
var __filename = (0, url_1.fileURLToPath)(import.meta.url);
var __dirname = path_1.default.dirname(__filename);
// Use absolute path to models directory
var MODELS_DIR = path_1.default.resolve(__dirname, "..", "models");
var Admin_1 = __importDefault(require("../models/Admin"));
var DailyRate_1 = __importDefault(require("../models/DailyRate"));
var ShopSettings_1 = __importDefault(require("../models/ShopSettings"));
// Connect to MongoDB
function connectDB() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (mongoose_1.default.connection.readyState >= 1) {
                        console.log("Already connected to MongoDB");
                        return [2 /*return*/];
                    }
                    return [4 /*yield*/, mongoose_1.default.connect(process.env.MONGODB_URI)];
                case 1:
                    _a.sent();
                    console.log("Connected to MongoDB");
                    return [2 /*return*/];
            }
        });
    });
}
// Seed the initial admin user
function seedAdmin() {
    return __awaiter(this, void 0, void 0, function () {
        var existingAdmin, adminData, admin, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, Admin_1.default.findOne({ email: "admin@jewellers.com" })];
                case 1:
                    existingAdmin = _a.sent();
                    if (existingAdmin) {
                        console.log("Admin already exists, skipping seed.");
                        return [2 /*return*/];
                    }
                    adminData = {
                        name: "System Administrator",
                        email: "admin@jewellers.com",
                        password: "admin123", // This will be hashed by the pre-save hook
                        role: "admin",
                        isActive: true,
                    };
                    admin = new Admin_1.default(adminData);
                    return [4 /*yield*/, admin.save()];
                case 2:
                    _a.sent();
                    console.log("Initial admin created successfully:");
                    console.log("  Email: admin@jewellers.com");
                    console.log("  Password: admin123");
                    console.log("  Please change the password after first login.");
                    return [3 /*break*/, 4];
                case 3:
                    error_1 = _a.sent();
                    console.error("Error seeding admin:", error_1);
                    throw error_1;
                case 4: return [2 /*return*/];
            }
        });
    });
}
// Seed the default shop settings
function seedShopSettings() {
    return __awaiter(this, void 0, void 0, function () {
        var existingSettings, settingsData, settings, error_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, ShopSettings_1.default.findOne()];
                case 1:
                    existingSettings = _a.sent();
                    if (existingSettings) {
                        console.log("Shop settings already exist, skipping seed.");
                        return [2 /*return*/];
                    }
                    settingsData = {
                        shopName: "Premium Jewellery Shop",
                        address: "Kathmandu, Nepal",
                        phone: "+977-1-1234567",
                    };
                    settings = new ShopSettings_1.default(settingsData);
                    return [4 /*yield*/, settings.save()];
                case 2:
                    _a.sent();
                    console.log("Default shop settings created successfully.");
                    return [3 /*break*/, 4];
                case 3:
                    error_2 = _a.sent();
                    console.error("Error seeding shop settings:", error_2);
                    throw error_2;
                case 4: return [2 /*return*/];
            }
        });
    });
}
// Seed sample historical rates (optional)
function seedSampleRates() {
    return __awaiter(this, void 0, void 0, function () {
        var existingCount, sampleDates, _i, sampleDates_1, rateData, rate, error_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 6, , 7]);
                    return [4 /*yield*/, DailyRate_1.default.countDocuments()];
                case 1:
                    existingCount = _a.sent();
                    if (existingCount > 0) {
                        console.log("Rate records already exist, skipping sample rates seed.");
                        return [2 /*return*/];
                    }
                    sampleDates = [
                        // December 2026 rates
                        {
                            date: new Date("2026-12-10T00:00:00Z"), // Will be normalized to Nepal time
                            gold: {
                                gold24K: { perTola: 125400, per10Gram: 10820 },
                                gold22K: { perTola: 118900, per10Gram: 10240 },
                            },
                            silver: { perTola: 1450, per10Gram: 125 },
                            status: "published",
                            remarks: "Latest rates",
                            createdBy: "admin-session-id", // Will be replaced with actual ObjectId
                        },
                        {
                            date: new Date("2026-12-09T00:00:00Z"),
                            gold: {
                                gold24K: { perTola: 125000, per10Gram: 10780 },
                                gold22K: { perTola: 118500, per10Gram: 10200 },
                            },
                            silver: { perTola: 1440, per10Gram: 124 },
                            status: "published",
                            remarks: "Previous day rates",
                            createdBy: "admin-session-id",
                        },
                    ];
                    _i = 0, sampleDates_1 = sampleDates;
                    _a.label = 2;
                case 2:
                    if (!(_i < sampleDates_1.length)) return [3 /*break*/, 5];
                    rateData = sampleDates_1[_i];
                    rate = new DailyRate_1.default(rateData);
                    return [4 /*yield*/, rate.save()];
                case 3:
                    _a.sent();
                    _a.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5:
                    console.log("Sample rates seeded successfully (".concat(sampleDates.length, " records)."));
                    return [3 /*break*/, 7];
                case 6:
                    error_3 = _a.sent();
                    console.error("Error seeding sample rates:", error_3);
                    throw error_3;
                case 7: return [2 /*return*/];
            }
        });
    });
}
// Main seed function
function seedDatabase() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, connectDB()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, seedAdmin()];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, seedShopSettings()];
                case 3:
                    _a.sent();
                    // Only seed sample rates if the database is empty
                    return [4 /*yield*/, seedSampleRates()];
                case 4:
                    // Only seed sample rates if the database is empty
                    _a.sent();
                    mongoose_1.default.connection.close();
                    console.log("Database seeding completed.");
                    return [2 /*return*/];
            }
        });
    });
}
exports.default = seedDatabase;

import { NextResponse } from "next/server";
import mongoose from "mongoose";
import DailyRate from "@/models/DailyRate";
import Admin from "@/models/Admin";
import {
  getNepalTodayFromString,
  getNepalDateFromString,
} from "@/lib/mongodb";

// GET /api/admin/rates - List all rate records
export async function GET(request: Request) {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jeweller_shop");

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status") || "";
    const searchDate = searchParams.get("date") || "";

    // Build query
    const query: any = {};

    if (status) {
      query.status = status;
    }

    if (searchDate) {
      // Normalize the search date to Nepal time
      const searchDateNorm = getNepalDateFromString(searchDate);
      if (searchDateNorm) {
        query.date = searchDateNorm;
      }
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    const rates = await DailyRate.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .populate("createdBy", "name email")
      .populate("updatedBy", "name email");

    const total = await DailyRate.countDocuments(query);

    return NextResponse.json({
      success: true,
      data: rates,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error("Error fetching rates:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    await mongoose.disconnect();
  }
}

// POST /api/admin/rates - Create a new rate record
export async function POST(request: Request) {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jeweller_shop");

    const body = await request.json();

    // Validate required fields
    if (!body.date) {
      return NextResponse.json(
        { success: false, message: "Rate date is required" },
        { status: 400 }
      );
    }

    // Check for existing rate on this date
    const existingRate = await DailyRate.findOne({
      date: getNepalTodayFromString(body.date),
    });

    if (existingRate) {
      return NextResponse.json(
        {
          success: false,
          message: "A rate record already exists for this date",
          errors: { date: "A rate record already exists for this date" },
        },
        { status: 409 }
      );
    }

    // Validate all rate fields are positive numbers
    const gold24K_perTola = body.gold?.gold24K?.perTola;
    const gold24K_per10Gram = body.gold?.gold24K?.per10Gram;
    const gold22K_perTola = body.gold?.gold22K?.perTola;
    const gold22K_per10Gram = body.gold?.gold22K?.per10Gram;
    const silver_perTola = body.silver?.perTola;
    const silver_per10Gram = body.silver?.per10Gram;

    if (
      gold24K_perTola === undefined ||
      gold24K_per10Gram === undefined ||
      gold22K_perTola === undefined ||
      gold22K_per10Gram === undefined ||
      silver_perTola === undefined ||
      silver_per10Gram === undefined
    ) {
      return NextResponse.json(
        { success: false, message: "All rate fields are required" },
        { status: 400 }
      );
    }

    if (
      gold24K_perTola < 0 ||
      gold24K_per10Gram < 0 ||
      gold22K_perTola < 0 ||
      gold22K_per10Gram < 0 ||
      silver_perTola < 0 ||
      silver_per10Gram < 0
    ) {
      return NextResponse.json(
        { success: false, message: "Prices must be positive numbers" },
        { status: 400 }
      );
    }

    // Get the admin who created this rate (from session or default)
    // In a real app, this would come from the authenticated admin session
    const adminId = body.createdBy || new mongoose.Types.ObjectId();

    // Normalize the date to Nepal time using canonical function
    const nepalDate = getNepalTodayFromString(body.date);

    const rateData = {
      date: nepalDate,
      gold: {
        gold24K: {
          perTola: gold24K_perTola,
          per10Gram: gold24K_per10Gram,
        },
        gold22K: {
          perTola: gold22K_perTola,
          per10Gram: gold22K_per10Gram,
        },
      },
      silver: {
        perTola: silver_perTola,
        per10Gram: silver_per10Gram,
      },
      status: body.status || "draft",
      remarks: body.remarks || "",
      createdBy: adminId,
    };

    const rate = new DailyRate(rateData);
    await rate.save();

    return NextResponse.json({
      success: true,
      message: "Rate created successfully",
      data: rate,
    }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating rate:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    await mongoose.disconnect();
  }
}
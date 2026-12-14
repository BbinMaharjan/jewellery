import { NextResponse } from "next/server";
import mongoose from "mongoose";
import DailyRate from "@/models/DailyRate";
import { getNepalDateFromString } from "@/lib/mongodb";

export async function GET(request: Request) {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jeweller_shop");

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const searchDate = searchParams.get("search") || "";
    const startDate = searchParams.get("startDate") || "";
    const endDate = searchParams.get("endDate") || "";

    // Build query - only published records
    const query: any = { status: "published" };

    // Date range filter first
    if (startDate || endDate) {
      query.date = {};

      if (startDate) {
        const startNorm = getNepalDateFromString(startDate);
        if (startNorm) {
          query.date.$gte = startNorm;
        }
      }

      if (endDate) {
        const endNorm = getNepalDateFromString(endDate);
        if (endNorm) {
          query.date.$lte = endNorm;
        }
      }
    }

    // Search by date - only if not using range filter
    if ((!startDate || !endDate) && searchDate) {
      const searchNorm = getNepalDateFromString(searchDate);
      if (searchNorm) {
        query.date = searchNorm;
      }
    } else if (searchDate && (startDate || endDate)) {
      // If using range filter, also filter by specific date within range
      const searchNorm = getNepalDateFromString(searchDate);
      if (searchNorm) {
        // If date field already exists from range, add additional filter
        const existingDate = query.date;
        if (existingDate && typeof existingDate === "object") {
          // Keep the range and add date search as additional constraint
          ;(existingDate as any).$eq = searchNorm;
        } else if (existingDate && typeof existingDate !== "object") {
          query.date = searchNorm;
        }
      }
    }

    // Execute query with pagination
    const skip = (page - 1) * limit;
    const rates = await DailyRate.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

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
    console.error("Error fetching historical rates:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    await mongoose.disconnect();
  }
}

// GET /api/rates/history/[id] - Get a specific published rate
export async function GETspecific(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jeweller_shop");

    const { id } = params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid rate ID" },
        { status: 400 }
      );
    }

    const rate = await DailyRate.findById(id).lean();

    if (!rate) {
      return NextResponse.json(
        { success: false, message: "Rate record not found" },
        { status: 404 }
      );
    }

    // Only return published records
    if (rate.status !== "published") {
      return NextResponse.json(
        { success: false, message: "Rate record is not published" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: rate,
    });
  } catch (error: any) {
    console.error("Error fetching rate details:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    await mongoose.disconnect();
  }
}
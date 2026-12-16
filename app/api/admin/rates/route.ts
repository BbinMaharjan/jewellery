import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { DailyRate } from "@/models/DailyRate";

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "All";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    // Build filter
    const filter: any = {};
    if (status === "Published") {
      filter.status = "published";
    } else if (status === "Draft") {
      filter.status = "draft";
    }

    // Execute query
    const skip = (page - 1) * limit;
    const [rates, total] = await Promise.all([
      DailyRate.find(filter)
        .sort({ rateKey: -1 }) // newest first
        .skip(skip)
        .limit(limit),
      DailyRate.countDocuments({ where: filter }),
    ]);

    return NextResponse.json({
      data: rates,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Error fetching rates:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/admin/rates - Add or update a rate
export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const {
      rateKey,
      adDateLabel,
      adWeekday,
      bsDateLabel,
      bsWeekday,
      gold24K_perTola,
      gold24K_per10gram,
      silver_perTola,
      silver_per10gram,
      status,
      remarks,
    } = body;

    // Validate required fields
    if (
      !rateKey ||
      !adDateLabel ||
      !adWeekday ||
      !bsDateLabel ||
      !bsWeekday ||
      gold24K_perTola === undefined ||
      gold24K_per10gram === undefined ||
      silver_perTola === undefined ||
      silver_per10gram === undefined
    ) {
      return NextResponse.json(
        { error: "All required fields must be provided" },
        { status: 400 }
      );
    }

    // Validate positive numbers
    if (
      gold24K_perTola < 1 ||
      gold24K_per10gram < 1 ||
      silver_perTola < 1 ||
      silver_per10gram < 1
    ) {
      return NextResponse.json(
        { error: "All rate values must be positive numbers" },
        { status: 400 }
      );
    }

    // Check for duplicate date
    const existingRate = await DailyRate.findOne({
      rateKey: new Date(rateKey),
    });

    if (existingRate) {
      return NextResponse.json(
        {
          error: "A rate record for this date already exists.",
          existingRate,
        },
        { status: 409 }
      );
    }

    // Create the rate
    const rate = await DailyRate.create({
      rateKey: new Date(rateKey),
      adDateLabel,
      adWeekday,
      bsDateLabel,
      bsWeekday,
      gold24K_perTola: Number(gold24K_perTola),
      gold24K_per10gram: Number(gold24K_per10gram),
      silver_perTola: Number(silver_perTola),
      silver_per10gram: Number(silver_per10gram),
      status: status || "draft",
      remarks,
    });

    // If published, the landing page will automatically pick up the new rate
    return NextResponse.json({
      success: true,
      data: rate,
    });
  } catch (error) {
    console.error("Error creating rate:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
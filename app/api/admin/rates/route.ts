import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { connectToDatabase } from "@/lib/mongoose";
import { DailyRate, type IDailyRate } from "@/models/DailyRate";

// GET /api/admin/rates
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "All";
    const page = Math.max(
      1,
      parseInt(searchParams.get("page") || "1", 10) || 1,
    );
    const limit = Math.max(
      1,
      Math.min(100, parseInt(searchParams.get("limit") || "10", 10) || 10),
    );

    // Build filter
    const filter: Partial<Pick<IDailyRate, "status">> = {};
    if (status === "Published" || status === "published") {
      filter.status = "published";
    } else if (status === "Draft" || status === "draft") {
      filter.status = "draft";
    }

    const skip = (page - 1) * limit;
    const [rates, total] = await Promise.all([
      DailyRate.find(filter)
        .sort({ rateKey: -1 }) // newest first
        .skip(skip)
        .limit(limit)
        .lean(),
      DailyRate.countDocuments(filter),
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
      { status: 500 },
    );
  }
}

// POST /api/admin/rates - Add a new daily rate
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await request.json();

    const {
      rateKey,
      adDateLabel,
      adWeekday,
      bsDateLabel,
      bsWeekday,
      gold24K_perTola,
      gold24K_per10Gram,
      silver_perTola,
      silver_per10Gram,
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
      gold24K_per10Gram === undefined ||
      silver_perTola === undefined ||
      silver_per10Gram === undefined
    ) {
      return NextResponse.json(
        { error: "All required fields must be provided" },
        { status: 400 },
      );
    }

    const parsedGoldTola = Number(gold24K_perTola);
    const parsedGold10g = Number(gold24K_per10Gram);
    const parsedSilverTola = Number(silver_perTola);
    const parsedSilver10g = Number(silver_per10Gram);

    // Validate positive numbers
    if (
      !Number.isFinite(parsedGoldTola) ||
      parsedGoldTola < 1 ||
      !Number.isFinite(parsedGold10g) ||
      parsedGold10g < 1 ||
      !Number.isFinite(parsedSilverTola) ||
      parsedSilverTola < 1 ||
      !Number.isFinite(parsedSilver10g) ||
      parsedSilver10g < 1
    ) {
      return NextResponse.json(
        { error: "All rate values must be positive numbers" },
        { status: 400 },
      );
    }

    const normalizedDate = new Date(rateKey);

    // Check for duplicate date
    const existingRate = await DailyRate.findOne({
      rateKey: normalizedDate,
    }).lean();

    if (existingRate) {
      return NextResponse.json(
        {
          error: "A rate record for this date already exists.",
          existingRate,
        },
        { status: 409 },
      );
    }

    // Create the rate
    const rate = await DailyRate.create({
      rateKey: normalizedDate,
      adDateLabel,
      adWeekday,
      bsDateLabel,
      bsWeekday,
      gold24K_perTola: parsedGoldTola,
      gold24K_per10Gram: parsedGold10g,
      silver_perTola: parsedSilverTola,
      silver_per10Gram: parsedSilver10g,
      status: status === "published" ? "published" : "draft",
      remarks,
    });

    return NextResponse.json(
      {
        success: true,
        data: rate,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating rate:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

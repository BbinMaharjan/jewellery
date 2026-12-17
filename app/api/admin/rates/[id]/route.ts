import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { Types } from "mongoose";
import { authOptions } from "@/auth";
import { connectToDatabase } from "@/lib/mongoose";
import { DailyRate } from "@/models/DailyRate";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// PUT /api/admin/rates/[id] - Update an existing daily rate
export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Rate not found" }, { status: 404 });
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
    if (Number.isNaN(normalizedDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid rate date" },
        { status: 400 },
      );
    }

    // Prevent moving this record onto a date that already has another rate.
    const duplicate = await DailyRate.findOne({
      rateKey: normalizedDate,
      _id: { $ne: id },
    }).lean();

    if (duplicate) {
      return NextResponse.json(
        {
          error: "A rate record for this date already exists.",
          existingRate: duplicate,
        },
        { status: 409 },
      );
    }

    const updated = await DailyRate.findByIdAndUpdate(
      id,
      {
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
      },
      { new: true, runValidators: true },
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Rate not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: updated,
      message: "Rate updated successfully!",
    });
  } catch (error) {
    console.error("Error updating rate:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/rates/[id] - Delete a daily rate
export async function DELETE(_request: Request, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Rate not found" }, { status: 404 });
    }

    await connectToDatabase();
    const deleted = await DailyRate.findByIdAndDelete(id).lean();

    if (!deleted) {
      return NextResponse.json({ error: "Rate not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: deleted,
      message: "Rate deleted successfully!",
    });
  } catch (error) {
    console.error("Error deleting rate:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

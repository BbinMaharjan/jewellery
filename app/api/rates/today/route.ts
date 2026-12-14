import { NextResponse } from "next/server";
import mongoose from "mongoose";
import DailyRate from "@/models/DailyRate";

// GET /api/rates/today - Get latest published rates
export async function GET() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jeweller_shop");

    // Find the latest published rate - the record with the latest effective date where status is published
    const latestRate = await DailyRate.findOne({
      status: "published",
    })
      .sort({ date: -1 })
      .lean();

    if (!latestRate) {
      return NextResponse.json({
        success: true,
        data: null,
        message: "No published rates available",
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        date: latestRate.date,
        gold24K_perTola: latestRate.gold.gold24K.perTola,
        gold24K_per10Gram: latestRate.gold.gold24K.per10Gram,
        gold22K_perTola: latestRate.gold.gold22K.perTola,
        gold22K_per10Gram: latestRate.gold.gold22K.per10Gram,
        silver_perTola: latestRate.silver.perTola,
        silver_per10Gram: latestRate.silver.per10Gram,
        status: latestRate.status,
      },
    });
  } catch (error: any) {
    console.error("Error fetching today's rates:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    await mongoose.disconnect();
  }
}
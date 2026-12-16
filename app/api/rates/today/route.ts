import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { DailyRate } from "@/models/DailyRate";

export async function GET() {
  try {
    await connectToDatabase();
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Midnight of today

    // Find the most recent published rate for today or the latest published
    const rate = await DailyRate.findOne({
      status: "published",
      // Check if rateKey is today (same date, ignoring time)
      rateKey: {
        gte: today,
        lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
      },
    });

    if (!rate) {
      // Return default/hardcoded values if no published rate found
      return NextResponse.json({
        data: {
          gold24K_perTola: 196200,
          gold24K_per10Gram: 168500,
          silver_perTola: 2150,
          silver_per10Gram: 1842,
          rateKey: today,
          status: "default",
        },
        fromDB: false,
      });
    }

    return NextResponse.json({
      data: {
        gold24K_perTola: rate.gold24K_perTola,
        gold24K_per10Gram: rate.gold24K_per10Gram,
        silver_perTola: rate.silver_perTola,
        silver_per10Gram: rate.silver_per10Gram,
        rateKey: rate.rateKey,
        status: rate.status,
      },
      fromDB: true,
    });
  } catch (error) {
    console.error("Error fetching today's rate:", error);
    // Return default values on error
    return NextResponse.json({
      data: {
        gold24K_perTola: 196200,
        gold24K_per10Gram: 168500,
        silver_perTola: 2150,
        silver_per10Gram: 1842,
        rateKey: new Date(),
        status: "error",
      },
      fromDB: false,
    });
  }
}
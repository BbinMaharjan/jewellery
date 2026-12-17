import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { DailyRate } from "@/models/DailyRate";
import { getDateStrings, getRateDateLabels } from "@/utils/nepali-date";

const DEFAULT_RATES = {
  gold24K_perTola: 196200,
  gold24K_per10Gram: 168500,
  silver_perTola: 2150,
  silver_per10Gram: 1842,
};

function buildFallbackRate(date: Date, status: string) {
  const dateStrings = getDateStrings(date);
  const labels = getRateDateLabels(date);
  return {
    ...DEFAULT_RATES,
    rateKey: date,
    adDateLabel: labels?.adDateLabel ?? dateStrings.english,
    adWeekday:
      labels?.adWeekday ??
      date.toLocaleDateString("en-US", { weekday: "long" }),
    bsDateLabel: labels?.bsDateLabel ?? dateStrings.nepali,
    bsWeekday: labels?.bsWeekday ?? "",
    status,
  };
}

export async function GET() {
  try {
    await connectToDatabase();

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const startOfTomorrow = new Date(
      startOfToday.getTime() + 24 * 60 * 60 * 1000,
    );

    // 1. Try to find today's published rate
    let rate = await DailyRate.findOne({
      status: "published",
      rateKey: {
        $gte: startOfToday,
        $lt: startOfTomorrow,
      },
    }).lean();

    // 2. Fallback to the most recent published rate if today's isn't posted yet
    if (!rate) {
      rate = await DailyRate.findOne({ status: "published" })
        .sort({ rateKey: -1 })
        .lean();
    }

    if (!rate) {
      return NextResponse.json({
        data: buildFallbackRate(startOfToday, "default"),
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
        adDateLabel: rate.adDateLabel,
        adWeekday: rate.adWeekday,
        bsDateLabel: rate.bsDateLabel,
        bsWeekday: rate.bsWeekday,
        status: rate.status,
      },
      fromDB: true,
    });
  } catch (error) {
    console.error("Error fetching today's rate:", error);
    return NextResponse.json(
      {
        data: buildFallbackRate(new Date(), "error"),
        fromDB: false,
      },
      { status: 500 },
    );
  }
}

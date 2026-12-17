import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { ShopSettings } from "@/models/ShopSettings";

const DEFAULT_SETTINGS = {
  shopName: "D Square Jewellers",
  tagline: "GOLD | SILVER | DIAMONDS",
  updateNotice:
    "Rates update once every morning based on daily market openings.",
  address: "Kirtipur, Kathmandu",
  phones: "9851132038 | 9869222022",
  email: "dsquarejewellers2075@gmail.com",
};

// GET /api/settings - Public shop information for the landing page
export async function GET() {
  try {
    await connectToDatabase();
    const settings = await ShopSettings.findOne().lean();

    if (!settings) {
      return NextResponse.json({
        data: DEFAULT_SETTINGS,
        fromDB: false,
      });
    }

    return NextResponse.json({
      data: {
        shopName: settings.shopName,
        tagline: settings.tagline,
        updateNotice: settings.updateNotice,
        address: settings.address,
        phones: settings.phones,
        email: settings.email,
      },
      fromDB: true,
    });
  } catch (error) {
    console.error("Error fetching public settings:", error);
    return NextResponse.json(
      { data: DEFAULT_SETTINGS, fromDB: false },
      { status: 500 },
    );
  }
}

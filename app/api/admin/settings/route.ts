import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { connectToDatabase } from "@/lib/mongoose";
import { ShopSettings } from "@/models/ShopSettings";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    // Try to find settings, if none exist return defaults
    const settings = await ShopSettings.findOne();

    if (!settings) {
      return NextResponse.json({
        data: {
          shopName: "D Square Jewellers",
          tagline: "GOLD | SILVER | DIAMONDS",
          updateNotice: "Rates update once every morning based on daily market openings.",
          address: "Kirtipur, Kathmandu",
          phones: "9851132038 | 9869222022",
          email: "dsquarejewellers2075@gmail.com",
        },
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
    console.error("Error fetching settings:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT /api/admin/settings - Update shop settings
export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const body = await request.json();

    const {
      shopName,
      tagline,
      updateNotice,
      address,
      phones,
      email,
    } = body;

    // Find existing or create new
    const settings = await ShopSettings.findOne();

    if (settings) {
      // Update existing
      const updated = await ShopSettings.updateOne(
        { _id: settings._id },
        {
          shopName,
          tagline,
          updateNotice,
          address,
          phones,
          email,
          updatedAt: new Date(),
        }
      );

      return NextResponse.json({
        success: true,
        data: updated,
      });
    } else {
      // Create new
      const created = await ShopSettings.create({
        shopName,
        tagline,
        updateNotice,
        address,
        phones,
        email,
      });

      return NextResponse.json({
        success: true,
        data: created,
      });
    }
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
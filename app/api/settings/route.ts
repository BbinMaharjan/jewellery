import { NextResponse } from "next/server";
import mongoose from "mongoose";
import ShopSettings from "@/models/ShopSettings";

// GET /api/settings - Get public shop information
export async function GET() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jeweller_shop");

    const settings = await ShopSettings.findOne().lean();

    if (!settings) {
      return NextResponse.json({
        success: true,
        data: {
          shopName: "Premium Jewellery Shop",
          address: "",
          phone: "",
          email: "",
          facebookUrl: "",
          instagramUrl: "",
          googleMapsUrl: "",
          aboutDescription: "",
        },
        message: "No shop settings found, using defaults",
      });
    }

    return NextResponse.json({
      success: true,
      data: settings,
    });
  } catch (error: any) {
    console.error("Error fetching shop settings:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    await mongoose.disconnect();
  }
}

// PUT /api/admin/settings - Update shop information
export async function PUT(request: Request) {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/jeweller_shop");

    const body = await request.json();

    // Find existing settings or create new
    let settings = await ShopSettings.findOne();

    if (settings) {
      // Update existing
      settings.shopName = body.shopName || settings.shopName;
      settings.address = body.address || settings.address;
      settings.phone = body.phone || settings.phone;
      settings.email = body.email !== undefined ? body.email : settings.email;
      settings.facebookUrl = body.facebookUrl || settings.facebookUrl;
      settings.instagramUrl = body.instagramUrl || settings.instagramUrl;
      settings.googleMapsUrl = body.googleMapsUrl || settings.googleMapsUrl;
      settings.aboutDescription = body.aboutDescription || settings.aboutDescription;
      settings.updatedAt = new Date();

      await settings.save();
    } else {
      // Create new
      settings = new ShopSettings({
        shopName: body.shopName || "Premium Jewellery Shop",
        address: body.address || "",
        phone: body.phone || "",
        email: body.email || "",
        facebookUrl: body.facebookUrl || "",
        instagramUrl: body.instagramUrl || "",
        googleMapsUrl: body.googleMapsUrl || "",
        aboutDescription: body.aboutDescription || "",
      });
      await settings.save();
    }

    return NextResponse.json({
      success: true,
      message: "Shop settings updated successfully",
      data: settings,
    });
  } catch (error: any) {
    console.error("Error updating shop settings:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  } finally {
    await mongoose.disconnect();
  }
}
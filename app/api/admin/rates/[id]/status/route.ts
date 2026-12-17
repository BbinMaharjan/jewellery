import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { Types } from "mongoose";
import { authOptions } from "@/auth";
import { connectToDatabase } from "@/lib/mongoose";
import { DailyRate } from "@/models/DailyRate";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// PATCH /api/admin/rates/[id]/status - Publish or unpublish a daily rate
export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Rate not found" }, { status: 404 });
    }

    const body = await request.json();
    const { status } = body;

    if (status !== "published" && status !== "draft") {
      return NextResponse.json(
        { error: "Status must be either 'published' or 'draft'" },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const updated = await DailyRate.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true },
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Rate not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: updated,
      message: "Rate status updated successfully!",
    });
  } catch (error) {
    console.error("Error updating rate status:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

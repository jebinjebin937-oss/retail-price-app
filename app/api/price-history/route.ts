import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import connectDB from "@/lib/mongodb";
import PriceHistory from "@/models/PriceHistory";
import { verifyToken } from "@/lib/auth";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await verifyToken(token);

    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { message: "Admin only" },
        { status: 403 }
      );
    }

    await connectDB();

    const history = await PriceHistory.find()
      .sort({ createdAt: -1 })
      .limit(500);

    return NextResponse.json(history);
  } catch (error) {
    console.error("History error:", error);

    return NextResponse.json(
      { message: "Failed to load history" },
      { status: 500 }
    );
  }
}
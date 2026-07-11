import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import User from "@/models/User";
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

    const [
      totalProducts,
      mobiles,
      laptops,
      outOfStock,
      totalUsers,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ category: "Mobile" }),
      Product.countDocuments({ category: "Laptop" }),
      Product.countDocuments({ stock: "Out of Stock" }),
      User.countDocuments(),
    ]);

    return NextResponse.json({
      totalProducts,
      mobiles,
      laptops,
      outOfStock,
      totalUsers,
    });
  } catch (error) {
    console.error("Dashboard error:", error);

    return NextResponse.json(
      { message: "Failed to load dashboard" },
      { status: 500 }
    );
  }
}
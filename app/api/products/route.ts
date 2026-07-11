import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { verifyToken } from "@/lib/auth";

async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return null;

  return verifyToken(token);
}

export async function GET() {
  try {
    const user = await getUser();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const products = await Product.find().sort({
      updatedAt: -1,
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Fetch error:", error);

    return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const user = await getUser();

    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { message: "Permission denied" },
        { status: 403 }
      );
    }

    await connectDB();

    const body = await req.json();

    const product = await Product.create(body);

    return NextResponse.json(product, {
      status: 201,
    });
  } catch (error) {
    console.error("Create error:", error);

    return NextResponse.json(
      { message: "Failed to create product" },
      { status: 500 }
    );
  }
}
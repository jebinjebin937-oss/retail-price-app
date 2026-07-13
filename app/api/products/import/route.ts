import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import * as XLSX from "xlsx";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { verifyToken } from "@/lib/auth";

export async function POST(req: Request) {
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

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { message: "File required" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const workbook = XLSX.read(buffer, {
      type: "buffer",
    });

    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    const rows = XLSX.utils.sheet_to_json(sheet);

    await connectDB();

    const products = rows.map((row: any) => ({
  category: row.category,
  brand: row.brand,
  name: row.name,

  ram: row.ram || "",
  storage: row.storage || "",
  processor: row.processor || "",
  display: row.display || "",
  rearCamera: row.rearCamera || "",
  frontCamera: row.frontCamera || "",
  battery: row.battery || "",
  charging: row.charging || "",
  os: row.os || "",
  colors: row.colors || "",

  mrp: Number(row.mrp || 0),
  shopPrice: Number(row.shopPrice || 0),
  offerPrice: Number(row.offerPrice || 0),

  stock: row.stock || "Available",
}));

    await Product.insertMany(products);

    return NextResponse.json({
      success: true,
      imported: products.length,
    });
  } catch (error) {
    console.error("Import error:", error);

    return NextResponse.json(
      { message: "Import failed" },
      { status: 500 }
    );
  }
}
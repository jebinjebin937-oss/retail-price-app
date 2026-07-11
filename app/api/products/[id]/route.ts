import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import PriceHistory from "@/models/PriceHistory";
import { verifyToken } from "@/lib/auth";

async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return null;

  return verifyToken(token);
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUser();

    if (
      !user ||
      (user.role !== "editor" && user.role !== "admin")
    ) {
      return NextResponse.json(
        { message: "Permission denied" },
        { status: 403 }
      );
    }

    await connectDB();

    const { id } = await params;
    const body = await req.json();

    const oldProduct = await Product.findById(id);

    if (!oldProduct) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    const priceChanged =
      oldProduct.shopPrice !== body.shopPrice ||
      oldProduct.offerPrice !== body.offerPrice;

    const product = await Product.findByIdAndUpdate(
      id,
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (priceChanged) {
      await PriceHistory.create({
        productId: oldProduct._id,
        productName: oldProduct.name,
        oldShopPrice: oldProduct.shopPrice,
        newShopPrice: body.shopPrice,
        oldOfferPrice: oldProduct.offerPrice,
        newOfferPrice: body.offerPrice,
        changedBy: user.name,
        changedByEmail: user.email,
      });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("Update error:", error);

    return NextResponse.json(
      { message: "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getUser();

    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { message: "Permission denied" },
        { status: 403 }
      );
    }

    await connectDB();

    const { id } = await params;

    await Product.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete error:", error);

    return NextResponse.json(
      { message: "Delete failed" },
      { status: 500 }
    );
  }
}
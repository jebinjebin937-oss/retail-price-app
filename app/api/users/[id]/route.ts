import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { verifyToken } from "@/lib/auth";

async function getAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return null;

  const user = await verifyToken(token);

  if (!user || user.role !== "admin") return null;

  return user;
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getAdmin();

    if (!admin) {
      return NextResponse.json(
        { message: "Admin only" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (admin.id === id) {
      return NextResponse.json(
        { message: "You cannot change your own account" },
        { status: 400 }
      );
    }

    const { role, active } = await req.json();

    if (
      role &&
      !["viewer", "editor"].includes(role)
    ) {
      return NextResponse.json(
        { message: "Invalid role" },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findByIdAndUpdate(
      id,
      {
        ...(role && { role }),
        ...(typeof active === "boolean" && { active }),
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("Update user error:", error);

    return NextResponse.json(
      { message: "Failed to update user" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getAdmin();

    if (!admin) {
      return NextResponse.json(
        { message: "Admin only" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (admin.id === id) {
      return NextResponse.json(
        { message: "You cannot delete yourself" },
        { status: 400 }
      );
    }

    await connectDB();

    await User.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Delete user error:", error);

    return NextResponse.json(
      { message: "Failed to delete user" },
      { status: 500 }
    );
  }
}
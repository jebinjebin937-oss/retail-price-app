"use client";

import Link from "next/link";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  role: "admin" | "editor" | "viewer";
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

const money = (price: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

export default function ProductCard({
  product,
  role,
  onEdit,
  onDelete,
}: ProductCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

      <div className="flex justify-between items-start">

        <div>

          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-300">
            {product.category} • {product.brand}
          </span>

          <h2 className="mt-3 text-xl font-bold">
            {product.name}
          </h2>

          <p className="mt-1 text-slate-400">
            {product.ram} | {product.storage}
          </p>

        </div>

        <Link
          href={`/product/${product._id}`}
          className="rounded-full bg-cyan-400 px-4 py-2 font-bold text-black"
        >
          →
        </Link>

      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800 pt-4">

        <div>
          <p className="text-xs text-slate-500">MRP</p>
          <p>{money(product.mrp)}</p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Shop</p>
          <p className="font-bold">
            {money(product.shopPrice)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Offer</p>
          <p className="font-bold text-cyan-400">
            {product.offerPrice
              ? money(product.offerPrice)
              : "-"}
          </p>
        </div>

      </div>

      {role === "admin" && (

        <div className="mt-5 flex justify-end gap-2">

          <button
            onClick={() => onEdit(product)}
            className="rounded-lg bg-slate-800 px-4 py-2"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(product._id!)}
            className="rounded-lg bg-red-600 px-4 py-2"
          >
            Delete
          </button>

        </div>

      )}

    </div>
  );
}
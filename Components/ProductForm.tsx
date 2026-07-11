"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types/product";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (product: Product) => Promise<void>;
  editingProduct: Product | null;
}

const mobileBrands = ["Apple", "Samsung", "Redmi", "Vivo"];
const laptopBrands = ["Apple", "ASUS", "Dell", "HP", "Lenovo"];

const initialProduct: Product = {
  category: "Mobile",
  brand: "Apple",
  name: "",
  specs: "",
  mrp: 0,
  shopPrice: 0,
  offerPrice: 0,
  stock: "Available",
};

export default function ProductForm({
  open,
  onClose,
  onSave,
  editingProduct,
}: Props) {
  const [product, setProduct] = useState<Product>(initialProduct);

  useEffect(() => {
    if (editingProduct) {
      setProduct(editingProduct);
    } else {
      setProduct(initialProduct);
    }
  }, [editingProduct]);

  if (!open) return null;

  const brands =
    product.category === "Mobile" ? mobileBrands : laptopBrands;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-2xl w-full max-w-xl p-6">

        <h2 className="text-2xl font-bold mb-6 text-white">
          {editingProduct ? "Edit Product" : "Add Product"}
        </h2>

        <div className="space-y-4">

          <select
            className="w-full p-3 rounded-lg bg-slate-800"
            value={product.category}
            onChange={(e) =>
              setProduct({
                ...product,
                category: e.target.value as "Mobile" | "Laptop",
                brand:
                  e.target.value === "Mobile"
                    ? "Apple"
                    : "ASUS",
              })
            }
          >
            <option>Mobile</option>
            <option>Laptop</option>
          </select>

          <select
            className="w-full p-3 rounded-lg bg-slate-800"
            value={product.brand}
            onChange={(e) =>
              setProduct({
                ...product,
                brand: e.target.value,
              })
            }
          >
            {brands.map((brand) => (
              <option key={brand}>{brand}</option>
            ))}
          </select>

          <input
            className="w-full p-3 rounded-lg bg-slate-800"
            placeholder="Product Name"
            value={product.name}
            onChange={(e) =>
              setProduct({
                ...product,
                name: e.target.value,
              })
            }
          />

          <input
            className="w-full rounded-lg bg-slate-800 p-3"
            placeholder="Product Code / Barcode"
            value={product.productCode || ""}
            onChange={(e) =>
              setProduct({
                ...product,
                productCode: e.target.value,
              })
            }
          />

          <input
            className="w-full p-3 rounded-lg bg-slate-800"
            placeholder="Specs"
            value={product.specs}
            onChange={(e) =>
              setProduct({
                ...product,
                specs: e.target.value,
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded-lg bg-slate-800"
            placeholder="MRP"
            value={product.mrp}
            onChange={(e) =>
              setProduct({
                ...product,
                mrp: Number(e.target.value),
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded-lg bg-slate-800"
            placeholder="Shop Price"
            value={product.shopPrice}
            onChange={(e) =>
              setProduct({
                ...product,
                shopPrice: Number(e.target.value),
              })
            }
          />

          <input
            type="number"
            className="w-full p-3 rounded-lg bg-slate-800"
            placeholder="Offer Price"
            value={product.offerPrice}
            onChange={(e) =>
              setProduct({
                ...product,
                offerPrice: Number(e.target.value),
              })
            }
          />

          <select
            className="w-full p-3 rounded-lg bg-slate-800"
            value={product.stock}
            onChange={(e) =>
              setProduct({
                ...product,
                stock: e.target.value as
                  | "Available"
                  | "Out of Stock",
              })
            }
          >
            <option>Available</option>
            <option>Out of Stock</option>
          </select>

          <div className="flex gap-3">

            <button
              onClick={onClose}
              className="flex-1 p-3 rounded-lg bg-red-600"
            >
              Cancel
            </button>

            <button
              onClick={async () => {
                await onSave(product);
                onClose();
              }}
              className="flex-1 p-3 rounded-lg bg-cyan-500 text-black font-bold"
            >
              Save
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { Product } from "@/types/product";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (product: Product) => Promise<void>;
  editingProduct: Product | null;
}

const mobileBrands = ["Apple", "Samsung", "Redmi", "Vivo", "OPPO", "Motorola", "Realme"];

const laptopBrands = ["Apple", "ASUS", "Dell", "HP", "Lenovo"];

const initialProduct: Product = {
  category: "Mobile",
  brand: "Apple",
  name: "",

  ram: "",
  storage: "",
  processor: "",
  display: "",
  rearCamera: "",
  frontCamera: "",
  battery: "",
  charging: "",
  os: "",
  colors: "",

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
    product.category === "Mobile"
      ? mobileBrands
      : laptopBrands;

  const input = (
    key: keyof Product,
    placeholder: string,
    type = "text"
  ) => (
    <input
      type={type}
      placeholder={placeholder}
      value={(product[key] as string | number) ?? ""}
      onChange={(e) =>
        setProduct({
          ...product,
          [key]:
            type === "number"
              ? Number(e.target.value)
              : e.target.value,
        })
      }
      className="w-full rounded-lg bg-slate-800 p-3"
    />
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-slate-900 p-6">

        <h2 className="mb-6 text-2xl font-bold text-white">
          {editingProduct ? "Edit Product" : "Add Product"}
        </h2>

        <div className="space-y-4">

          <select
            className="w-full rounded-lg bg-slate-800 p-3"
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
            className="w-full rounded-lg bg-slate-800 p-3"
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

          {input("name", "Product Name")}

          <div className="grid grid-cols-2 gap-3">
            {input("ram", "RAM")}
            {input("storage", "Storage")}
          </div>

          {input("processor", "Processor")}
          {input("display", "Display")}
          {input("rearCamera", "Rear Camera")}
          {input("frontCamera", "Front Camera")}

          <div className="grid grid-cols-2 gap-3">
            {input("battery", "Battery")}
            {input("charging", "Charging")}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {input("os", "OS")}
            {input("colors", "Colours")}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {input("mrp", "MRP", "number")}
            {input("shopPrice", "Shop Price", "number")}
            {input("offerPrice", "Offer Price", "number")}
          </div>

          <select
            className="w-full rounded-lg bg-slate-800 p-3"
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
              className="flex-1 rounded-lg bg-red-600 p-3"
            >
              Cancel
            </button>

            <button
              onClick={async () => {
                await onSave(product);
                onClose();
              }}
              className="flex-1 rounded-lg bg-cyan-400 p-3 font-bold text-black"
            >
              Save
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import SearchBar from "@/components/SearchBar";
import ProductCard from "@/components/ProductCard";
import ProductForm from "@/components/ProductForm";
import ExcelImport from "@/components/ExcelImport";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "@/services/productService";

import { Product } from "@/types/product";

interface User {
  id: string;
  name: string;
  email: string;
  role: "viewer" | "editor" | "admin";
}

export default function Home() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<
    "All" | "Mobile" | "Laptop"
  >("All");

  const [openForm, setOpenForm] = useState(false);
  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadApp() {
      try {
        const response = await fetch("/api/auth/me");

        if (!response.ok) {
          router.replace("/login");
          return;
        }

        const data = await response.json();

        setUser(data.user);

        const productData = await getProducts();

        setProducts(productData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadApp();
  }, [router]);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  const filteredProducts = useMemo(() => {
  let query = search.toLowerCase().trim();

  let minPrice = 0;
  let maxPrice = Number.MAX_SAFE_INTEGER;

  // under 20000 / below 20000
  const under = query.match(/(under|below)\s*(\d+)k?/);

  if (under) {
    maxPrice = Number(under[2]);

    if (query.includes("k")) {
      maxPrice *= 1000;
    }

    query = query.replace(under[0], "").trim();
  }

  // above 20000
  const above = query.match(/above\s*(\d+)k?/);

  if (above) {
    minPrice = Number(above[1]);

    if (query.includes("k")) {
      minPrice *= 1000;
    }

    query = query.replace(above[0], "").trim();
  }

  // 15000-25000
  const range = query.match(/(\d+)\s*-\s*(\d+)/);

  if (range) {
    minPrice = Number(range[1]);
    maxPrice = Number(range[2]);

    query = query.replace(range[0], "").trim();
  }

  // 20k
  const onlyK = query.match(/^(\d+)k$/);

  if (onlyK) {
    const price = Number(onlyK[1]) * 1000;
    minPrice = price - 3000;
    maxPrice = price + 3000;

    query = "";
  }

  const keywords = query
    .replace(/(\d+)\s*gb/g, "$1gb")
    .split(/\s+/)
    .filter(Boolean);

  return products.filter((product) => {
    const searchable = [
      product.category,
      product.brand,
      product.name,

      (product.ram || "").replace(/\s/g, ""),
      (product.storage || "").replace(/\s/g, ""),

      product.processor || "",
product.display || "",
product.rearCamera || "",
product.frontCamera || "",
      (product.battery || "").replace(/\s/g, ""),
(product.charging || "").replace(/\s/g, ""),
     product.os || "",
product.colors || "",
      product.stock,
    ]
      .join(" ")
      .toLowerCase()
      .replace(/\s/g, "");

    const keywordMatch = keywords.every((k) =>
      searchable.includes(k.replace(/\s/g, ""))
    );

    const categoryMatch =
      category === "All" || product.category === category;

    const priceMatch =
      product.mrp >= minPrice &&
      product.mrp <= maxPrice;

    return keywordMatch && categoryMatch && priceMatch;
  });
}, [products, search, category]);

  async function handleSave(product: Product) {
    if (editingProduct?._id) {
      await updateProduct(editingProduct._id, product);
    } else {
      await addProduct(product);
    }

    await loadProducts();

    setEditingProduct(null);
    setOpenForm(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;

    await deleteProduct(id);

    await loadProducts();
  }

  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
    });

    router.replace("/login");
  }

  async function handleDeleteAll() {
  const ok = confirm(
    "Delete ALL products? This cannot be undone."
  );

  if (!ok) return;

  const res = await fetch("/api/products/delete-all", {
    method: "DELETE",
  });

  if (!res.ok) {
    alert("Failed to delete products.");
    return;
  }

  await loadProducts();

  alert("All products deleted.");
}

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-5 md:px-6">
        <header className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan-400">
              RETAIL PRICE FINDER
            </p>

            <h1 className="mt-1 text-2xl font-bold md:text-3xl">
              Product Prices
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              {user?.name} • {user?.role}
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-xl bg-slate-800 px-4 py-2 text-sm"
          >
            Logout
          </button>
        </header>

        {user?.role === "admin" && (
          <div className="mb-4 grid grid-cols-2 gap-2 md:flex">
            <button
              onClick={() => {
                setEditingProduct(null);
                setOpenForm(true);
              }}
              className="rounded-xl bg-cyan-400 px-4 py-3 font-bold text-black"
            >
              Add Product
            </button>

            <button
              onClick={() => router.push("/admin/users")}
              className="rounded-xl bg-slate-800 px-4 py-3"
            >
              Users
            </button>

            <button
              onClick={() => router.push("/admin/history")}
              className="rounded-xl bg-slate-800 px-4 py-3"
            >
              History
            </button>

            <button
  onClick={() => router.push("/admin/dashboard")}
  className="rounded-xl bg-slate-800 px-4 py-3"
>
  Dashboard
</button>

            <ExcelImport onImported={loadProducts} />

            <button
  onClick={handleDeleteAll}
  className="rounded-xl bg-red-600 px-4 py-3 font-bold"
>
  Delete All
</button>

          </div>
        )}

        <SearchBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
        />

        <div className="mb-4 mt-5 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            {filteredProducts.length} products
          </p>

          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-sm text-cyan-400"
            >
              Clear search
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
            <p className="font-semibold">No products found</p>

            <p className="mt-1 text-sm text-slate-400">
              Try another model, brand, RAM or storage keyword.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                role={user!.role}
                onEdit={(item) => {
                  setEditingProduct(item);
                  setOpenForm(true);
                }}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        <ProductForm
          open={openForm}
          editingProduct={editingProduct}
          onClose={() => {
            setOpenForm(false);
            setEditingProduct(null);
          }}
          onSave={handleSave}
        />
      </div>
    </main>
  );
}
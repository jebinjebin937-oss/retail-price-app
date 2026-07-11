"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface History {
  _id: string;
  productName: string;
  oldShopPrice: number;
  newShopPrice: number;
  oldOfferPrice: number;
  newOfferPrice: number;
  changedBy: string;
  createdAt: string;
}

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<History[]>([]);

  useEffect(() => {
    async function loadHistory() {
      const response = await fetch("/api/price-history");

      if (!response.ok) {
        router.replace("/");
        return;
      }

      setHistory(await response.json());
    }

    loadHistory();
  }, [router]);

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => router.push("/")}
          className="mb-6 rounded-lg bg-slate-800 px-4 py-2"
        >
          Back
        </button>

        <h1 className="text-3xl font-bold">Price History</h1>

        <div className="mt-6 space-y-3">
          {history.map((item) => (
            <div
              key={item._id}
              className="rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <p className="font-bold">{item.productName}</p>

              <p className="mt-2 text-sm">
                Shop: ₹{item.oldShopPrice} → ₹{item.newShopPrice}
              </p>

              <p className="text-sm">
                Offer: ₹{item.oldOfferPrice} → ₹{item.newOfferPrice}
              </p>

              <p className="mt-3 text-sm text-cyan-400">
                Changed by {item.changedBy}
              </p>

              <p className="text-xs text-slate-500">
                {new Date(item.createdAt).toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
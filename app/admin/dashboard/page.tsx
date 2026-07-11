"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface DashboardData {
  totalProducts: number;
  mobiles: number;
  laptops: number;
  outOfStock: number;
  totalUsers: number;
}

export default function DashboardPage() {
  const router = useRouter();

  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      const response = await fetch("/api/dashboard");

      if (!response.ok) {
        router.replace("/");
        return;
      }

      setData(await response.json());
    }

    loadDashboard();
  }, [router]);

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Loading...
      </main>
    );
  }

  const cards = [
    {
      title: "Total Products",
      value: data.totalProducts,
    },
    {
      title: "Mobiles",
      value: data.mobiles,
    },
    {
      title: "Laptops",
      value: data.laptops,
    },
    {
      title: "Out of Stock",
      value: data.outOfStock,
    },
    {
      title: "Users",
      value: data.totalUsers,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 p-5 text-white">
      <div className="mx-auto max-w-6xl">
        <button
          onClick={() => router.push("/")}
          className="rounded-xl bg-slate-800 px-4 py-2"
        >
          Back
        </button>

        <h1 className="mt-6 text-3xl font-bold">
          Dashboard
        </h1>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
            >
              <p className="text-sm text-slate-400">
                {card.title}
              </p>

              <p className="mt-2 text-3xl font-bold text-cyan-400">
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
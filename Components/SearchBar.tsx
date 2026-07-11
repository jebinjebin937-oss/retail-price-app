"use client";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: "All" | "Mobile" | "Laptop") => void;
}

export default function SearchBar({
  search,
  setSearch,
  category,
  setCategory,
}: SearchBarProps) {
  return (
    <div className="sticky top-3 z-20 rounded-2xl border border-slate-700 bg-slate-900/95 p-3 backdrop-blur">
      <input
        autoFocus
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search model, RAM, storage, processor..."
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-4 text-lg outline-none focus:border-cyan-400"
      />

      <div className="mt-3 flex gap-2">
        {(["All", "Mobile", "Laptop"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`flex-1 rounded-lg px-4 py-2 ${
              category === item
                ? "bg-cyan-400 font-bold text-black"
                : "bg-slate-800 text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
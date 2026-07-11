"use client";

import { ChangeEvent, useState } from "react";

interface Props {
  onImported: () => Promise<void>;
}

export default function ExcelImport({
  onImported,
}: Props) {
  const [loading, setLoading] = useState(false);

  async function handleFile(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setLoading(true);

    const formData = new FormData();

    formData.append("file", file);

    const response = await fetch(
      "/api/products/import",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    setLoading(false);

    if (!response.ok) {
      alert(data.message || "Import failed");
      return;
    }

    alert(`${data.imported} products imported`);

    await onImported();

    event.target.value = "";
  }

  return (
    <label className="cursor-pointer rounded-xl bg-slate-800 px-5 py-3">
      {loading ? "Importing..." : "Import Excel"}

      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFile}
        disabled={loading}
        className="hidden"
      />
    </label>
  );
}
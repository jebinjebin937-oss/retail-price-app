import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connectDB();

  const { id } = await params;

  const product = await Product.findById(id).lean();

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-5">
      <div className="mx-auto max-w-2xl rounded-2xl bg-slate-900 p-6">

        <h1 className="text-3xl font-bold">
          {product.brand} {product.name}
        </h1>

        <div className="mt-3 flex gap-2">
  <span className="rounded bg-slate-800 px-3 py-1">
    {product.ram}
  </span>

  <span className="rounded bg-slate-800 px-3 py-1">
    {product.storage}
  </span>
</div>

        <div className="mt-6 grid grid-cols-3 gap-4">

          <div>
            <p className="text-slate-500 text-sm">MRP</p>
            <p className="text-xl font-bold">
              ₹{product.mrp}
            </p>
          </div>

          <div>
            <p className="text-slate-500 text-sm">Shop</p>
            <p className="text-xl font-bold text-cyan-400">
              ₹{product.shopPrice}
            </p>
          </div>

          <div>
            <p className="text-slate-500 text-sm">Offer</p>
            <p className="text-xl font-bold text-green-400">
              ₹{product.offerPrice || "-"}
            </p>
          </div>

        </div>

        <div className="mt-8 rounded-xl bg-slate-800 p-4">
          <h2 className="text-xl font-bold mb-3">
            Specifications
          </h2>

          <div className="space-y-3">

  <p><strong>Processor:</strong> {product.processor}</p>

  <p><strong>Display:</strong> {product.display}</p>

  <p><strong>Rear Camera:</strong> {product.rearCamera}</p>

  <p><strong>Front Camera:</strong> {product.frontCamera}</p>

  <p><strong>Battery:</strong> {product.battery}</p>

  <p><strong>Charging:</strong> {product.charging}</p>

  <p><strong>OS:</strong> {product.os}</p>

  <p><strong>Colours:</strong> {product.colors}</p>

</div>
        </div>

      </div>
    </main>
  );
}
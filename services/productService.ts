import { Product } from "@/types/product";

const API = "/api/products";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(API, {
    cache: "no-store",
  });

  return res.json();
}

export async function addProduct(product: Product) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  return res.json();
}

export async function updateProduct(id: string, product: Product) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  return res.json();
}

export async function deleteProduct(id: string) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
}
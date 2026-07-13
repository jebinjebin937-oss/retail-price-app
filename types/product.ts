export interface Product {
  _id?: string;

  category: "Mobile" | "Laptop";

  brand: string;

  name: string;

  ram: string;

  storage: string;

  processor: string;

  display: string;

  rearCamera: string;

  frontCamera: string;

  battery: string;

  charging: string;

  os: string;

  colors: string;

  mrp: number;

  shopPrice: number;

  offerPrice?: number;

  stock: "Available" | "Out of Stock";

  createdAt?: string;

  updatedAt?: string;
}
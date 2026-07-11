export interface Product {
  _id?: string;
  category: "Mobile" | "Laptop";
  brand: string;
  name: string;
  specs: string;
  productCode?: string;
  mrp: number;
  shopPrice: number;
  offerPrice?: number;
  stock: "Available" | "Out of Stock";
  createdAt?: string;
  updatedAt?: string;
}
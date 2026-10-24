import data from "../backend/products.json";

export type Size = "S" | "M" | "L" | "XL" | "XXL";

export type Product = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  brand: string;
  price: number;
  sizes: Size[];
  inStock: boolean;
  note?: string;
};

export const products = data as Product[];

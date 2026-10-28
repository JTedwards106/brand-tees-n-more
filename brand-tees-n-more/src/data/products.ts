import data from "../backend/products.json";

export const SIZES = ["S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];

export type GalleryImage = {
  src: string;
  alt: string;
};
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
  galleryImages?: GalleryImage[];
  tagline?: string; // "Original Street Drop"
  compareAtPrice?: number; // old price, shown crossed out
  fitTip?: string;
  stockCount?: number;
};

export const products = data as Product[];

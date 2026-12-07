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

export function getDefaultSize(product: Product): Size | undefined {
  return product.sizes.includes("M")
    ? "M"
    : SIZES.find((size) => product.sizes.includes(size));
}

export const products = data as Product[];

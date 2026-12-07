import data from "../backend/products.json";

export type Size = string;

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
  brand: string | null;
  price: number | null;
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
  return product.sizes.includes("M") ? "M" : product.sizes[0];
}

export const products = data as Product[];

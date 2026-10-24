import data from "../backend/products.json";

export type Size = "S" | "M" | "L" | "XL" | "XXL";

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
};

export const products = data as Product[];

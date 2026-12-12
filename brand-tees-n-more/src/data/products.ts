import data from "../backend/products.json";

export type Size = string;

export type GalleryImage = {
  src: string;
  alt: string;
};

const apparelSizeOrder = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "XXXL"];

export function sortSizes(sizes: readonly Size[]): Size[] {
  return [...sizes].sort((a, b) => {
    const aApparelIndex = apparelSizeOrder.indexOf(a);
    const bApparelIndex = apparelSizeOrder.indexOf(b);

    if (aApparelIndex >= 0 && bApparelIndex >= 0) {
      return aApparelIndex - bApparelIndex;
    }
    if (aApparelIndex >= 0) return -1;
    if (bApparelIndex >= 0) return 1;

    const numericDifference = Number(a) - Number(b);
    return Number.isNaN(numericDifference)
      ? a.localeCompare(b)
      : numericDifference;
  });
}

export type Product = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  brand?: string | null;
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

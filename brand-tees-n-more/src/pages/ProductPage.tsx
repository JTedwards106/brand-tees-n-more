import { useParams } from "react-router-dom";
import { products } from "../data/products";

import { ProductView } from "../components/Product/ProductView";

export function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <p className="px-margin mt-space-md">Product not found.</p>;
  }
  // key resets size, quantity and toast when you move to a different shirt
  return <ProductView key={product.id} product={product} />;
}

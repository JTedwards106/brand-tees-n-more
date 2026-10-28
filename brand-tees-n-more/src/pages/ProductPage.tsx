import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ProductHeader } from "../components/Product/ProductHeader";
import { ProductGallery } from "../components/Product/ProductGallery";
import { ProductDetails } from "../components/Product/ProductDetails";
import { products, type Product, type Size } from "../data/products";
import { useCart } from "../context/useCart";
import { formatPrice } from "../utils/formatPrice";

const MAX_QUANTITY = 4;

export function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <p className="px-margin mt-space-md">Shirt not found.</p>;
  }
  // key resets size, quantity and toast when you move to a different shirt
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [toastMessage, setToastMessage] = useState("");
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  function changeQuantity(change: number) {
    setQuantity((q) => Math.min(MAX_QUANTITY, Math.max(1, q + change)));
  }

  function addToBag() {
    if (!selectedSize || !product.inStock) return;
    addItem(product, selectedSize);
    setToastMessage(`${quantity}x (${selectedSize}) added to bag!`);
    setIsToastVisible(true);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(
      () => setIsToastVisible(false),
      2400,
    );
  }

  const canAdd = product.inStock && selectedSize !== null;

  return (
    <>
      <ProductHeader />
      <main className="flex-1 flex flex-col relative w-full pt-16 bg-surface">
        <div className="flex flex-col w-full pb-32">
          <ProductGallery product={product} />
          <ProductDetails
            product={product}
            selectedSize={selectedSize}
            onSizeChange={setSelectedSize}
            quantity={quantity}
            maxQuantity={MAX_QUANTITY}
            onQuantityChange={changeQuantity}
          />

          <div
            role="status"
            className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-inverse-surface text-inverse-on-surface px-space-md py-space-xs rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 ${
              isToastVisible
                ? "opacity-100 translate-y-2"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <span className="text-[18px] text-primary-container">
              <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
            </span>
            <span className="font-label-md text-label-md">{toastMessage}</span>
          </div>

          <div className="fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-8px_24px_rgba(13,28,47,0.08)] px-margin pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between gap-space-md max-w-lg mx-auto">
              <div className="flex flex-col shrink-0">
                <span className="font-label-sm text-label-sm text-secondary">
                  Total estimate
                </span>
                <span className="font-price-tag text-price-tag text-primary-container leading-none">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
              <button
                type="button"
                disabled={!canAdd}
                onClick={addToBag}
                className="flex-1 h-14 bg-primary-container text-on-primary-container rounded-full font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                <span>
                  {!product.inStock
                    ? "Sold out"
                    : selectedSize
                      ? "Add to request bag"
                      : "Select a size"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

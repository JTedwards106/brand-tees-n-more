import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import { useCart } from "../../context/useCart";
import type { Product, Size } from "../../data/products";
import { formatProductPrice } from "../../utils/formatPrice";
import { Header } from "../Home/Header";
import { ProductDetails } from "./ProductDetails";
import { ProductGallery } from "./ProductGallery";
import { ProductHeader } from "./ProductHeader";

export function ProductView({ product }: { product: Product }) {
  const MAX_QUANTITY = 4;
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
    addItem(product, selectedSize, quantity);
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
      <main className="w-full min-h-screen pt-16 xl:pt-20 bg-surface">
        <div className="max-w-[1240px] mx-auto px-margin xl:px-margin-desktop pt-space-md pb-36 lg:pb-space-2xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-space-lg flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant"
          >
            <Link
              className="hidden items-center gap-space-xs font-label-md text-label-md text-primary transition-colors hover:text-on-surface xl:inline-flex"
              to="/"
            >
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              <span>Back to shop</span>
            </Link>
            <Link className="hover:text-primary transition-colors" to="/">
              Home
            </Link>
            <i
              className="fa-solid fa-chevron-right text-[10px] opacity-50"
              aria-hidden="true"
            />
            <span>Shop All Products</span>
            <i
              className="fa-solid fa-chevron-right text-[10px] opacity-50"
              aria-hidden="true"
            />
            <span className="truncate font-semibold text-on-surface">
              {product.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-start gap-gutter-desktop lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ProductGallery product={product} />
            </div>
            <div className="lg:col-span-5">
              <ProductDetails
                product={product}
                selectedSize={selectedSize}
                onSizeChange={setSelectedSize}
                quantity={quantity}
                maxQuantity={MAX_QUANTITY}
                onQuantityChange={changeQuantity}
                onAddToBag={addToBag}
                canAdd={canAdd}
              />
            </div>
          </div>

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

          <div className="fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-8px_24px_rgba(13,28,47,0.08)] px-margin pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
            <div className="flex items-center justify-between gap-space-md max-w-lg mx-auto">
              <div className="flex flex-col shrink-0">
                <span className="font-label-sm text-label-sm text-secondary">
                  Total estimate
                </span>
                <span className="font-price-tag text-price-tag text-primary-container leading-none">
                  {formatProductPrice(
                    product.price === null ? null : product.price * quantity,
                  )}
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
      <div className="hidden xl:block">
        <Header />
      </div>
    </>
  );
}

import { useState } from "react";
import type { Product, Size } from "../../data/products";

const formatPrice = (n: number) => `$${n.toLocaleString("en-JM")} JMD`;

type ProductCardProps = {
  product: Product;
  onAdd?: (product: Product, size: Size) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const soldOut = !product.inStock;

  return (
    <article
      className={`flex flex-col bg-surface-container-lowest rounded-lg p-space-md shadow-sm transition-all duration-300 ${
        soldOut ? "opacity-60" : "hover:shadow-xl group"
      }`}
    >
      <div className="relative w-full aspect-square rounded-DEFAULT overflow-hidden bg-surface-container-low mb-space-md">
        <img
          className={`w-full h-full object-cover transition-transform duration-500 ${
            soldOut ? "grayscale" : "group-hover:scale-105"
          }`}
          src={product.image}
          alt={product.description}
        />
        <div className="absolute top-space-sm left-space-sm">
          <span className="px-space-md py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur text-on-surface font-label-sm text-label-sm uppercase font-bold tracking-wider shadow-sm">
            {product.brand}
          </span>
        </div>
        <div className="absolute top-space-sm right-space-sm">
          <span
            className={`px-space-sm py-1 rounded-full font-label-sm text-label-sm font-bold shadow-sm ${
              soldOut
                ? "bg-surface-variant text-on-surface-variant"
                : "bg-primary-container text-on-primary-container"
            }`}
          >
            {soldOut ? "Sold Out" : "In Stock"}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-space-xs mb-1">
          <h3
            className={`font-title-lg text-title-lg transition-colors ${
              soldOut
                ? "text-on-surface-variant line-through"
                : "text-on-surface group-hover:text-primary"
            }`}
          >
            {product.name}
          </h3>
        </div>

        <span
          className={`font-price-tag text-price-tag mb-space-md ${
            soldOut ? "text-on-surface-variant" : "text-primary"
          }`}
        >
          {formatPrice(product.price)}
        </span>

        {soldOut ? (
          product.note && (
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
              {product.note}
            </p>
          )
        ) : (
          <div
            className="flex flex-wrap items-center gap-space-xs mb-space-lg"
            role="group"
            aria-label="Choose a size"
          >
            <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase mr-1">
              Sizes:
            </span>
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={selectedSize === size}
                onClick={() => setSelectedSize(size)}
                className={`w-8 h-8 rounded-full font-label-sm text-label-sm transition-colors ${
                  selectedSize === size
                    ? "bg-inverse-surface text-inverse-on-surface shadow-sm"
                    : "bg-surface-container text-on-surface hover:bg-surface-variant"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto">
          {soldOut ? (
            <button
              type="button"
              disabled
              className="w-full py-space-sm px-space-md rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md font-semibold cursor-not-allowed flex items-center justify-center gap-space-xs"
            >
              <span className="text-lg">
                <i className="fa-solid fa-ban" aria-hidden="true"></i>
              </span>
              <span>Sold Out</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!selectedSize}
              onClick={() => selectedSize && onAdd?.(product, selectedSize)}
              className="w-full py-space-sm px-space-md rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md font-semibold hover:bg-on-surface hover:text-surface-container-lowest transition-all flex items-center justify-center gap-space-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-lg">
                <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
              </span>
              <span>
                {selectedSize ? "Add to Request Bag" : "Select a size"}
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

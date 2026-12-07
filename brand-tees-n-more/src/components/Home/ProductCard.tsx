import {
  getDefaultSize,
  type Product,
  type Size,
} from "../../data/products";
import { Link } from "react-router";
import { formatPrice } from "../../utils/formatPrice";

type ProductCardProps = {
  product: Product;
  onAdd?: (product: Product, size: Size) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const soldOut = !product.inStock;
  const defaultSize = getDefaultSize(product);

  return (
    <article
      className={`flex flex-col bg-surface-container-lowest rounded-lg p-space-md shadow-sm transition-all duration-300 ${
        soldOut ? "opacity-60" : "hover:shadow-xl group"
      }`}
    >
      <Link
        to={`/product/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative mb-space-md block aspect-square w-full overflow-hidden rounded-DEFAULT bg-surface-container-low"
      >
        <img
          className={`h-full w-full object-cover transition-transform duration-500 ${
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
      </Link>

      <div className="flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-space-xs mb-1">
          <h3>
            <Link
              to={`/product/${product.id}`}
              className={`font-title-lg text-title-lg transition-colors ${
                soldOut
                  ? "text-on-surface-variant line-through"
                  : "text-on-surface group-hover:text-primary"
              }`}
            >
              {product.name}
            </Link>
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
        ) : null}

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
              disabled={!defaultSize}
              onClick={() => defaultSize && onAdd?.(product, defaultSize)}
              className="w-full py-space-sm px-space-md rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md font-semibold hover:bg-on-surface hover:text-surface-container-lowest transition-all flex items-center justify-center gap-space-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-lg">
                <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
              </span>
              <span>
                {defaultSize ? "Add to Request Bag" : "Unavailable"}
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

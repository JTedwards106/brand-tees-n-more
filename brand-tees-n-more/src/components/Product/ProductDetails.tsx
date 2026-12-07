import type { Product, Size } from "../../data/products";
import { formatProductPrice, formatPrice } from "../../utils/formatPrice";

type ProductDetailsProps = {
  product: Product;
  selectedSize: Size | null;
  onSizeChange: (size: Size) => void;
  quantity: number;
  maxQuantity: number;
  onQuantityChange: (change: number) => void;
  onAddToBag: () => void;
  canAdd: boolean;
};

export function ProductDetails({
  product,
  selectedSize,
  onSizeChange,
  quantity,
  maxQuantity,
  onQuantityChange,
  onAddToBag,
  canAdd,
}: ProductDetailsProps) {
  const soldOut = !product.inStock;
  const stockLabel = soldOut
    ? "Sold out"
    : product.stockCount !== undefined
      ? `${product.stockCount} in stock`
      : "In stock";

  return (
    <section className="flex flex-col gap-space-md rounded-lg bg-surface-container-lowest p-space-md shadow-sm lg:p-space-lg">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-space-xs">
          {product.brand && (
            <span className="inline-flex w-fit items-center rounded-full bg-inverse-surface px-space-md py-1 font-label-md text-label-md font-bold uppercase tracking-widest text-inverse-on-surface">
              {product.brand}
            </span>
          )}
          {product.tagline && (
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
              {product.tagline}
            </span>
          )}
          <div className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/70 text-on-secondary-container font-label-sm text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
            <span>{stockLabel}</span>
          </div>
        </div>
        <h1 className="font-headline-md text-headline-md text-inverse-surface lg:text-headline-lg">
          {product.name}
        </h1>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-price-tag text-price-tag text-primary-container drop-shadow-sm">
            {formatProductPrice(product.price)}
          </span>
          {product.price !== null &&
            product.compareAtPrice &&
            product.compareAtPrice > product.price && (
            <span className="font-body-sm text-body-sm text-secondary line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>

      <p className="font-body-md text-body-md text-on-surface-variant">
        {product.description}
      </p>

      <hr className="my-space-xs h-px border-0 bg-outline-variant/40" />

      <div className="flex flex-col gap-space-xs mt-1">
        <span className="font-label-lg text-label-lg text-on-surface">
          Select Size
        </span>
        <div
          className="grid grid-cols-5 gap-2"
          role="group"
          aria-label="Select a size"
        >
          {product.sizes.map((size) => {
            const available = !soldOut && product.sizes.includes(size);
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                disabled={!available}
                aria-pressed={active}
                onClick={() => onSizeChange(size)}
                className={`h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center transition-all ${
                  !available
                    ? "bg-surface-container-low text-outline/50 line-through cursor-not-allowed"
                    : active
                      ? "bg-inverse-surface text-inverse-on-surface shadow-md scale-105"
                      : "bg-surface-container text-on-surface active:scale-95 shadow-sm"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
        {product.fitTip && (
          <div className="flex items-center gap-2 mt-1 px-3 py-2 bg-surface-container-low rounded-DEFAULT text-on-surface-variant">
            <span className="text-[18px] text-tertiary">
              <i className="fa-solid fa-pen" aria-hidden="true"></i>
            </span>
            <p className="font-body-sm text-body-sm">
              <strong className="text-on-surface font-semibold">
                Fit tip:{" "}
              </strong>
              {product.fitTip}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="font-label-lg text-label-lg text-on-surface">
          Quantity
        </span>
        <div className="flex items-center bg-surface-container-high rounded-full p-1 shadow-inner">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => onQuantityChange(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-surface text-on-surface active:scale-90 transition-transform shadow-sm disabled:opacity-40"
          >
            <i className="fa-solid fa-minus" aria-hidden="true"></i>
          </button>
          <span
            className="w-12 text-center font-title-lg text-title-lg text-on-surface select-none"
            aria-live="polite"
          >
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={quantity >= maxQuantity}
            onClick={() => onQuantityChange(1)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-surface text-on-surface active:scale-90 transition-transform shadow-sm disabled:opacity-40"
          >
            <i className="fa-solid fa-plus" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div className="hidden items-center gap-space-sm lg:flex">
        <div className="flex shrink-0 flex-col">
          <span className="font-label-sm text-label-sm text-secondary">
            Estimate
          </span>
          <span className="font-price-tag text-price-tag text-primary">
            {formatProductPrice(
              product.price === null ? null : product.price * quantity,
            )}
          </span>
        </div>
        <button
          type="button"
          disabled={!canAdd}
          onClick={onAddToBag}
          className="flex h-12 flex-1 items-center justify-center gap-space-xs rounded-full bg-primary-container px-space-md font-label-md text-label-md text-on-primary-container shadow-sm transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
          <span>
            {soldOut
              ? "Sold out"
              : selectedSize
                ? "Add to request bag"
                : "Select a size"}
          </span>
        </button>
      </div>

      <div className="bg-surface-container-high rounded-lg p-space-md shadow-sm flex items-start gap-space-sm">
        <div className="w-9 h-9 rounded-full bg-primary-container/20 text-on-primary-container flex items-center justify-center shrink-0">
          <i className="fa-solid fa-truck-fast" aria-hidden="true"></i>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-label-lg text-label-lg text-on-surface">
            Pickup &amp; delivery
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-on-surface-variant font-body-sm text-body-sm">
            <span className="flex items-center gap-1 font-semibold text-primary">
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
              Kingston pickup (free)
            </span>
            <span className="text-outline-variant">•</span>
            <span>Islandwide delivery via Knutsford (~$800 JMD)</span>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-[#FFF8E7] p-space-md shadow-sm flex items-start gap-space-sm">
        <span className="text-[20px] text-tertiary shrink-0 mt-0.5">
          <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
        </span>
        <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant leading-relaxed">
          <strong className="font-semibold">
            No online payment required.{" "}
          </strong>
          This is a request only. Availability is confirmed when we reach out on
          WhatsApp, before any order is finalized.
        </p>
      </div>
    </section>
  );
}

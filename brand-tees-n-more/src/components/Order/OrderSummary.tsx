import type { useCart } from "../../context/useCart";
import {
  formatEstimatedTotal,
  formatProductPrice,
} from "../../utils/formatPrice";

type OrderLine = ReturnType<typeof useCart>["lines"][number];

type OrderSummaryProps = {
  lines: OrderLine[];
  count: number;
  total: number;
  hasUnpricedItems: boolean;
  expanded: boolean;
  onToggle: () => void;
};

export function OrderSummary({
  lines,
  count,
  total,
  hasUnpricedItems,
  expanded,
  onToggle,
}: OrderSummaryProps) {
  return (
    <section className="rounded-lg bg-surface-container-lowest p-space-md shadow-sm lg:sticky lg:top-24">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="order-summary-lines"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-space-sm text-left"
      >
        <span className="flex min-w-0 items-center gap-space-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-primary">
            <i className="fa-solid fa-bag-shopping" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-x-space-xs gap-y-1">
              <span className="font-title-lg text-title-lg text-on-surface">
                Your selected products
              </span>
              <span className="rounded-full bg-surface-container px-2 py-0.5 font-label-sm text-label-sm text-secondary">
                {count} {count === 1 ? "item" : "items"}
              </span>
            </span>
            <span className="block font-body-sm text-body-sm text-secondary">
              {expanded ? "Tap to hide item details" : "Tap to preview items"}
            </span>
          </span>
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container text-on-surface">
          <i
            className={`fa-solid fa-chevron-down text-xs transition-transform ${expanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {expanded && (
        <div
          id="order-summary-lines"
          className="mt-space-md flex flex-col gap-space-sm border-t border-outline-variant/30 pt-space-sm"
        >
          {lines.map(({ product, productId, size, quantity }) => (
            <div
              key={`${productId}-${size}`}
              className="flex min-w-0 items-center justify-between gap-space-sm rounded-DEFAULT bg-surface-container-low p-space-sm"
            >
              <div className="flex min-w-0 items-center gap-space-sm">
                <img
                  src={product.image}
                  alt=""
                  className="h-12 w-12 shrink-0 rounded-DEFAULT bg-surface-container-highest object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-label-lg text-label-lg text-on-surface">
                    {product.name}
                  </p>
                  <p className="truncate font-body-sm text-body-sm text-secondary">
                    {product.brand ? `${product.brand} · ` : ""}
                    Size {size} · Qty {quantity}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-right font-label-md text-label-md font-semibold text-on-surface">
                {formatProductPrice(
                  product.price === null ? null : product.price * quantity,
                )}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-space-md rounded-DEFAULT bg-surface-container-low p-space-md">
        <div className="flex items-baseline justify-between gap-space-sm">
          <span className="font-body-md text-body-md text-secondary">
            Estimated total
          </span>
          <span className="text-right font-price-tag text-price-tag text-primary">
            {formatEstimatedTotal(total, hasUnpricedItems)}
          </span>
        </div>
        {hasUnpricedItems && (
          <p className="mt-2 text-right font-body-sm text-body-sm text-on-surface-variant">
            Items marked “Price on request” are not included.
          </p>
        )}
        <p className="mt-2 flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
          <i
            className="fa-solid fa-truck-fast text-tertiary"
            aria-hidden="true"
          />
          Delivery fee, if any, will be confirmed by Davine.
        </p>
      </div>
    </section>
  );
}

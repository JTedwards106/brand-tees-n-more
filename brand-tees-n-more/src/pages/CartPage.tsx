import { Link } from "react-router-dom";
import {
  formatEstimatedTotal,
  formatProductPrice,
} from "../utils/formatPrice";
import { useCart } from "../context/useCart";

export function CartPage() {
  const {
    lines,
    count,
    total,
    hasUnpricedItems,
    setQuantity,
    removeItem,
  } = useCart();

  return (
    <main className="min-h-screen bg-surface px-margin py-space-lg">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="mb-space-md inline-flex items-center gap-space-xs rounded-full px-space-sm py-space-xs font-label-md text-label-md text-primary transition-colors hover:bg-surface-container"
        >
          <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          <span>Back to shop</span>
        </Link>
        <h1 className="font-headline-md text-headline-md text-on-surface">
          Your request bag
        </h1>
        <p className="mt-space-sm text-on-surface-variant">
          {count} {count === 1 ? "item" : "items"}
        </p>
        {lines.length > 0 && (
          <section className="mt-space-lg flex flex-col gap-space-sm rounded-lg bg-surface-container-lowest p-space-md shadow-sm">
            {lines.map(({ product, productId, size, quantity }) => (
              <div
                key={`${productId}-${size}`}
                className="flex flex-col gap-space-sm rounded-DEFAULT bg-surface-container-low p-space-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center justify-between gap-space-sm">
                  <div className="flex min-w-0 items-center gap-space-sm">
                    <img
                      src={product.image}
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-DEFAULT object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-label-lg text-label-lg text-on-surface">
                        {product.name}
                      </p>
                      <p className="font-body-sm text-body-sm text-secondary">
                        {product.brand ? `${product.brand} · ` : ""}
                        Size {size}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-label-md text-label-md font-semibold text-on-surface sm:hidden">
                    {formatProductPrice(
                      product.price === null ? null : product.price * quantity,
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-space-sm sm:shrink-0">
                  <div
                    className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high p-1"
                    aria-label={`Quantity for ${product.name}, size ${size}`}
                  >
                    <button
                      type="button"
                      aria-label={`Decrease ${product.name} quantity`}
                      disabled={quantity <= 1}
                      onClick={() =>
                        setQuantity(productId, size, quantity - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-on-surface shadow-sm transition-colors hover:bg-surface-container disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <i className="fa-solid fa-minus" aria-hidden="true" />
                    </button>
                    <span
                      className="min-w-8 text-center font-label-md text-label-md text-on-surface"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${product.name} quantity`}
                      onClick={() =>
                        setQuantity(productId, size, quantity + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-on-surface shadow-sm transition-colors hover:bg-surface-container"
                    >
                      <i className="fa-solid fa-plus" aria-hidden="true" />
                    </button>
                  </div>
                  <span className="hidden shrink-0 font-label-md text-label-md font-semibold text-on-surface sm:inline">
                    {formatProductPrice(
                      product.price === null ? null : product.price * quantity,
                    )}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name}, size ${size}, from request bag`}
                    onClick={() => removeItem(productId, size)}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1 font-label-sm text-label-sm text-error transition-colors hover:bg-error-container/60"
                  >
                    <i className="fa-solid fa-trash-can" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-outline-variant/30 pt-space-sm">
              <span className="font-label-lg text-label-lg text-on-surface">
                Estimated total
              </span>
              <span className="font-price-tag text-price-tag text-primary">
                {formatEstimatedTotal(total, hasUnpricedItems)}
              </span>
            </div>
            {hasUnpricedItems && (
              <p className="text-right font-body-sm text-body-sm text-on-surface-variant">
                Items marked “Price on request” are not included in this total.
              </p>
            )}
          </section>
        )}
        <div className="mt-space-lg flex flex-wrap items-center gap-space-md">
          <Link
            to="/"
            className="font-label-md text-label-md text-primary underline"
          >
            Keep shopping
          </Link>
          {count > 0 && (
            <Link
              to="/order-request"
              className="rounded-full bg-primary-container px-space-lg py-space-sm font-label-md text-label-md font-semibold text-on-primary-container shadow-sm"
            >
              Continue to order request
            </Link>
          )}
        </div>
        {lines.length === 0 && (
          <p className="mt-space-lg rounded-lg bg-surface-container-low p-space-md font-body-md text-body-md text-on-surface-variant">
            Your request bag is empty. Browse products and add items to see them
            here.
          </p>
        )}
      </div>
    </main>
  );
}

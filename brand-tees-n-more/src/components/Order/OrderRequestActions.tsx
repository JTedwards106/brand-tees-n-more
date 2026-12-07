import { formatEstimatedTotal } from "../../utils/formatPrice";

type OrderRequestActionsProps = {
  count: number;
  total: number;
  hasUnpricedItems: boolean;
  consent: boolean;
  onConsentChange: (consent: boolean) => void;
};

export function OrderRequestActions({
  count,
  total,
  hasUnpricedItems,
  consent,
  onConsentChange,
}: OrderRequestActionsProps) {
  return (
    <div className="flex flex-col gap-space-sm">
      <label className="flex cursor-pointer select-none items-start gap-space-sm rounded-DEFAULT bg-surface-container-lowest p-space-md">
        <input
          className="mt-1 h-5 w-5 shrink-0 accent-primary"
          checked={consent}
          onChange={(event) => onConsentChange(event.target.checked)}
          required
          type="checkbox"
        />
        <span className="font-label-lg text-label-lg text-on-surface">
          I agree to be contacted about my order.
        </span>
      </label>
      <div className="flex items-start gap-space-sm rounded-DEFAULT bg-surface-container p-space-md">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed">
          <i className="fa-solid fa-shield-halved" aria-hidden="true" />
        </span>
        <div>
          <p className="font-label-lg text-label-lg text-on-surface">
            No payment is taken on this site.
          </p>
          <p className="font-body-sm text-body-sm text-secondary">
            You only pay after we confirm product availability, size, and
            delivery details directly with you on WhatsApp.
          </p>
        </div>
      </div>
      <div className="hidden items-center justify-between gap-space-md rounded-lg bg-surface-container-lowest p-space-md shadow-sm lg:flex">
        <div>
          <p className="font-body-sm text-body-sm text-secondary">
            {count} {count === 1 ? "item" : "items"} in your request
          </p>
          <p className="font-label-lg text-label-lg text-on-surface">
            Estimated:{" "}
            <strong className="font-price-tag text-price-tag text-primary">
              {formatEstimatedTotal(total, hasUnpricedItems)}
            </strong>
          </p>
        </div>
        <button
          className="min-h-12 rounded-full bg-primary-container px-space-lg py-space-sm font-label-lg text-label-lg font-semibold text-on-primary-fixed shadow-sm transition-colors hover:bg-tertiary-container disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!consent}
          form="order-request-form"
          type="submit"
        >
          Send order request
        </button>
      </div>
    </div>
  );
}

import { formatEstimatedTotal } from "../../utils/formatPrice";

type OrderStickySubmitProps = {
  count: number;
  total: number;
  hasUnpricedItems: boolean;
};

export function OrderStickySubmit({
  count,
  total,
  hasUnpricedItems,
}: OrderStickySubmitProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-surface-container-lowest/95 px-margin pt-space-sm pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(13,28,47,0.08)] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-space-xs">
        <div className="flex items-center justify-between gap-space-sm px-1">
          <span className="font-body-sm text-body-sm text-secondary">
            {count} {count === 1 ? "item" : "items"} in your request
          </span>
          <span className="text-right font-label-lg text-label-lg text-on-surface">
            Estimated:{" "}
            <strong className="font-headline-sm text-headline-sm text-primary">
              {formatEstimatedTotal(total, hasUnpricedItems)}
            </strong>
          </span>
        </div>
        <button
          className="h-14 w-full select-none rounded-full bg-primary-container font-headline-sm text-headline-sm text-on-primary-fixed shadow-md transition-all hover:bg-tertiary-container active:scale-[0.98]"
          form="order-request-form"
          type="submit"
        >
          Send order request <span aria-hidden="true">✉️</span>
        </button>
        <p className="flex items-center justify-center gap-1.5 text-center font-label-sm text-label-sm text-secondary">
          <i className="fa-solid fa-lock text-emerald-600" aria-hidden="true" />
          Zero-risk inquiry · No payment taken online
        </p>
      </div>
    </div>
  );
}

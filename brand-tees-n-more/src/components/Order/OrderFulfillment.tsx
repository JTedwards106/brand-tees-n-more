import type { FulfillmentMethod } from "./types";

const parishes = [
  "Kingston & St. Andrew",
  "St. Catherine",
  "St. James",
  "Clarendon",
  "Manchester",
  "St. Ann",
  "Westmoreland",
  "Portland",
  "St. Elizabeth",
  "St. Mary",
  "St. Thomas",
  "Trelawny",
  "Hanover",
];

type OrderFulfillmentProps = {
  method: FulfillmentMethod;
  parish: string;
  address: string;
  onMethodChange: (method: FulfillmentMethod) => void;
  onParishChange: (parish: string) => void;
  onAddressChange: (address: string) => void;
};

export function OrderFulfillment({
  method,
  parish,
  address,
  onMethodChange,
  onParishChange,
  onAddressChange,
}: OrderFulfillmentProps) {
  return (
    <section className="flex flex-col gap-space-md rounded-lg bg-surface-container-lowest p-space-md shadow-sm">
      <div className="flex items-center gap-space-xs">
        <i className="fa-solid fa-truck-fast text-primary" aria-hidden="true" />
        <h2 className="font-title-lg text-title-lg text-on-surface">
          Fulfillment method
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-2">
        <label
          className={`flex cursor-pointer items-start gap-space-sm rounded-DEFAULT p-space-md transition-colors ${
            method === "pickup"
              ? "bg-surface-container-high shadow-sm"
              : "bg-surface-container-low hover:bg-surface-container"
          }`}
        >
          <input
            className="mt-1 h-5 w-5 accent-primary"
            checked={method === "pickup"}
            name="fulfillment"
            onChange={() => onMethodChange("pickup")}
            type="radio"
            value="pickup"
          />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center justify-between gap-1">
              <span className="font-label-lg text-label-lg text-on-surface">
                Kingston pickup
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-label-sm text-label-sm font-bold text-emerald-800">
                Free
              </span>
            </span>
            <span className="mt-1 block font-body-sm text-body-sm text-secondary">
              Meet at a convenient public spot in Kingston 10 or Half Way Tree.
            </span>
          </span>
        </label>

        <label
          className={`flex cursor-pointer items-start gap-space-sm rounded-DEFAULT p-space-md transition-colors ${
            method === "delivery"
              ? "bg-surface-container-high shadow-sm"
              : "bg-surface-container-low hover:bg-surface-container"
          }`}
        >
          <input
            className="mt-1 h-5 w-5 accent-primary"
            checked={method === "delivery"}
            name="fulfillment"
            onChange={() => onMethodChange("delivery")}
            type="radio"
            value="delivery"
          />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center justify-between gap-1">
              <span className="font-label-lg text-label-lg text-on-surface">
                Parish delivery
              </span>
              <span className="rounded-full bg-primary-fixed px-2 py-0.5 font-label-sm text-label-sm font-bold text-primary">
                Islandwide
              </span>
            </span>
            <span className="mt-1 block font-body-sm text-body-sm text-secondary">
              Via Knutsford Express or ZipMail to your parish.
            </span>
          </span>
        </label>
      </div>

      {method === "delivery" && (
        <div className="grid grid-cols-1 gap-space-md border-t border-outline-variant/30 pt-space-md md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              className="font-label-md text-label-md text-on-surface"
              htmlFor="order-parish"
            >
              Parish <span className="text-error">*</span>
            </label>
            <select
              id="order-parish"
              className="h-12 w-full cursor-pointer appearance-none rounded-DEFAULT bg-surface-container-low px-space-md font-body-md text-body-md text-on-surface focus:bg-surface-container focus:outline-none focus:ring-2 focus:ring-primary/40"
              required
              value={parish}
              onChange={(event) => onParishChange(event.target.value)}
            >
              <option disabled value="">
                Select your parish
              </option>
              {parishes.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              className="font-label-md text-label-md text-on-surface"
              htmlFor="order-address"
            >
              Street address or depot <span className="text-error">*</span>
            </label>
            <textarea
              id="order-address"
              className="min-h-12 w-full resize-y rounded-DEFAULT bg-surface-container-low p-space-md font-body-md text-body-md text-on-surface placeholder:text-outline focus:bg-surface-container focus:outline-none focus:ring-2 focus:ring-primary/40"
              placeholder="Street address or Knutsford / ZipMail depot"
              required
              rows={2}
              value={address}
              onChange={(event) => onAddressChange(event.target.value)}
            />
          </div>
        </div>
      )}
    </section>
  );
}

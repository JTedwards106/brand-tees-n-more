import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { OrderContactDetails } from "../components/Order/OrderContactDetails";
import { OrderHeader } from "../components/Order/OrderHeader";
import { OrderRequestActions } from "../components/Order/OrderRequestActions";
import { OrderStickySubmit } from "../components/Order/OrderStickySubmit";
import { OrderSummary } from "../components/Order/OrderSummary";
import { useCart } from "../context/useCart";
import {
  formatEstimatedTotal,
  formatProductPrice,
} from "../utils/formatPrice";

const WHATSAPP_NUMBER = "18765274609";

export function OrderRequestPage() {
  const { lines, count, total, hasUnpricedItems } = useCart();
  const [summaryExpanded, setSummaryExpanded] = useState(true);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);

  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lines.length === 0 || !consent) {
      return;
    }

    const itemDetails = lines
      .map(({ product, size, quantity }, index) => {
        const name =
          product.brand &&
          product.name
            .toLowerCase()
            .startsWith(`${product.brand.toLowerCase()} `)
            ? product.name
            : [product.brand, product.name].filter(Boolean).join(" ");

        return [
          `Product ${index + 1}: ${name}`,
          new URL(product.image, window.location.origin).toString(),
          `Size: ${size}`,
          `Quantity: ${quantity}`,
          `Price: ${formatProductPrice(product.price === null ? null : product.price * quantity)}`,
        ].join("\n");
      })
      .join("\n\n--------------------\n\n");
    const message = [
      "Hello Dave! I'd like to send an order request for Brand Tees n more.",
      "",
      itemDetails,
      "",
      `Estimated total: ${formatEstimatedTotal(total, hasUnpricedItems)}`,
      ...(hasUnpricedItems
        ? ["Items marked “Price on request” are not included in the estimate."]
        : []),
      "",
      `Customer: ${fullName.trim()}`,
      `Phone: +1 (876) ${phoneNumber.trim()}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
      `Notes: ${notes.trim() || "None"}`,
      "",
      "I understand this is a request and availability will be confirmed before payment.",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  if (lines.length === 0) {
    return (
      <>
        <OrderHeader />
        <main className="min-h-screen bg-surface px-margin pt-24 pb-space-2xl xl:px-margin-desktop xl:pt-28">
          <Link
            to="/"
            className="mx-auto mb-space-md hidden max-w-xl items-center gap-space-xs rounded-full px-space-sm py-space-xs font-label-md text-label-md text-primary transition-colors hover:bg-surface-container xl:inline-flex"
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            <span>Back to shop</span>
          </Link>
          <section className="mx-auto flex max-w-xl flex-col items-center gap-space-md rounded-lg bg-surface-container-lowest p-space-xl text-center shadow-sm">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high text-primary">
              <i
                className="fa-solid fa-bag-shopping text-2xl"
                aria-hidden="true"
              />
            </span>
            <h1 className="font-headline-md text-headline-md text-on-surface">
              Your request bag is empty
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Add a product to your bag before sending an order request.
            </p>
            <Link
              to="/"
              className="rounded-full bg-primary-container px-space-lg py-space-sm font-label-md text-label-md font-semibold text-on-primary-container"
            >
              Browse products
            </Link>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <OrderHeader />
      <main className="min-h-screen bg-surface pt-16 xl:pt-20">
        <div className="mx-auto max-w-[1200px] px-margin pb-56 pt-space-md lg:px-space-xl lg:pb-48 xl:px-margin-desktop xl:pt-space-lg">
          <Link
            to="/cart"
            className="mb-space-md hidden items-center gap-space-xs rounded-full px-space-sm py-space-xs font-label-md text-label-md text-primary transition-colors hover:bg-surface-container xl:inline-flex"
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            <span>Back to request bag</span>
          </Link>
          <div className="mb-space-md flex items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-xs">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-container font-label-sm text-label-sm text-on-primary-container">
                2
              </span>
              <h1 className="font-title-lg text-title-lg text-on-surface">
                Order details &amp; contact
              </h1>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface-container px-space-sm py-1 font-label-sm text-label-sm text-secondary">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Direct with Dave
            </span>
          </div>

          <form
            id="order-request-form"
            className="grid grid-cols-1 items-start gap-space-md lg:grid-cols-12 lg:gap-gutter-desktop"
            onSubmit={submitRequest}
          >
            <div className="flex min-w-0 flex-col gap-space-md lg:col-span-5">
              <OrderSummary
                lines={lines}
                count={count}
                total={total}
                hasUnpricedItems={hasUnpricedItems}
                expanded={summaryExpanded}
                onToggle={() => setSummaryExpanded((expanded) => !expanded)}
              />
            </div>
            <div className="flex min-w-0 flex-col gap-space-md lg:col-span-7">
              <OrderContactDetails
                fullName={fullName}
                phoneNumber={phoneNumber}
                email={email}
                onFullNameChange={setFullName}
                onPhoneNumberChange={setPhoneNumber}
                onEmailChange={setEmail}
              />
              <section className="flex flex-col gap-space-sm rounded-lg bg-surface-container-lowest p-space-md shadow-sm">
                <div className="flex items-center gap-space-xs">
                  <i
                    className="fa-solid fa-pen-to-square text-primary"
                    aria-hidden="true"
                  />
                  <label
                    className="font-title-lg text-title-lg text-on-surface"
                    htmlFor="order-notes"
                  >
                    Special requests &amp; notes
                  </label>
                </div>
                <textarea
                  id="order-notes"
                  className="w-full resize-y rounded-DEFAULT bg-surface-container-low p-space-md font-body-md text-body-md text-on-surface placeholder:text-outline focus:bg-surface-container focus:outline-none"
                  rows={3}
                  placeholder="Preferred pickup time, WhatsApp message only, or a second choice..."
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </section>
              <OrderRequestActions
                count={count}
                total={total}
                hasUnpricedItems={hasUnpricedItems}
                consent={consent}
                onConsentChange={setConsent}
              />
            </div>
          </form>
        </div>
      </main>
      <OrderStickySubmit
        count={count}
        total={total}
        hasUnpricedItems={hasUnpricedItems}
      />
    </>
  );
}

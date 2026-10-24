import { useState } from "react";

const galleryImages = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCHOuYAYIf6SvhKUADFr1HQQgz8orDC9-sxavj1nDOgOxoMxKYMRMHSbQaLV_iBZfyY9jbsKq0wK0vfESS5I5RbkOpYbPQMIuET5TwhVMBIs6Ux3zsNCCwxVWuQG_E7hSHTpT7Di3vg3NO6XvUlr5RLhdaycyopaGvI5zNvHOx78vfUoOKpotyt2MgfN8zJCnpfLLO_IWavGMdHeLc-JJXuIDF0wmdyyw_pETgswbg31B7elT7iGci0Q",
    alt: "Front view of the forest green streetwear graphic t-shirt showing detailed typography print and chest graphic on neutral background.",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDweMNSLJ7cMByfkDFeWW87nx3TfyUrNclydq89b61j7Jv3tpwj7AhOH6pu81FpDUqffO9_BLDBuAAMFDu7P5uy6QElCroVpNylwgej-ZihTC16wYkp19ARsu38m0iDplV52woAKLE6VllkJgCU6mAcjEyMWuCZEsGZtlawlTHaEzcZViYioF3L4yJ3p9PvrGrpxiFOpjfGSvrkW0SDE5YzIOCgFnrVYcSfOZEDnURTOzCDVFKYws7uXw",
    alt: "Back view of the forest green streetwear tee displaying minimalist back collar branding and boxy fit silhouette.",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMVaalYWPIvuqf5ZqdjiyyYhCfTHvjjhWRTBgUQtnL6ok76YBh9LfqxP4LyJ3jAjsO41TKtCnugoQqVsiRMOcDcPXJi3i4yz4oaUnLg-nBfTjKl0o6obD2-D8ORV7PrLxTeowyOAYOP-9tAGBKXYuFc1ABU685w4eU50a8SMg9cOE4qE6FGpKIxF4od580V4J9iYmtxodEvAjhmpKXMCGSNptP04u_f39kDPrxOcVQYDdlQnwhm6945g",
    alt: "Macro close-up shot of rich 240 GSM forest green combed cotton knit weave and thick durable ribbed collar texture.",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnxQhmGux59Z490lAZARLrv4H9D2FLv7TnFA1eT7slWJC7U0BKrfsT9mF8t6t8Zx9UvsSe4Uo_L3Po2nvo80d1L_X31H5ZMe9eiwJQC9E0qln-sWbv03NccA4UXfIxtP5MOXNB8ZE8P5KvXDLQPCH9mOpSSMJbgaXi-_eXNhKFVLSNIFkx1KxwhcRe5VOwNQzq_s0VSo2S6p0P033IVPjXaN9TPgww1fTyID9tHYVVkiwmNEGWcaDfUg",
    alt: "Editorial lookbook photograph of a stylish Jamaican male model wearing the relaxed oversized forest green tee in tropical urban Kingston afternoon light.",
  },
];

type ProductSize = "S" | "M" | "L";

export function ProductPage() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>("M");
  const [quantity, setQuantity] = useState(1);
  const [toastMessage, setToastMessage] = useState("Added to bag!");
  const [isToastVisible, setIsToastVisible] = useState(false);

  function changeQuantity(change: number) {
    setQuantity((currentQuantity) =>
      Math.min(4, Math.max(1, currentQuantity + change)),
    );
  }

  function addToBag() {
    setToastMessage(`${quantity}x (${selectedSize}) added to bag!`);
    setIsToastVisible(true);
    window.setTimeout(() => setIsToastVisible(false), 2400);
  }

  return (
    <main className="flex-1 flex flex-col relative w-full pt-16 bg-surface">
      <div className="flex flex-col w-full pb-32">
        <div className="px-margin pt-space-md flex items-center justify-between">
          <button
            className="inline-flex items-center gap-space-xs bg-surface-container-high text-on-surface px-space-md py-space-xs rounded-full font-label-md text-label-md active:scale-95 transition-transform shadow-sm"
            onClick={() => window.history.back()}
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_back
            </span>
            <span>Back to Shop</span>
          </button>
          <div className="flex items-center gap-1.5 px-space-sm py-1 bg-surface-container rounded-full text-secondary font-label-sm text-label-sm">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
            <span>Authentic Drop</span>
          </div>
        </div>
        <section className="px-margin mt-space-md">
          <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface-container-low shadow-md">
            <img
              alt={galleryImages[activeImageIndex].alt}
              className="w-full h-full object-cover transition-opacity duration-300"
              data-alt={galleryImages[activeImageIndex].alt}
              id="main-product-img"
              src={galleryImages[activeImageIndex].src}
            />
            <span className="absolute top-3 left-3 bg-inverse-surface/85 backdrop-blur-md text-inverse-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm tracking-wider uppercase">
              Nike
            </span>
            <div className="absolute bottom-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md px-2.5 py-1 rounded-full text-on-surface flex items-center gap-1 shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-primary">
                photo_camera
              </span>
              <span
                className="font-label-sm text-label-sm"
                id="gallery-counter"
              >
                1/4
              </span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-space-sm mt-space-sm">
            <button
              className={`gallery-thumb aspect-square rounded-DEFAULT overflow-hidden bg-surface-container p-0.5 shadow-sm transition-all ${activeImageIndex === 0 ? "scale-[0.98] ring-2 ring-primary" : "opacity-70 hover:opacity-100"}`}
              onClick={() => setActiveImageIndex(0)}
            >
              <img
                alt="Thumbnail front"
                className="w-full h-full object-cover rounded-[14px]"
                data-alt="Front view of the forest green streetwear graphic t-shirt showing detailed typography print and chest graphic on neutral background."
                src={galleryImages[0].src}
              />
            </button>
            <button
              className={`gallery-thumb aspect-square rounded-DEFAULT overflow-hidden bg-surface-container p-0.5 shadow-sm transition-all ${activeImageIndex === 1 ? "scale-[0.98] ring-2 ring-primary" : "opacity-70 hover:opacity-100"}`}
              onClick={() => setActiveImageIndex(1)}
            >
              <img
                alt="Thumbnail back"
                className="w-full h-full object-cover rounded-[14px]"
                data-alt="Back view of the forest green streetwear tee displaying minimalist back collar branding and boxy fit silhouette."
                src={galleryImages[1].src}
              />
            </button>
            <button
              className={`gallery-thumb aspect-square rounded-DEFAULT overflow-hidden bg-surface-container p-0.5 shadow-sm transition-all ${activeImageIndex === 2 ? "scale-[0.98] ring-2 ring-primary" : "opacity-70 hover:opacity-100"}`}
              onClick={() => setActiveImageIndex(2)}
            >
              <img
                alt="Thumbnail texture"
                className="w-full h-full object-cover rounded-[14px]"
                data-alt="Macro close-up shot of rich 240 GSM forest green combed cotton knit weave and thick durable ribbed collar texture."
                src={galleryImages[2].src}
              />
            </button>
            <button
              className={`gallery-thumb aspect-square rounded-DEFAULT overflow-hidden bg-surface-container p-0.5 shadow-sm transition-all ${activeImageIndex === 3 ? "scale-[0.98] ring-2 ring-primary" : "opacity-70 hover:opacity-100"}`}
              onClick={() => setActiveImageIndex(3)}
            >
              <img
                alt="Thumbnail model fit"
                className="w-full h-full object-cover rounded-[14px]"
                data-alt="Editorial lookbook photograph of a stylish Jamaican male model wearing the relaxed oversized forest green tee in tropical urban Kingston afternoon light."
                src={galleryImages[3].src}
              />
            </button>
          </div>
        </section>
        <section className="px-margin mt-space-lg flex flex-col gap-space-md">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
                Original Street Drop
              </span>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/70 text-on-secondary-container font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
                <span>4 in stock in Kingston</span>
              </div>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Retro Club Essential Tee
            </h2>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-price-tag text-price-tag text-primary-container drop-shadow-sm">
                $5,200 JMD
              </span>
              <span className="font-body-sm text-body-sm text-secondary line-through">
                $6,500 JMD
              </span>
            </div>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">
            100% heavyweight combed cotton (240 GSM). Relaxed streetwear boxy
            cut with ribbed collar. Breathable fabric made for warm Jamaican
            weather.
          </p>
          <div className="flex flex-col gap-space-xs mt-1">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface">
                Select Size
              </span>
              <span className="font-label-sm text-label-sm text-primary underline underline-offset-4 cursor-pointer">
                Fit Advice
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2" id="size-selector-group">
              <button
                className={`size-chip h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center transition-all ${selectedSize === "S" ? "bg-inverse-surface text-inverse-on-surface shadow-md scale-105" : "bg-surface-container text-on-surface active:scale-95 shadow-sm"}`}
                onClick={() => setSelectedSize("S")}
              >
                S
              </button>
              <button
                className={`size-chip h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center transition-all ${selectedSize === "M" ? "bg-inverse-surface text-inverse-on-surface shadow-md scale-105" : "bg-surface-container text-on-surface active:scale-95 shadow-sm"}`}
                onClick={() => setSelectedSize("M")}
              >
                M
              </button>
              <button
                className={`size-chip h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center transition-all ${selectedSize === "L" ? "bg-inverse-surface text-inverse-on-surface shadow-md scale-105" : "bg-surface-container text-on-surface active:scale-95 shadow-sm"}`}
                onClick={() => setSelectedSize("L")}
              >
                L
              </button>
              <button
                className="h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center bg-surface-container-low text-outline/50 line-through cursor-not-allowed"
                disabled
              >
                XL
              </button>
              <button
                className="h-12 rounded-full font-label-lg text-label-lg flex items-center justify-center bg-surface-container-low text-outline/50 line-through cursor-not-allowed"
                disabled
              >
                XXL
              </button>
            </div>
            <div className="flex items-center gap-2 mt-1 px-3 py-2 bg-surface-container-low rounded-DEFAULT text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px] text-tertiary">
                stylus
              </span>
              <p className="font-body-sm text-body-sm">
                <strong className="text-on-surface font-semibold">
                  Dave's fit tip:
                </strong>
                Fits true to size, size up for oversized streetwear look.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="font-label-lg text-label-lg text-on-surface">
              Quantity
            </span>
            <div className="flex items-center bg-surface-container-high rounded-full p-1 shadow-inner">
              <button
                aria-label="Decrease quantity"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-surface text-on-surface active:scale-90 transition-transform shadow-sm"
                onClick={() => changeQuantity(-1)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  remove
                </span>
              </button>
              <span
                className="w-12 text-center font-title-lg text-title-lg text-on-surface select-none"
                id="quantity-val"
              >
                {quantity}
              </span>
              <button
                aria-label="Increase quantity"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-surface text-on-surface active:scale-90 transition-transform shadow-sm"
                onClick={() => changeQuantity(1)}
              >
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
              </button>
            </div>
          </div>
          <div className="bg-surface-container-high rounded-lg p-space-md shadow-sm flex flex-col gap-space-sm">
            <div className="flex items-start gap-space-sm">
              <div className="w-9 h-9 rounded-full bg-primary-container/20 text-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  local_shipping
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Speedy Local Dispatch
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-on-surface-variant font-body-sm text-body-sm">
                  <span className="flex items-center gap-1 font-semibold text-primary">
                    <span className="material-symbols-outlined text-[16px]">
                      location_on
                    </span>
                    Kingston Pickup (Free)
                  </span>
                  <span className="text-outline-variant">•</span>
                  <span>Knutsford Islandwide (~$800 JMD)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-primary-fixed/30 rounded-lg p-space-md shadow-sm">
            <div className="flex items-start gap-space-sm">
              <span className="material-symbols-outlined text-[20px] text-tertiary shrink-0 mt-0.5">
                verified_user
              </span>
              <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant leading-relaxed">
                <strong className="font-semibold">Friendly Reminder:</strong>
                Availability is directly confirmed when Dave reaches out on
                WhatsApp before any order is finalized. Zero pressure reserve!
              </p>
            </div>
          </div>
        </section>
        <div
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-inverse-surface text-inverse-on-surface px-space-md py-space-xs rounded-full shadow-lg transition-all duration-300 flex items-center gap-2 ${isToastVisible ? "opacity-100 translate-y-2" : "opacity-0 pointer-events-none"}`}
          id="cart-toast"
        >
          <span className="material-symbols-outlined text-[18px] text-primary-container">
            check_circle
          </span>
          <span className="font-label-md text-label-md" id="toast-message">
            {toastMessage}
          </span>
        </div>
        <div className="fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-8px_24px_rgba(13,28,47,0.08)] px-margin py-3 pb-safe">
          <div className="flex items-center justify-between gap-space-md max-w-lg mx-auto">
            <div className="flex flex-col shrink-0">
              <span className="font-label-sm text-label-sm text-secondary">
                Total Estimate
              </span>
              <span
                className="font-price-tag text-price-tag text-primary-container leading-none"
                id="bottom-total-display"
              >
                ${(quantity * 5200).toLocaleString()} JMD
              </span>
            </div>
            <button
              className="flex-1 h-14 bg-primary-container text-on-primary-container rounded-full font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all hover:brightness-105"
              onClick={addToBag}
            >
              <span className="material-symbols-outlined text-[22px]">
                shopping_bag
              </span>
              <span>Add to cart</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

import { useEffect, useRef, useState } from "react";
import type { Product } from "../../data/products";

type ProductGalleryProps = {
  product: Product;
};

export function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.galleryImages?.length
    ? product.galleryImages
    : [{ src: product.image, alt: product.description }];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const viewerRef = useRef<HTMLDivElement>(null);
  const imageButtonRef = useRef<HTMLButtonElement>(null);
  const activeImage = images[activeImageIndex];

  const showPrevious = () => {
    setZoomLevel(1);
    setActiveImageIndex((index) => (index - 1 + images.length) % images.length);
  };
  const showNext = () => {
    setZoomLevel(1);
    setActiveImageIndex((index) => (index + 1) % images.length);
  };

  useEffect(() => {
    if (!isViewerOpen) return;

    const previousOverflow = document.body.style.overflow;
    const imageButton = imageButtonRef.current;
    document.body.style.overflow = "hidden";
    viewerRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsViewerOpen(false);
        setZoomLevel(1);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        setZoomLevel(1);
        setActiveImageIndex(
          (index) => (index - 1 + images.length) % images.length,
        );
      } else if (event.key === "ArrowRight" && images.length > 1) {
        setZoomLevel(1);
        setActiveImageIndex((index) => (index + 1) % images.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      imageButton?.focus();
    };
  }, [isViewerOpen, images.length]);

  return (
    <section className="mt-space-md lg:mt-0">
      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface-container-low shadow-md">
        <button
          ref={imageButtonRef}
          aria-label={`View photo ${activeImageIndex + 1} of ${images.length} larger`}
          className="absolute inset-0 h-full w-full cursor-zoom-in p-0 text-left"
          onClick={() => {
            setZoomLevel(1);
            setIsViewerOpen(true);
          }}
          type="button"
        >
          <img
            alt={activeImage.alt}
            className="h-full w-full object-cover transition-opacity duration-300"
            src={activeImage.src}
          />
        </button>
        {product.brand && (
          <span className="absolute top-3 left-3 bg-inverse-surface/85 backdrop-blur-md text-inverse-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm tracking-wider uppercase lg:hidden">
            {product.brand}
          </span>
        )}
        {images.length > 1 && (
          <>
            <button
              aria-label="Show previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface-container-lowest/90 text-on-surface shadow-md transition hover:bg-surface-container-lowest"
              onClick={showPrevious}
              type="button"
            >
              <i className="fa-solid fa-chevron-left" aria-hidden="true" />
            </button>
            <button
              aria-label="Show next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface-container-lowest/90 text-on-surface shadow-md transition hover:bg-surface-container-lowest"
              onClick={showNext}
              type="button"
            >
              <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            </button>
          </>
        )}
        <div className="absolute bottom-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md px-2.5 py-1 rounded-full text-on-surface flex items-center gap-1 shadow-sm">
          <span className="text-[16px] text-primary">
            <i className="fa-solid fa-camera" aria-hidden="true"></i>
          </span>
          <span className="font-label-sm text-label-sm">
            {activeImageIndex + 1}/{images.length}
          </span>
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-space-sm mt-space-sm">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Show photo ${index + 1} of ${images.length}`}
              aria-current={activeImageIndex === index}
              onClick={() => {
                setZoomLevel(1);
                setActiveImageIndex(index);
              }}
              className={`aspect-square rounded-DEFAULT overflow-hidden bg-surface-container p-0.5 shadow-sm transition-all ${
                activeImageIndex === index
                  ? "scale-[0.98] ring-2 ring-primary"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <img
                alt=""
                className="w-full h-full object-cover rounded-[14px]"
                src={image.src}
              />
            </button>
          ))}
        </div>
      )}

      {isViewerOpen && (
        <div
          ref={viewerRef}
          aria-label={`${product.name} image viewer`}
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/90 text-white"
          onClick={() => {
            setIsViewerOpen(false);
            setZoomLevel(1);
          }}
          role="dialog"
          tabIndex={-1}
        >
          <button
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl hover:bg-white/25"
            onClick={() => {
              setIsViewerOpen(false);
              setZoomLevel(1);
            }}
            type="button"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
          {images.length > 1 && (
            <>
              <button
                aria-label="Show previous photo"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl hover:bg-white/25 sm:left-6"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                type="button"
              >
                <i className="fa-solid fa-chevron-left" aria-hidden="true" />
              </button>
              <button
                aria-label="Show next photo"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl hover:bg-white/25 sm:right-6"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                type="button"
              >
                <i className="fa-solid fa-chevron-right" aria-hidden="true" />
              </button>
            </>
          )}
          <div className="absolute inset-x-14 top-16 bottom-24 flex items-center justify-center overflow-auto sm:inset-x-20">
            <img
              alt={activeImage.alt}
              className="max-h-full max-w-full object-contain transition-transform duration-200"
              onClick={(event) => {
                event.stopPropagation();
                setZoomLevel((level) => (level === 1 ? 2 : 1));
              }}
              src={activeImage.src}
              style={
                zoomLevel > 1
                  ? {
                      height: `${zoomLevel * 100}%`,
                      maxHeight: "none",
                      maxWidth: "none",
                      width: "auto",
                    }
                  : undefined
              }
            />
          </div>
          <div
            aria-label={`Photo ${activeImageIndex + 1} of ${images.length}`}
            aria-live="polite"
            className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-space-sm rounded-full bg-white/15 px-space-md py-space-xs"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Zoom out"
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/15 disabled:opacity-40"
              disabled={zoomLevel <= 1}
              onClick={() => setZoomLevel((level) => Math.max(1, level - 0.5))}
              type="button"
            >
              <i className="fa-solid fa-magnifying-glass-minus" aria-hidden="true" />
            </button>
            <span className="min-w-12 text-center font-label-md text-label-md">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              aria-label="Zoom in"
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/15 disabled:opacity-40"
              disabled={zoomLevel >= 3}
              onClick={() => setZoomLevel((level) => Math.min(3, level + 0.5))}
              type="button"
            >
              <i className="fa-solid fa-magnifying-glass-plus" aria-hidden="true" />
            </button>
            <span className="font-label-sm text-label-sm">
              {activeImageIndex + 1}/{images.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

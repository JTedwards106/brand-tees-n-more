import { useState } from "react";
import type { Product } from "../../data/products";

type ProductGalleryProps = {
  product: Product;
};

export function ProductGallery({ product }: ProductGalleryProps) {
  // Fall back to the main image if a shirt has no gallery yet
  const images = product.galleryImages?.length
    ? product.galleryImages
    : [{ src: product.image, alt: product.description }];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const activeImage = images[activeImageIndex];

  return (
    <section className="mt-space-md lg:mt-0">
      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface-container-low shadow-md">
        <img
          alt={activeImage.alt}
          className="w-full h-full object-cover transition-opacity duration-300"
          src={activeImage.src}
        />
        <span className="absolute top-3 left-3 bg-inverse-surface/85 backdrop-blur-md text-inverse-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm tracking-wider uppercase lg:hidden">
          {product.brand}
        </span>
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
              onClick={() => setActiveImageIndex(index)}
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
    </section>
  );
}

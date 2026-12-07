import { products } from "../../data/products";
import { useCatalog } from "../../context/CatalogContext";

function getSizes() {
  const sizes = new Set(products.flatMap((product) => product.sizes));
  return [...sizes].sort((a, b) => {
    const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
    const aIndex = sizeOrder.indexOf(a);
    const bIndex = sizeOrder.indexOf(b);
    if (aIndex >= 0 || bIndex >= 0) {
      if (aIndex < 0) return 1;
      if (bIndex < 0) return -1;
      return aIndex - bIndex;
    }
    return Number(a) - Number(b);
  });
}

export function Filter() {
  const {
    selectedBrands,
    selectedCategories,
    selectedSizes,
    inStockOnly,
    priceOnRequestOnly,
    toggleBrand,
    toggleCategory,
    toggleSize,
    toggleInStock,
    togglePriceOnRequest,
    resetFilters,
  } = useCatalog();
  const brands = [
    ...new Set(
      products.flatMap((product) => (product.brand ? [product.brand] : [])),
    ),
  ].sort();
  const categories = [...new Set(products.map((product) => product.category))].sort();
  const sizes = getSizes();
  const inStockCount = products.filter((product) => product.inStock).length;
  const priceOnRequestCount = products.filter(
    (product) => product.price === null,
  ).length;
  const soldOutCount = products.filter((product) => !product.inStock).length;

  function applyDesktopFilter(update: () => void) {
    update();
    if (window.matchMedia("(min-width: 1024px)").matches) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="p-space-lg bg-surface-container-lowest rounded-lg shadow-sm flex flex-col gap-space-lg">
      <div className="flex items-center justify-between pb-space-xs">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Filters
        </h2>
        <button
          className="font-label-sm text-label-sm text-primary uppercase font-bold hover:underline"
          onClick={() => applyDesktopFilter(resetFilters)}
          type="button"
        >
          Reset All
        </button>
      </div>
      <div className="flex flex-col gap-space-sm">
        <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-wider font-bold">
          Category
        </span>
        <div className="flex flex-col gap-space-xs">
          {categories.map((category) => {
            const count = products.filter(
              (product) => product.category === category,
            ).length;
            return (
              <label
                className="flex items-center justify-between p-space-xs rounded-md hover:bg-surface-container cursor-pointer transition-colors group"
                key={category}
              >
                <span className="flex items-center gap-space-xs font-body-md text-body-md text-on-surface group-hover:text-primary">
                  <input
                    checked={selectedCategories.includes(category)}
                    className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
                    onChange={() =>
                      applyDesktopFilter(() => toggleCategory(category))
                    }
                    type="checkbox"
                  />
                  <span>{category}</span>
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col gap-space-sm">
        <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-wider font-bold">
          Brand
        </span>
        <div className="flex flex-col gap-space-xs">
          {brands.map((brand) => {
            const count = products.filter(
              (product) => product.brand === brand,
            ).length;
            return (
              <label
                className="flex items-center justify-between p-space-xs rounded-md hover:bg-surface-container cursor-pointer transition-colors group"
                key={brand}
              >
                <span className="flex items-center gap-space-xs font-body-md text-body-md text-on-surface group-hover:text-primary">
                  <input
                    checked={selectedBrands.includes(brand)}
                    className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
                    onChange={() =>
                      applyDesktopFilter(() => toggleBrand(brand))
                    }
                    type="checkbox"
                  />
                  <span>{brand}</span>
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col gap-space-sm pt-space-xs">
        <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-wider font-bold">
          Size
        </span>
        <div className="grid grid-cols-4 gap-space-xs">
          {sizes.map((size) => (
            <button
              aria-pressed={selectedSizes.includes(size)}
              className={`h-10 rounded-DEFAULT font-label-md text-label-md transition-colors ${
                selectedSizes.includes(size)
                  ? "bg-inverse-surface text-inverse-on-surface shadow-sm"
                  : "bg-surface-container text-on-surface hover:bg-surface-container-high"
              }`}
              key={size}
              onClick={() => applyDesktopFilter(() => toggleSize(size))}
              type="button"
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-space-sm pt-space-xs">
        <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-wider font-bold">
          Availability
        </span>
        <div className="flex flex-col gap-space-xs">
          <label className="flex items-center justify-between p-space-xs rounded-md hover:bg-surface-container cursor-pointer transition-colors group">
            <span className="flex items-center gap-space-xs font-body-md text-body-md text-on-surface">
              <input
                checked={inStockOnly}
                className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
                onChange={() => applyDesktopFilter(toggleInStock)}
                type="checkbox"
              />
              <span>In stock</span>
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {inStockCount}
            </span>
          </label>
          {soldOutCount > 0 && (
            <div className="flex items-center justify-between p-space-xs text-on-surface-variant">
              <span>Sold out</span>
              <span className="font-label-sm text-label-sm">{soldOutCount}</span>
            </div>
          )}
          {priceOnRequestCount > 0 && (
            <label className="flex items-center justify-between p-space-xs rounded-md hover:bg-surface-container cursor-pointer transition-colors group">
              <span className="flex items-center gap-space-xs font-body-md text-body-md text-on-surface">
                <input
                  checked={priceOnRequestOnly}
                  className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
                  onChange={() => applyDesktopFilter(togglePriceOnRequest)}
                  type="checkbox"
                />
                <span>Price on request</span>
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                {priceOnRequestCount}
              </span>
            </label>
          )}
        </div>
      </div>
    </div>
  );
}

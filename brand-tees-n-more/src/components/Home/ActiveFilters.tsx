import { useCatalog } from "../../context/CatalogContext";

type ActiveFiltersProps = {
  onOpenFilters: () => void;
};

export function ActiveFilters({ onOpenFilters }: ActiveFiltersProps) {
  const {
    searchQuery,
    selectedBrands,
    selectedCategories,
    selectedSizes,
    inStockOnly,
    priceOnRequestOnly,
    sortBy,
    setSearchQuery,
    toggleBrand,
    toggleCategory,
    toggleSize,
    toggleInStock,
    togglePriceOnRequest,
    setSortBy,
    resetFilters,
  } = useCatalog();

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedBrands.length > 0 ||
    selectedCategories.length > 0 ||
    selectedSizes.length > 0 ||
    inStockOnly ||
    priceOnRequestOnly;

  const sortControl = (
    <select
      aria-label="Sort products"
      className="h-11 w-full appearance-none rounded-full bg-surface-container-lowest px-space-md pr-10 text-center font-label-md text-label-md text-on-surface outline-none"
      onChange={(event) =>
        setSortBy(
          event.target.value as "recommended" | "price-low" | "price-high",
        )
      }
      value={sortBy}
    >
      <option value="recommended">Recommended</option>
      <option value="price-low">Price: Low to High</option>
      <option value="price-high">Price: High to Low</option>
    </select>
  );

  return (
    <div className="flex flex-col gap-space-sm">
      <div className="grid grid-cols-2 gap-2 rounded-lg border border-outline-variant bg-surface-container-low p-2 shadow-sm lg:hidden">
        <button
          className="flex h-11 items-center justify-center gap-space-sm rounded-full bg-surface-container-lowest font-label-md text-label-md text-on-surface shadow-sm"
          onClick={onOpenFilters}
          type="button"
        >
          <i className="fa-solid fa-filter" aria-hidden="true"></i>
          <span>Filter</span>
        </button>
        <div className="relative">
          {sortControl}
          <span className="absolute right-space-md top-1/2 -translate-y-1/2 text-on-surface pointer-events-none">
            <i className="fa-solid fa-angle-down" aria-hidden="true"></i>
          </span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-space-md">
        <div className="flex flex-1 min-w-0 items-center justify-between p-space-sm px-space-md rounded-DEFAULT bg-surface-container-low shadow-sm">
          <div className="flex flex-wrap items-center gap-space-xs">
            <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase mr-space-xs">
              Active:
            </span>
            {searchQuery.trim() && (
              <button
                aria-label="Clear search"
                className="rounded-full bg-surface-container-lowest px-space-md py-1 font-label-md text-label-md text-on-surface shadow-sm"
                onClick={() => setSearchQuery("")}
                type="button"
              >
                Search: {searchQuery} ×
              </button>
            )}
            {selectedCategories.map((category) => (
              <button
                className="rounded-full bg-surface-container-lowest px-space-md py-1 font-label-md text-label-md text-on-surface shadow-sm"
                key={category}
                onClick={() => toggleCategory(category)}
                type="button"
              >
                {category} ×
              </button>
            ))}
            {selectedBrands.map((brand) => (
              <button
                className="rounded-full bg-surface-container-lowest px-space-md py-1 font-label-md text-label-md text-on-surface shadow-sm"
                key={brand}
                onClick={() => toggleBrand(brand)}
                type="button"
              >
                {brand} ×
              </button>
            ))}
            {selectedSizes.map((size) => (
              <button
                className="rounded-full bg-surface-container-lowest px-space-md py-1 font-label-md text-label-md text-on-surface shadow-sm"
                key={size}
                onClick={() => toggleSize(size)}
                type="button"
              >
                Size {size} ×
              </button>
            ))}
            {inStockOnly && (
              <button
                className="rounded-full bg-surface-container-lowest px-space-md py-1 font-label-md text-label-md text-on-surface shadow-sm"
                onClick={toggleInStock}
                type="button"
              >
                In stock ×
              </button>
            )}
            {priceOnRequestOnly && (
              <button
                className="rounded-full bg-surface-container-lowest px-space-md py-1 font-label-md text-label-md text-on-surface shadow-sm"
                onClick={togglePriceOnRequest}
                type="button"
              >
                Price on request ×
              </button>
            )}
            {!hasActiveFilters && (
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                None
              </span>
            )}
          </div>
          <button
            className="font-label-sm text-label-sm text-primary font-bold hover:underline shrink-0"
            disabled={!hasActiveFilters}
            onClick={resetFilters}
            type="button"
          >
            Reset filters
          </button>
        </div>
        <div className="relative shrink-0">
          <select
            aria-label="Sort products"
            className="appearance-none bg-surface-container-lowest text-on-surface font-label-md text-label-md pl-space-md pr-10 py-space-sm rounded-full shadow-sm outline-none cursor-pointer hover:bg-surface-container-low transition-colors"
            onChange={(event) =>
              setSortBy(
                event.target.value as "recommended" | "price-low" | "price-high",
              )
            }
            value={sortBy}
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
          <span className="absolute right-space-sm top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-lg">
            <i className="fa-solid fa-angle-down" aria-hidden="true"></i>
          </span>
        </div>
      </div>

      <div className="flex lg:hidden items-center gap-space-sm overflow-x-auto py-space-sm">
        {searchQuery.trim() && (
          <button
            className="inline-flex shrink-0 items-center gap-space-xs rounded-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface"
            onClick={() => setSearchQuery("")}
            type="button"
          >
            Search: {searchQuery} ×
          </button>
        )}
        {selectedCategories.map((category) => (
          <button
            className="shrink-0 rounded-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface"
            key={category}
            onClick={() => toggleCategory(category)}
            type="button"
          >
            {category} ×
          </button>
        ))}
        {selectedBrands.map((brand) => (
          <button
            className="shrink-0 rounded-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface"
            key={brand}
            onClick={() => toggleBrand(brand)}
            type="button"
          >
            {brand} ×
          </button>
        ))}
        {selectedSizes.map((size) => (
          <button
            className="shrink-0 rounded-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface"
            key={size}
            onClick={() => toggleSize(size)}
            type="button"
          >
            Size {size} ×
          </button>
        ))}
        {inStockOnly && (
          <button
            className="shrink-0 rounded-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface"
            onClick={toggleInStock}
            type="button"
          >
            In stock ×
          </button>
        )}
        {priceOnRequestOnly && (
          <button
            className="shrink-0 rounded-full bg-surface-container-low px-space-md py-space-sm font-body-md text-body-md text-on-surface"
            onClick={togglePriceOnRequest}
            type="button"
          >
            Price on request ×
          </button>
        )}
        {hasActiveFilters && (
          <button
            className="shrink-0 px-space-sm font-label-sm text-label-sm text-primary font-bold"
            onClick={resetFilters}
            type="button"
          >
            Reset all
          </button>
        )}
      </div>
    </div>
  );
}

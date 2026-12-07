import { useMemo } from "react";
import { products } from "../../data/products";
import { ActiveFilters } from "./ActiveFilters";
import { ProductCard } from "./ProductCard";
import { useCart } from "../../context/useCart";
import { useCatalog } from "../../context/CatalogContext";

type MainProductAreaProps = {
  onOpenFilters: () => void;
};

export function MainProductArea({ onOpenFilters }: MainProductAreaProps) {
  const { addItem } = useCart();
  const {
    searchQuery,
    selectedBrands,
    selectedCategories,
    selectedSizes,
    inStockOnly,
    priceOnRequestOnly,
    sortBy,
  } = useCatalog();

  const visibleProducts = useMemo(() => {
    const queryTerms = searchQuery
      .trim()
      .toLocaleLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    const filtered = products.filter((product) => {
      const searchableText = [
        product.name,
        product.brand ?? "",
        product.category,
        product.description,
        ...product.sizes,
        ...product.sizes.map((size) => `size ${size}`),
      ]
        .join(" ")
        .toLocaleLowerCase();
      return (
        queryTerms.every((term) => searchableText.includes(term)) &&
        (!selectedBrands.length ||
          (product.brand !== null && selectedBrands.includes(product.brand))) &&
        (!selectedCategories.length ||
          selectedCategories.includes(product.category)) &&
        (!selectedSizes.length ||
          selectedSizes.some((size) => product.sizes.includes(size))) &&
        (!inStockOnly || product.inStock) &&
        (!priceOnRequestOnly || product.price === null)
      );
    });

    if (sortBy === "recommended") return filtered;
    return filtered.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return sortBy === "price-low"
        ? a.price - b.price
        : b.price - a.price;
    });
  }, [
    inStockOnly,
    priceOnRequestOnly,
    searchQuery,
    selectedBrands,
    selectedCategories,
    selectedSizes,
    sortBy,
  ]);

  return (
    <div className="flex-1 min-w-0 flex flex-col gap-space-md lg:gap-space-lg">
      {/*Active Filters Chips Bar*/}
      <ActiveFilters onOpenFilters={onOpenFilters} />
      {visibleProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-gutter-desktop xl:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addItem}
            />
          ))}
        </div>
      ) : (
        <p
          className="rounded-lg bg-surface-container-low p-space-lg text-center text-on-surface-variant"
          role="status"
        >
          No products match your search and filters.
        </p>
      )}
      <div className="mt-space-lg p-space-md rounded-DEFAULT bg-surface-container-low flex items-center justify-between shadow-sm">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Showing{" "}
          <strong className="text-on-surface">{visibleProducts.length}</strong>{" "}
          of <strong className="text-on-surface">{products.length}</strong>{" "}
          products
        </p>
      </div>
    </div>
  );
}

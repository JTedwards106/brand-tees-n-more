/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";

export type CatalogSort = "recommended" | "price-low" | "price-high";

type CatalogContextValue = {
  searchQuery: string;
  selectedBrands: string[];
  selectedCategories: string[];
  selectedSizes: string[];
  inStockOnly: boolean;
  priceOnRequestOnly: boolean;
  sortBy: CatalogSort;
  setSearchQuery: (query: string) => void;
  toggleBrand: (brand: string) => void;
  toggleCategory: (category: string) => void;
  clearCategories: () => void;
  toggleSize: (size: string) => void;
  toggleInStock: () => void;
  togglePriceOnRequest: () => void;
  setSortBy: (sort: CatalogSort) => void;
  resetFilters: () => void;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

function toggleSelection(values: string[], value: string) {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceOnRequestOnly, setPriceOnRequestOnly] = useState(false);
  const [sortBy, setSortBy] = useState<CatalogSort>("recommended");

  const value: CatalogContextValue = {
    searchQuery,
    selectedBrands,
    selectedCategories,
    selectedSizes,
    inStockOnly,
    priceOnRequestOnly,
    sortBy,
    setSearchQuery,
    toggleBrand: (brand) =>
      setSelectedBrands((brands) => toggleSelection(brands, brand)),
    toggleCategory: (category) =>
      setSelectedCategories((categories) =>
        toggleSelection(categories, category),
      ),
    clearCategories: () => setSelectedCategories([]),
    toggleSize: (size) =>
      setSelectedSizes((sizes) => toggleSelection(sizes, size)),
    toggleInStock: () => setInStockOnly((selected) => !selected),
    togglePriceOnRequest: () =>
      setPriceOnRequestOnly((selected) => !selected),
    setSortBy,
    resetFilters: () => {
      setSearchQuery("");
      setSelectedBrands([]);
      setSelectedCategories([]);
      setSelectedSizes([]);
      setInStockOnly(false);
      setPriceOnRequestOnly(false);
      setSortBy("recommended");
    },
  };

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error("useCatalog must be used within a CatalogProvider");
  }
  return context;
}

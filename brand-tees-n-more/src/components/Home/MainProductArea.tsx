import { Link } from "react-router";
import { products } from "../../data/products";
import { ActiveFilters } from "./ActiveFilters";
import { ProductCard } from "./ProductCard";
import { useCart } from "../../context/useCart";

type MainProductAreaProps = {
  onOpenFilters: () => void;
};

export function MainProductArea({ onOpenFilters }: MainProductAreaProps) {
  const { addItem } = useCart();

  return (
    <div className="flex-1 min-w-0 flex flex-col gap-space-md lg:gap-space-lg">
      {/*Active Filters Chips Bar*/}
      <ActiveFilters onOpenFilters={onOpenFilters} />
      {/*3-Column Desktop Product Catalog Grid*/}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-desktop">
        {products.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`}>
            <ProductCard product={p} onAdd={addItem} />
          </Link>
        ))}
      </div>
      {/* Catalog Pagination / Indicator */}
      <div className="mt-space-lg p-space-md rounded-DEFAULT bg-surface-container-low flex items-center justify-between shadow-sm">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Showing <strong className="text-on-surface">9</strong> of
          <strong className="text-on-surface">18</strong> curated tees
        </p>
        <div className="flex items-center gap-space-xs">
          <button className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center font-label-md text-label-md hover:bg-surface-variant transition-colors">
            1
          </button>
          <button className="w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface-variant flex items-center justify-center font-label-md text-label-md hover:bg-surface-variant transition-colors">
            2
          </button>
          <button className="w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface-variant flex items-center justify-center font-label-md text-label-md hover:bg-surface-variant transition-colors">
            <span className="text-sm">
              <i className="fa-solid fa-angle-right"></i>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

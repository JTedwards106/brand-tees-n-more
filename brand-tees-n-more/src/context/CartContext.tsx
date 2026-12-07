/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { products } from "../data/products";
import type { Product, Size } from "../data/products";

const STORAGE_KEY = "bt-cart";

export type CartItem = {
  productId: string;
  size: Size;
  quantity: number;
};

type Action =
  | { type: "add"; productId: string; size: Size; quantity: number }
  | { type: "remove"; productId: string; size: Size }
  | { type: "setQty"; productId: string; size: Size; quantity: number }
  | { type: "clear" };

const isLine = (i: CartItem, id: string, size: Size) =>
  i.productId === id && i.size === size;

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "add": {
      const exists = state.some((i) =>
        isLine(i, action.productId, action.size),
      );
      return exists
        ? state.map((i) =>
            isLine(i, action.productId, action.size)
              ? { ...i, quantity: i.quantity + action.quantity }
              : i,
          )
        : [
            ...state,
            {
              productId: action.productId,
              size: action.size,
              quantity: action.quantity,
            },
          ];
    }
    case "remove":
      return state.filter((i) => !isLine(i, action.productId, action.size));
    case "setQty":
      return action.quantity <= 0
        ? state.filter((i) => !isLine(i, action.productId, action.size))
        : state.map((i) =>
            isLine(i, action.productId, action.size)
              ? { ...i, quantity: action.quantity }
              : i,
          );
    case "clear":
      return [];
  }
}

// Load the saved cart, dropping anything that no longer exists or is sold out
function loadCart(): CartItem[] {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    ) as CartItem[];
    return saved.filter((i) => {
      const p = products.find((x) => x.id === i.productId);
      return p && p.inStock && p.sizes.includes(i.size) && i.quantity > 0;
    });
  } catch {
    return [];
  }
}

type CartLine = CartItem & { product: Product };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  hasUnpricedItems: boolean;
  addItem: (product: Product, size: Size, quantity?: number) => void;
  removeItem: (productId: string, size: Size) => void;
  setQuantity: (productId: string, size: Size, quantity: number) => void;
  clear: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, [], loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: the cart still works, it just won't persist */
    }
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const lines = items.flatMap((i) => {
      const product = products.find((p) => p.id === i.productId);
      return product ? [{ ...i, product }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      total: lines.reduce(
        (sum, line) =>
          sum +
          (line.product.price === null
            ? 0
            : line.product.price * line.quantity),
        0,
      ),
      hasUnpricedItems: lines.some((line) => line.product.price === null),
      addItem: (product, size, quantity = 1) =>
        dispatch({ type: "add", productId: product.id, size, quantity }),
      removeItem: (productId, size) =>
        dispatch({ type: "remove", productId, size }),
      setQuantity: (productId, size, quantity) =>
        dispatch({ type: "setQty", productId, size, quantity }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

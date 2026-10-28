import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

export function CartPage() {
  const { count } = useCart();
  return (
    <main className="px-margin py-space-lg">
      <h1 className="font-headline-md text-headline-md">Your request bag</h1>
      <p className="mt-space-sm text-on-surface-variant">{count} item(s)</p>
      <Link to="/" className="underline text-primary">
        Keep shopping
      </Link>
    </main>
  );
}

import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="px-margin py-space-lg">
      <h1 className="font-headline-md text-headline-md">Page not found</h1>
      <Link to="/" className="underline text-primary">
        Back to Home Page
      </Link>
    </main>
  );
}

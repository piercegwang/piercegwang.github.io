import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h1 className="font-display text-5xl font-semibold">Page not found</h1>
      <p className="mt-6">
        <Link to="/" className="underline underline-offset-4 hover:text-red">
          Back to the home page
        </Link>
      </p>
    </section>
  );
}

import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-ink/15">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between px-6 py-5">
          <Link
            to="/"
            className="font-display text-2xl font-semibold tracking-tight hover:text-red"
          >
            Pierce Wang
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink/15">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-ink/70">
          Pierce Wang, violin. New York.
        </div>
      </footer>
    </div>
  );
}

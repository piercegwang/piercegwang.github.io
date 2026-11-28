import { NavLink, Link, Outlet } from "react-router-dom";
import NewsletterForm from "./NewsletterForm";

const nav = [
  { to: "/events", label: "Events" },
  { to: "/media", label: "Media" },
  { to: "/repertoire", label: "Repertoire" },
  { to: "/biography", label: "Biography" },
  { to: "/teaching", label: "Teaching" },
  { to: "/resume", label: "Resume" },
];

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:font-semibold focus:text-ink focus:shadow-lg"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-20 border-b border-ink/15 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-6 py-4">
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight hover:text-red">
            Pierce Wang
          </Link>
          <nav aria-label="Main" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `underline-offset-8 hover:text-red hover:underline ${isActive ? "text-red underline" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>

      <footer className="border-t border-ink/15 bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-12 md:grid-cols-2">
          <NewsletterForm className="text-paper" />
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-paper/70">
          <p>Pierce Wang, violin. New York.</p>
          <nav aria-label="Tools" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/tools/paganini" className="underline underline-offset-4 hover:text-paper">
              Paganini technique map
            </Link>
            <a href="mailto:pierce.wang.violin@gmail.com" className="underline underline-offset-4 hover:text-paper">
              pierce.wang.violin@gmail.com
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

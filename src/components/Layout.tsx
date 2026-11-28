import { NavLink, Link, Outlet } from "react-router-dom";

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

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink/15 bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-paper/70">
          <p>Pierce Wang, violin. New York.</p>
          <p>
            <a href="mailto:pgw@juilliard.edu" className="underline underline-offset-4 hover:text-paper">
              pgw@juilliard.edu
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

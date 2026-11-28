import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { repertoire, type RepertoireItem } from "../data";

const statusLabel: Record<string, { symbol: string; text: string }> = {
  performed: { symbol: "✓", text: "Performed" },
  learned: { symbol: "☐", text: "Learned" },
  wip: { symbol: "–", text: "In progress" },
  none: { symbol: "", text: "Not started" },
};

/** Searchable, filterable repertoire. Replaces the old Org-exported tables. */
export default function Repertoire() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => [...new Set(repertoire.map((r) => r.category))], []);
  const counts = useMemo(
    () => ({
      performed: repertoire.filter((r) => r.status === "performed").length,
      learned: repertoire.filter((r) => r.status === "learned").length,
      wip: repertoire.filter((r) => r.status === "wip").length,
    }),
    [],
  );

  const q = query.trim().toLowerCase();
  const rows = repertoire.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      (category === "all" || r.category === category) &&
      (q === "" || `${r.title} ${r.composer ?? ""} ${r.arrangement ?? ""}`.toLowerCase().includes(q)),
  );

  return (
    <>
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-10 md:pt-28">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal">Repertoire</p>
          <h1 className="mt-4 font-display text-[clamp(4rem,11vw,9rem)] leading-[0.9] font-semibold tracking-tight">
            Works
          </h1>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-ink/75">
            <span>
              <span className="font-semibold text-teal">✓</span> {counts.performed} performed
            </span>
            <span>
              <span className="font-semibold text-teal">☐</span> {counts.learned} learned
            </span>
            <span>
              <span className="font-semibold text-teal">–</span> {counts.wip} in progress
            </span>
          </p>
          <p className="mt-6">
            <Link to="/tools/paganini" className="font-semibold underline underline-offset-8 hover:text-red">
              Technique map for the 24 Caprices
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pb-24">
          <div className="sticky top-[4.5rem] z-10 -mx-2 mb-6 grid gap-3 bg-paper/95 px-2 py-4 backdrop-blur sm:grid-cols-[1fr_auto_auto]">
            <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-widest text-ink/70">
              Search
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Title, composer or arrangement"
                className="rounded border border-ink/30 bg-paper px-3 py-2 text-base normal-case tracking-normal text-ink placeholder:text-ink/50"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-widest text-ink/70">
              Status
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded border border-ink/30 bg-paper px-3 py-2 text-base normal-case tracking-normal text-ink"
              >
                <option value="all">All</option>
                <option value="performed">Performed</option>
                <option value="learned">Learned</option>
                <option value="wip">In progress</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-widest text-ink/70">
              Category
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded border border-ink/30 bg-paper px-3 py-2 text-base normal-case tracking-normal text-ink"
              >
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="mb-3 text-sm text-ink/70" aria-live="polite">
            {rows.length} of {repertoire.length} works
          </p>

          <div className="overflow-x-auto border-t-2 border-ink md:overflow-visible">
            <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
              <caption className="sr-only">Repertoire with status, composer, date and arrangement</caption>
              <thead className="sticky top-[10.5rem] z-[5] bg-paper">
                <tr className="border-b border-ink/30 text-xs uppercase tracking-widest text-ink/70">
                  <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Title</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Composer</th>
                  <th scope="col" className="py-3 pr-4 text-right font-semibold">Composed</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Arrangement</th>
                  <th scope="col" className="py-3 font-semibold">Category</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <Row key={`${r.title}-${i}`} item={r} />
                ))}
              </tbody>
            </table>
            {rows.length === 0 && <p className="py-12 text-center text-ink/70">No works match these filters.</p>}
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ item }: { item: RepertoireItem }) {
  const s = statusLabel[item.status] ?? statusLabel.none;
  return (
    <tr className="border-b border-ink/15 align-top hover:bg-teal/5">
      <td className="py-3 pr-4 whitespace-nowrap">
        <span className="font-semibold text-teal" aria-hidden="true">
          {s.symbol}
        </span>
        <span className="sr-only">{s.text}</span>
      </td>
      <td className="py-3 pr-4 font-medium">{item.title}</td>
      <td className="py-3 pr-4 text-ink/80">{item.composer}</td>
      <td className="py-3 pr-4 text-right tabular-nums text-ink/80">{item.composed}</td>
      <td className="py-3 pr-4 text-ink/80">{item.arrangement}</td>
      <td className="py-3 text-ink/70">{item.category}</td>
    </tr>
  );
}

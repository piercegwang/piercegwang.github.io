import { useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject, type UIEvent } from "react";
import { paganini } from "../data";
import type { PaganiniData } from "../data/types";
import { scoreColor, scoreText, sumStyle } from "../lib/paganini";
import { usePersistedSelection } from "../lib/selection";

type Caprice = PaganiniData["caprices"][number];

// Column widths in rem. The three caprice columns are fixed, and every technique gets the same
// width, so the main table and the coverage table line up without measuring the DOM. Sized so all
// 18 techniques fit on a laptop screen; narrower screens scroll sideways.
const META_WIDTHS = [5.5, 6.25, 4];
const TECHNIQUE_WIDTH = 3.75;

/** Technique heatmap of Paganini's 24 Caprices, with a selectable practice set. */
export default function Paganini() {
  const { metaColumns, techniques, caprices, totalTime } = paganini;
  const [selected, setSelected] = usePersistedSelection();
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const mainScroll = useRef<HTMLDivElement>(null);
  const coverageScroll = useRef<HTMLDivElement>(null);

  const chosen = useMemo(() => caprices.filter((c) => selected.has(c.id)), [caprices, selected]);
  const n = chosen.length;
  const allSelected = n === caprices.length;
  const sums = techniques.map((_, col) => chosen.reduce((acc, c) => acc + c.scores[col], 0));

  const widths = [...META_WIDTHS, ...techniques.map(() => TECHNIQUE_WIDTH)];
  const tableWidth = widths.reduce((a, b) => a + b, 0);
  const tableStyle: CSSProperties = { width: `${tableWidth}rem` };

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // Hovering a technique column highlights it in both tables.
  const hover = {
    onMouseOver: (e: MouseEvent<HTMLTableElement>) => {
      const cell = (e.target as HTMLElement).closest<HTMLElement>("[data-col]");
      const col = cell ? Number(cell.dataset.col) : null;
      setHoverCol((prev) => (prev === col ? prev : col));
    },
    onMouseLeave: () => setHoverCol(null),
  };

  const colClass = (col: number) => (hoverCol === col ? "is-hover-col" : undefined);

  return (
    <>
      <section className="bg-paper">
        <div className="mx-auto max-w-[100rem] px-6 pt-16 pb-10 md:pt-24">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal">Tool · Technique map</p>
          <h1 className="mt-4 font-display text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.9] font-semibold tracking-tight">
            Paganini
            <br />
            Caprices
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/75">
            Technique use across the 24 Caprices for solo violin, Op. 1, scored from 0 (none) to 10 (extensive).
            Select caprices to see how a practice set covers each technique.
          </p>
          <div className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-ink/70">
            <span>0 None</span>
            <span
              aria-hidden="true"
              className="h-2.5 w-48 max-w-[40vw] rounded-full shadow-[0_0_0_1px_rgb(14_14_16/0.15)]"
              style={{ background: "linear-gradient(90deg, hsl(0,75%,52%), hsl(60,75%,52%), hsl(120,75%,52%))" }}
            />
            <span>10 Extensive</span>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-16">
        <div className="mx-auto max-w-[100rem] px-6">
          <div
            ref={mainScroll}
            onScroll={syncScroll(mainScroll, coverageScroll)}
            className="heatmap-scroll border-t-2 border-ink"
          >
            <table className="heatmap" style={tableStyle} {...hover}>
              <caption className="sr-only">
                Technique scores, 0 to 10, for each of the 24 Caprices. Select a caprice to add it to the practice set.
              </caption>
              <ColGroup widths={widths} />
              <thead>
                <HeaderRow metaColumns={metaColumns} techniques={techniques} colClass={colClass} />
              </thead>
              <tbody>
                {caprices.map((c) => {
                  const isSelected = selected.has(c.id);
                  return (
                    <tr
                      key={c.id}
                      className={`caprice${isSelected ? " is-selected" : ""}`}
                      onClick={() => toggle(c.id)}
                    >
                      <th scope="row" className="meta">
                        <button type="button" aria-pressed={isSelected}>
                          {c.id}
                        </button>
                      </th>
                      <td className="meta">{c.key}</td>
                      <td className="meta">{c.time}</td>
                      <ScoreCells scores={c.scores} colClass={colClass} />
                    </tr>
                  );
                })}
              </tbody>
              <tbody className="totals">
                <tr>
                  <th scope="row" className="meta">
                    Total time:
                  </th>
                  <td className="meta" />
                  <td className="meta">{totalTime}</td>
                  {techniques.map((_, i) => (
                    <td key={i} data-col={i} className={colClass(i)} />
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <section aria-labelledby="coverage-title" className="mt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-ink/20 pb-3">
              <div>
                <h2 id="coverage-title" className="font-display text-3xl font-semibold tracking-tight">
                  Selected coverage
                </h2>
                <p className="mt-2 text-sm text-ink/70" aria-live="polite">
                  {n === 0 ? "No caprices selected" : n === 1 ? "1 caprice selected" : `${n} caprices selected`}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(new Set(caprices.map((c) => c.id)))}
                  className="border border-ink/30 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-teal hover:bg-teal hover:text-paper"
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(new Set())}
                  className="border border-ink/30 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-teal hover:bg-teal hover:text-paper"
                >
                  Clear
                </button>
              </div>
            </div>
            <p className="mt-3 mb-4 text-sm text-ink/70">
              Click a caprice above to add it. Click a row here to take it out.
            </p>

            <div ref={coverageScroll} onScroll={syncScroll(coverageScroll, mainScroll)} className="heatmap-scroll">
              <table className="heatmap" style={tableStyle} {...hover}>
                <caption className="sr-only">Technique totals for the selected caprices.</caption>
                <ColGroup widths={widths} />
                <thead>
                  <HeaderRow metaColumns={metaColumns} techniques={techniques} colClass={colClass} />
                </thead>
                <tbody>
                  {n === 0 && (
                    <tr className="empty-row">
                      <td colSpan={widths.length}>Select caprices above to build a coverage set.</td>
                    </tr>
                  )}
                  {chosen.map((c) => (
                    <CoverageRow key={c.id} caprice={c} onRemove={() => toggle(c.id)} colClass={colClass} />
                  ))}
                </tbody>
                <tbody className="summary">
                  <tr>
                    <th scope="row" colSpan={META_WIDTHS.length} className="meta">
                      Sum
                    </th>
                    {sums.map((sum, i) => (
                      <td
                        key={i}
                        data-col={i}
                        className={colClass(i)}
                        style={n === 0 ? undefined : sumStyle(sum, allSelected)}
                      >
                        {n === 0 ? "—" : sum}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <p className="mt-16 text-sm text-ink/60">
            © Pierce Wang ·{" "}
            <a href="https://piercewang.com" className="underline underline-offset-4 hover:text-red">
              piercewang.com
            </a>
          </p>
        </div>
      </section>

      {/* Attribution stamp, as on the original page. Decorative, and it ignores clicks. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-3 bottom-3 z-30 flex size-20 items-center justify-center rounded-full border-2 border-teal/75 bg-paper/80 text-center font-display text-xs leading-tight font-semibold text-teal shadow-md md:right-5 md:bottom-5 md:size-24"
        style={{ transform: "rotate(-8deg)" }}
      >
        <span className="flex size-[88%] items-center justify-center rounded-full border border-dashed border-teal/75 p-1">
          © Pierce Wang
        </span>
      </div>
    </>
  );
}

function syncScroll(from: RefObject<HTMLDivElement | null>, to: RefObject<HTMLDivElement | null>) {
  return (_: UIEvent<HTMLDivElement>) => {
    const source = from.current;
    const target = to.current;
    if (source && target && target.scrollLeft !== source.scrollLeft) {
      target.scrollLeft = source.scrollLeft;
    }
  };
}

function ColGroup({ widths }: { widths: number[] }) {
  return (
    <colgroup>
      {widths.map((w, i) => (
        <col key={i} style={{ width: `${w}rem` }} />
      ))}
    </colgroup>
  );
}

function HeaderRow({
  metaColumns,
  techniques,
  colClass,
}: {
  metaColumns: PaganiniData["metaColumns"];
  techniques: PaganiniData["techniques"];
  colClass: (col: number) => string | undefined;
}) {
  return (
    <tr>
      {metaColumns.map((col) => (
        <th key={col.id} scope="col" className="meta">
          {col.label}
        </th>
      ))}
      {techniques.map((t, i) => (
        <th key={t.id} scope="col" data-col={i} className={colClass(i)}>
          {t.label}
          {t.sublabel && <span className="sub">{t.sublabel}</span>}
        </th>
      ))}
    </tr>
  );
}

function ScoreCells({
  scores,
  colClass,
}: {
  scores: number[];
  colClass: (col: number) => string | undefined;
}): ReactNode {
  return (
    <>
      {scores.map((v, i) => (
        <td
          key={i}
          data-col={i}
          className={`score ${colClass(i) ?? ""}`.trim()}
          style={{ background: scoreColor(v), color: scoreText(v) }}
        >
          {v}
        </td>
      ))}
    </>
  );
}

function CoverageRow({
  caprice,
  onRemove,
  colClass,
}: {
  caprice: Caprice;
  onRemove: () => void;
  colClass: (col: number) => string | undefined;
}) {
  return (
    <tr className="caprice is-selected" onClick={onRemove} title="Click to remove">
      <th scope="row" className="meta">
        <button type="button" aria-label={`Remove ${caprice.id} from the set`}>
          {caprice.id}
        </button>
      </th>
      <td className="meta">{caprice.key}</td>
      <td className="meta">{caprice.time}</td>
      <ScoreCells scores={caprice.scores} colClass={colClass} />
    </tr>
  );
}

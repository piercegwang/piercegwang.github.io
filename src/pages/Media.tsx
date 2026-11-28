import { useMemo, useState } from "react";
import { events, recordings, type Recording } from "../data";
import { embedUrl, thumbnailUrl } from "../lib/youtube";
import { yearOf } from "../lib/format";

/** Recordings on ink, so the video thumbnails carry the page. Videos load only on click. */
export default function Media() {
  const [tag, setTag] = useState("all");
  const [year, setYear] = useState("all");

  const tags = useMemo(() => [...new Set(recordings.flatMap((r) => r.tags))].sort(), []);
  const years = useMemo(
    () => [...new Set(recordings.map((r) => r.recorded?.slice(0, 4)).filter(Boolean))].sort().reverse() as string[],
    [],
  );

  const list = recordings
    .filter((r) => tag === "all" || r.tags.includes(tag))
    .filter((r) => year === "all" || r.recorded?.startsWith(year))
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) || (b.recorded ?? "").localeCompare(a.recorded ?? ""),
    );

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber">Selected recordings</p>
          <h1 className="mt-4 font-display text-[clamp(4rem,11vw,9rem)] leading-[0.9] font-semibold tracking-tight">
            Media
          </h1>

          <div className="mt-12 flex flex-col gap-4">
            <FilterRow label="Genre" options={["all", ...tags]} value={tag} onChange={setTag} />
            {years.length > 0 && (
              <FilterRow label="Year" options={["all", ...years]} value={year} onChange={setYear} />
            )}
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-16 px-6 pb-24 md:grid-cols-2">
          {list.length === 0 && <p className="text-paper/70 md:col-span-2">No recordings match these filters.</p>}
          {list.map((r) => (
            <RecordingCard key={r.id} recording={r} />
          ))}
        </div>
      </section>
    </>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 w-12 text-xs font-semibold uppercase tracking-widest text-paper/60">{label}</span>
      <div role="group" aria-label={`Filter by ${label.toLowerCase()}`} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`rounded-full border px-3 py-1 text-sm capitalize transition ${
              value === o ? "border-amber bg-amber text-ink" : "border-paper/30 hover:border-amber"
            }`}
          >
            {o === "all" ? "All" : o}
          </button>
        ))}
      </div>
    </div>
  );
}

function RecordingCard({ recording: r }: { recording: Recording }) {
  const [playing, setPlaying] = useState(false);
  const event = r.eventId ? events.find((e) => e.id === r.eventId) : undefined;

  return (
    <article id={r.id} className={`scroll-mt-28 ${r.featured ? "md:col-span-2" : ""}`}>
      <div className="relative aspect-video overflow-hidden bg-black">
        {r.youtubeId && playing ? (
          <iframe
            title={r.title}
            src={embedUrl(r.youtubeId)}
            className="h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : r.youtubeId ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${r.title}`}
            className="group relative block h-full w-full"
          >
            <img
              src={thumbnailUrl(r.youtubeId)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-amber text-ink shadow-2xl transition group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" aria-hidden="true">
                  <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
                </svg>
              </span>
            </span>
          </button>
        ) : null}
      </div>

      <div className="mt-5">
        {r.composer && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-paper/60">{r.composer}</p>}
        <h2 className={`mt-2 font-display leading-tight ${r.featured ? "text-4xl" : "text-3xl"}`}>
          {r.work ?? r.title}
        </h2>
        {r.performers && <p className="mt-3 text-paper/75">{r.performers}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {r.recorded && <span className="text-paper/60">{yearOf(r.recorded)}</span>}
          {event && (
            <a href={`/events#${event.id}`} className="font-semibold underline underline-offset-4 hover:text-amber">
              {event.title}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

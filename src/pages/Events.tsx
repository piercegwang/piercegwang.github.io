import { useEffect, useMemo, useState } from "react";
import NewsletterForm from "../components/NewsletterForm";
import Prose from "../components/Prose";
import { events, recordings, type Event } from "../data";
import { formatEventDate, yearOf } from "../lib/format";

/**
 * Upcoming and past are decided in the browser, so the prerendered HTML can't go stale.
 * Until the page mounts (`now` is null), every event is shown in the past list.
 */
export default function Events() {
  const [now, setNow] = useState<number | null>(null);
  const [year, setYear] = useState<string>("all");

  useEffect(() => setNow(Date.now()), []);

  const years = useMemo(() => [...new Set(events.map((e) => yearOf(e.start)))], []);
  const visible = events.filter((e) => year === "all" || yearOf(e.start) === year);
  const upcoming = now === null ? [] : visible.filter((e) => Date.parse(e.start) >= now).reverse();
  const past = now === null ? visible : visible.filter((e) => Date.parse(e.start) < now);

  return (
    <>
      <section className="bg-teal text-paper">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-seafoam">Concerts</p>
          <h1 className="mt-4 font-display text-[clamp(4rem,11vw,9rem)] leading-[0.9] font-semibold tracking-tight">
            Events
          </h1>
          <div role="group" aria-label="Filter by year" className="mt-10 flex flex-wrap gap-2">
            {["all", ...years].map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                aria-pressed={year === y}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                  year === y ? "border-paper bg-paper text-teal" : "border-paper/50 hover:border-paper"
                }`}
              >
                {y === "all" ? "All years" : y}
              </button>
            ))}
          </div>
          <NewsletterForm className="mt-12 max-w-xl text-paper" />
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-16">
          {upcoming.length > 0 && (
            <EventList title="Upcoming" events={upcoming} />
          )}
          {upcoming.length === 0 && now !== null && (
            <p className="mb-12 font-display text-3xl text-teal">Nothing scheduled right now. Come back soon.</p>
          )}
          {past.length === 0 ? (
            <p className="text-ink/70">No events for this year.</p>
          ) : (
            <EventList title="Past" events={past} />
          )}
        </div>
      </section>
    </>
  );
}

function EventList({ title, events }: { title: string; events: Event[] }) {
  // Group by year so long archives stay scannable.
  const groups = events.reduce<Map<string, Event[]>>((map, e) => {
    const y = yearOf(e.start);
    map.set(y, [...(map.get(y) ?? []), e]);
    return map;
  }, new Map());

  return (
    <div className="mb-16">
      <h2 className="font-display text-4xl text-teal md:text-5xl">{title}</h2>
      {[...groups.entries()].map(([year, list]) => (
        <div key={year} className="mt-10">
          <h3 className="font-display text-7xl leading-none text-teal/80 md:text-8xl">{year}</h3>
          <ul className="mt-6">
            {list.map((event) => (
              <EventEntry key={event.id} event={event} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function EventEntry({ event }: { event: Event }) {
  const d = formatEventDate(event.start, event.timezone);
  const watch = recordings.filter((r) => r.eventId === event.id);
  return (
    <li id={event.id} className="scroll-mt-28 grid gap-4 border-t border-teal/30 py-10 md:grid-cols-[11rem_1fr]">
      <div>
        <p className="font-display text-5xl text-teal">{d.day}</p>
        <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-teal">{d.month}</p>
        <p className="text-sm font-semibold uppercase tracking-widest text-teal">{d.weekday}</p>
        <p className="text-sm text-ink/70">{d.time}</p>
      </div>
      <div>
        <h3 className="font-display text-3xl leading-tight">{event.title}</h3>
        {(event.venue || event.organization) && (
          <p className="mt-2 text-ink/70">{[event.venue, event.organization].filter(Boolean).join(", ")}</p>
        )}
        <Prose html={event.body} className="mt-4 text-ink/85" />
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          {event.link && (
            <a href={event.link} className="underline underline-offset-4 hover:text-red">
              Event page
            </a>
          )}
          {watch.map((r) => (
            <a key={r.id} href={`/media#${r.id}`} className="underline underline-offset-4 hover:text-red">
              Watch the recording
            </a>
          ))}
        </div>
      </div>
    </li>
  );
}

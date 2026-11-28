import { Link } from "react-router-dom";
import Photo from "../components/Photo";
import { biography, events, recordings } from "../data";
import { formatEventDate } from "../lib/format";
import { thumbnailUrl } from "../lib/youtube";

/** How much of the biography to show on the home page, in words. Cut at a sentence boundary. */
const HOME_BIO_WORDS = 70;

export default function Home() {
  const featured = recordings.find((r) => r.featured) ?? recordings[0];
  const lead = biography.sections[0]?.body ? excerpt(biography.sections[0].body, HOME_BIO_WORDS) : null;
  const recent = events.slice(0, 3);

  return (
    <>
      {/* Poster hero: oversized name on ink, with the B&W profile on a red offset block. */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-bright">Violinist</p>
            <h1 className="mt-4 font-display text-[clamp(4.5rem,13vw,12rem)] leading-[0.85] font-semibold tracking-tight">
              Pierce
              <br />
              Wang
            </h1>
            <p className="mt-8 max-w-md text-lg text-paper/80">
              Violinist based in New York, performing, recording and teaching.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-lg font-medium">
              <Link to="/events" className="underline underline-offset-8 hover:text-red-bright">
                Events
              </Link>
              <Link to="/media" className="underline underline-offset-8 hover:text-red-bright">
                Recordings
              </Link>
              <Link to="/biography" className="underline underline-offset-8 hover:text-red-bright">
                Biography
              </Link>
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full bg-red" />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Photo
                name="DSC09879_bw_landscape"
                alt="Pierce Wang in profile, playing the violin, in black and white"
                sizes="(min-width: 768px) 40vw, 100vw"
                position="45% 50%"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lead paragraph from the biography, set large on paper. */}
      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-6 py-20">
          {lead && <p className="font-display text-2xl leading-snug md:text-3xl">{lead}</p>}
          <Link to="/biography" className="mt-8 inline-block font-semibold underline underline-offset-8 hover:text-red">
            Read the biography
          </Link>
        </div>
      </section>

      {/* Featured recording on teal. */}
      {featured && featured.youtubeId && (
        <section className="bg-teal text-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-seafoam">Featured recording</p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{featured.work ?? featured.title}</h2>
              {featured.performers && <p className="mt-4 text-paper/80">{featured.performers}</p>}
              <Link
                to={`/media#${featured.id}`}
                className="mt-8 inline-block font-semibold underline underline-offset-8 hover:text-seafoam"
              >
                Watch on the recordings page
              </Link>
            </div>
            <Link
              to={`/media#${featured.id}`}
              aria-label={`Watch ${featured.work ?? featured.title}`}
              className="group relative block aspect-video overflow-hidden bg-ink"
            >
              <img
                src={thumbnailUrl(featured.youtubeId)}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
          </div>
        </section>
      )}

      {/* Recent events. */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-baseline justify-between gap-6">
            <h2 className="font-display text-4xl md:text-5xl">Recent events</h2>
            <Link to="/events" className="font-semibold underline underline-offset-8 hover:text-red">
              All events
            </Link>
          </div>
          <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {recent.map((event) => {
              const d = formatEventDate(event.start, event.timezone);
              return (
                <li key={event.id}>
                  <a
                    href={`/events#${event.id}`}
                    className="grid gap-2 py-6 hover:text-red md:grid-cols-[10rem_1fr]"
                  >
                    <span className="text-sm uppercase tracking-widest">{d.monthYear}</span>
                    <span className="font-display text-2xl">{event.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

/**
 * Plain-text excerpt of exported Org HTML, cut at the last sentence that fits in `maxWords`.
 * Always keeps at least one sentence, so a long opening sentence is not dropped.
 */
function excerpt(html: string, maxWords: number): string {
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  const chosen: string[] = [];
  let words = 0;
  for (const sentence of sentences) {
    const count = sentence.split(/\s+/).filter(Boolean).length;
    if (chosen.length > 0 && words + count > maxWords) break;
    chosen.push(sentence);
    words += count;
  }
  return chosen.join(" ");
}

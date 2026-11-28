// Shapes of the JSON produced by scripts/export-org.el from content/*.org.
// Do not edit the JSON by hand; edit the Org files and re-run `emacs --batch -l scripts/export-org.el`.
// The typed imports in ./index.ts make the compiler check that the JSON still matches these shapes.

export interface Event {
  id: string;
  title: string;
  /** ISO 8601 with offset, e.g. 2026-04-13T19:30:00-04:00 */
  start: string;
  timezone: string;
  venue?: string;
  organization?: string;
  link?: string;
  /** HTML fragment from the Org body */
  body: string | null;
  /** ids of recordings in media.json */
  media?: string[];
}

export interface Recording {
  id: string;
  title: string;
  /** "video" or "audio". Typed as string because JSON imports widen literals; the exporter enforces the values. */
  type: string;
  url: string;
  youtubeId?: string;
  composer?: string;
  work?: string;
  performers?: string;
  /** YYYY-MM-DD */
  recorded?: string;
  eventId?: string;
  featured: boolean;
  needsReview: boolean;
  tags: string[];
  body: string | null;
}

export interface RepertoireItem {
  title: string;
  /** "performed" | "learned" | "wip" | "none". The exporter enforces the values. */
  status: string;
  category: string;
  composer?: string;
  composed?: string;
  arrangement?: string;
}

export interface ProseSection {
  id: string;
  title: string;
  body: string | null;
}

/** Written by scripts/build-images.mjs. Widths are the generated sizes in public/photos. */
export interface PhotoInfo {
  widths: number[];
  width: number;
  height: number;
}

export interface ProsePage {
  sections: ProseSection[];
}

/** Written by hand from violin/paganini/caprices.json (copied, not moved). Scores run 0-10 per technique column. */
export interface PaganiniData {
  metaColumns: { id: string; label: string }[];
  techniques: { id: string; label: string; sublabel?: string }[];
  caprices: { id: string; key: string; time: string; scores: number[] }[];
  totalTime: string;
}

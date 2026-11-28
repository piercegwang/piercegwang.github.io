import eventsJson from "./events.json";
import mediaJson from "./media.json";
import repertoireJson from "./repertoire.json";
import bioJson from "./bio.json";
import studioJson from "./studio.json";
import type { Event, ProsePage, Recording, RepertoireItem } from "./types";

// Each assignment is checked against the type, so a JSON shape change breaks `npm run typecheck`.
export const events: Event[] = eventsJson;
export const recordings: Recording[] = mediaJson;
export const repertoire: RepertoireItem[] = repertoireJson;
export const biography: ProsePage = bioJson;
export const studio: ProsePage = studioJson;

export type { Event, ProsePage, Recording, RepertoireItem } from "./types";

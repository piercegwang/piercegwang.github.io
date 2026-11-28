import eventsJson from "./events.json";
import mediaJson from "./media.json";
import repertoireJson from "./repertoire.json";
import bioJson from "./bio.json";
import studioJson from "./studio.json";
import paganiniJson from "./paganini.json";
import photosJson from "./photos.json";
import type { Event, PaganiniData, PhotoInfo, ProsePage, Recording, RepertoireItem } from "./types";

// Each assignment is checked against the type, so a JSON shape change breaks `npm run typecheck`.
export const events: Event[] = eventsJson;
export const recordings: Recording[] = mediaJson;
export const repertoire: RepertoireItem[] = repertoireJson;
export const biography: ProsePage = bioJson;
export const studio: ProsePage = studioJson;
export const photos: Record<string, PhotoInfo> = photosJson;
export const paganini: PaganiniData = paganiniJson;

export type { Event, PaganiniData, PhotoInfo, ProsePage, Recording, RepertoireItem } from "./types";

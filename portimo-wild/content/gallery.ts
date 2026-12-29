import { photos, type PhotoId } from "./photos";
import type { SeasonKey } from "./types";

const WINTER = /^(hero|interlude|cta|season)-winter$|^(snowshoe|aurora|icefish|reindeer|campfire|sauna)-\d$|^river-winter$/;
const SUMMER = /^(hero|interlude|cta|season)-summer$|^(hike|canoe|fishing|bbq|berry|lakesauna)-\d$|^(lupines|river-aerial)$/;

export type GalleryItem = { id: PhotoId; seasons: SeasonKey[] };

/** Every non-portrait photo, tagged by season (dogs and forest belong to both). */
export const gallery: GalleryItem[] = (Object.keys(photos) as PhotoId[])
  .filter((id) => !id.startsWith("team-") && id !== "cta-summer") // cta-summer is the same photo as hike-1
  .map((id) => ({ id, seasons: WINTER.test(id) ? ["winter"] : SUMMER.test(id) ? ["summer"] : ["winter", "summer"] }));

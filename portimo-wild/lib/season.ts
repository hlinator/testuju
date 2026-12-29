export type Season = "winter" | "summer";
export const SEASONS: readonly Season[] = ["winter", "summer"] as const;
export const SEASON_STORAGE_KEY = "pw-season";
export const SEASON_EVENT = "pw:season";

/** Nov–Apr is winter, May–Oct is summer. */
export function defaultSeasonFor(date: Date): Season {
  const m = date.getUTCMonth(); // 0 = Jan
  return m >= 4 && m <= 9 ? "summer" : "winter";
}

export function isSeason(v: unknown): v is Season {
  return v === "winter" || v === "summer";
}

/**
 * Blocking inline script for <head>: sets html[data-season] before first
 * paint so static pages show the right variant with no flash.
 */
export const initSeasonScript = `(function(){try{var k=${JSON.stringify(
  SEASON_STORAGE_KEY,
)};var s=null;try{s=localStorage.getItem(k)}catch(e){}if(s!=="winter"&&s!=="summer"){var m=new Date().getUTCMonth();s=m>=4&&m<=9?"summer":"winter"}document.documentElement.dataset.season=s}catch(e){}})();`;

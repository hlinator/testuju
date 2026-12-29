const RAD = Math.PI / 180;

export type SunTimes = {
  sunrise: Date | null;
  sunset: Date | null;
  daylightMinutes: number;
  polar: "day" | "night" | null;
};

/** NOAA-style sunrise/sunset (zenith 90.833°) for the UTC calendar day of `date`. */
export function sunTimes(date: Date, lat: number, lon: number): SunTimes {
  const day0 = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const n = Math.floor((day0 - Date.UTC(2000, 0, 1, 12)) / 86400000) + 1; // days since J2000
  const Jstar = n - lon / 360;
  const M = (357.5291 + 0.98560028 * Jstar) % 360;
  const C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
  const L = (M + C + 180 + 102.9372) % 360;
  const Jtransit = 2451545 + Jstar + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * L * RAD);
  const decl = Math.asin(Math.sin(L * RAD) * Math.sin(23.4397 * RAD));
  const cosH = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * Math.sin(decl)) / (Math.cos(lat * RAD) * Math.cos(decl));

  if (cosH < -1) return { sunrise: null, sunset: null, daylightMinutes: 1440, polar: "day" };
  if (cosH > 1) return { sunrise: null, sunset: null, daylightMinutes: 0, polar: "night" };

  const H = Math.acos(cosH) / RAD;
  const toDate = (jd: number) => new Date((jd - 2440587.5) * 86400000);
  const sunrise = toDate(Jtransit - H / 360);
  const sunset = toDate(Jtransit + H / 360);
  return { sunrise, sunset, daylightMinutes: Math.round((H / 360) * 2 * 1440), polar: null };
}

function hash01(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
}

/** Playful, deterministic "aurora chance tonight". Never in May–Aug (no darkness). */
export function auroraChance(date: Date): "low" | "moderate" | "high" {
  const m = date.getUTCMonth();
  if (m >= 4 && m <= 7) return "low";
  const v = hash01(date.toISOString().slice(0, 10));
  return v >= 0.7 ? "high" : v >= 0.4 ? "moderate" : "low";
}

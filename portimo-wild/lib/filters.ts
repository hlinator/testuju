import type { Activity, Difficulty } from "@/content/types";

export type ActivityFilter = {
  season: "all" | "winter" | "summer";
  maxDuration?: number;
  difficulty?: Difficulty;
  dogFriendly?: boolean;
  familyFriendly?: boolean;
};

export type FilterableActivity = Pick<Activity, "seasons" | "durationMin" | "difficulty" | "dogFriendly" | "familyFriendly" | "minAge">;

export function filterActivities<T extends FilterableActivity>(list: T[], f: ActivityFilter): T[] {
  return list.filter(
    (a) =>
      (f.season === "all" || a.seasons.includes(f.season)) &&
      (f.maxDuration === undefined || a.durationMin <= f.maxDuration) &&
      (f.difficulty === undefined || a.difficulty === f.difficulty) &&
      (!f.dogFriendly || a.dogFriendly) &&
      (!f.familyFriendly || (a.familyFriendly && a.minAge < 12)),
  );
}

const LEVELS: Difficulty[] = ["easy", "moderate", "challenging"];

export function parseFilter(sp: URLSearchParams): ActivityFilter {
  const f: ActivityFilter = { season: "all" };
  const s = sp.get("season");
  if (s === "winter" || s === "summer") f.season = s;
  const max = Number(sp.get("max"));
  if (sp.get("max") && Number.isFinite(max) && max > 0) f.maxDuration = max;
  const lvl = sp.get("level") as Difficulty | null;
  if (lvl && LEVELS.includes(lvl)) f.difficulty = lvl;
  if (sp.get("dog") === "1") f.dogFriendly = true;
  if (sp.get("family") === "1") f.familyFriendly = true;
  return f;
}

export function filterToQuery(f: ActivityFilter): string {
  const q = new URLSearchParams();
  if (f.season !== "all") q.set("season", f.season);
  if (f.maxDuration) q.set("max", String(f.maxDuration));
  if (f.difficulty) q.set("level", f.difficulty);
  if (f.dogFriendly) q.set("dog", "1");
  if (f.familyFriendly) q.set("family", "1");
  return q.toString();
}

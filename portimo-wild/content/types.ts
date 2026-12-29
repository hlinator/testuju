import type { IconName } from "@/components/brand/icons";
import type { Locale } from "@/i18n/routing";
import type { PhotoId } from "./photos";

export type { Locale, PhotoId };
export type L10n<T = string> = Record<Locale, T>;
export type SeasonKey = "winter" | "summer";
export type Difficulty = "easy" | "moderate" | "challenging";

export type ActivityText = {
  title: string;
  short: string;
  long: string[];
  includes: string[];
  bring: string[];
  itinerary: { time: string; text: string }[];
};

export type Activity = {
  slug: string;
  seasons: SeasonKey[];
  icon: IconName;
  title: L10n;
  short: L10n;
  long: L10n<string[]>;
  durationMin: number;
  difficulty: Difficulty;
  minAge: number;
  groupMax: number;
  price: { adult: number; child: number };
  includes: L10n<string[]>;
  bring: L10n<string[]>;
  itinerary: L10n<{ time: string; text: string }[]>;
  meetingPoint: { name: string; lat: number; lon: number };
  startTimes: string[];
  images: PhotoId[];
  dogFriendly: boolean;
  familyFriendly: boolean;
};

export type Photo = {
  id: PhotoId;
  src: string;
  alt: L10n;
  credit: { name: string; url: string };
};

export type FaqGroup = "booking" | "gear" | "dogs" | "kids" | "getting-here" | "weather";
export type FaqItem = { id: string; group: FaqGroup; q: L10n; a: L10n };
export type TeamMember = { name: string; role: L10n; bio: L10n; photo: PhotoId };
export type Review = { name: string; country: string; source: "Google" | "TripAdvisor" | "GetYourGuide"; rating: 5 | 4; text: L10n; activity: string };

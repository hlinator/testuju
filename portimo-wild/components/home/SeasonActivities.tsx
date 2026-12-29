import { getTranslations } from "next-intl/server";
import { activities } from "@/content/activities";
import { Link } from "@/i18n/navigation";
import { ActivityTile } from "@/components/activities/ActivityTile";

/** The trip each season is known for leads the grid at double width. */
const LEADS = ["northern-lights-hunt", "midnight-sun-hike"];
const ordered = [...LEADS.map((s) => activities.find((a) => a.slug === s)!), ...activities.filter((a) => !LEADS.includes(a.slug))];

/** Seven trips per season: a swipeable row on phones, an even grid (one double + six) from tablets up. */
export async function SeasonActivities() {
  const t = await getTranslations("home.activities");
  return (
    <section data-section="activities" className="section-y">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 className="title-md">
          <span data-variant="winter">{t("winter")}</span>
          <span data-variant="summer">{t("summer")}</span>
        </h2>
        <Link href="/activities" className="link py-1">{t("all")}</Link>
      </div>
      <ul
        data-rail
        className="no-scrollbar mx-auto mt-8 flex max-w-[85rem] snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-[clamp(1.25rem,4vw,3rem)] pb-2 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible md:mt-10 lg:grid-cols-4"
      >
        {ordered.map((a) => {
          const lead = LEADS.includes(a.slug);
          return (
            <li
              key={a.slug}
              data-season-item
              data-in-winter={a.seasons.includes("winter") || undefined}
              data-in-summer={a.seasons.includes("summer") || undefined}
              className={`w-[76vw] shrink-0 snap-start sm:w-auto ${lead ? "sm:col-span-2" : ""}`}
            >
              <ActivityTile
                a={a}
                frame={`aspect-[4/5] sm:aspect-auto ${lead ? "sm:h-[24rem]" : "sm:h-[17rem]"} lg:h-[21rem]`}
                sizes={lead ? "(min-width: 1360px) 640px, (min-width: 640px) 92vw, 76vw" : "(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 76vw"}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

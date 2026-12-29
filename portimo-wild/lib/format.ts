/** English on this site is British: day before month, 24-hour clock. */
export const dateLocale = (locale: string) => (locale === "en" ? "en-GB" : locale);

export function formatDuration(min: number, locale: string): string {
  const h = Math.floor(min / 60), m = min % 60;
  const hu = locale === "fi" ? "t" : "h";
  return m ? `${h} ${hu} ${m} min` : `${h} ${hu}`;
}

export function formatPrice(eur: number, locale: string): string {
  return new Intl.NumberFormat(locale === "en" ? "en-IE" : locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(eur);
}

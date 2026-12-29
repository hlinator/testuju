import type { FaqItem, L10n } from "./types";
import { faqTranslations } from "./faq.l10n";

type Raw = { id: string; group: FaqItem["group"]; q: string; a: string };

const raw: Raw[] = [
  { id: "how-book", group: "booking", q: "How do I book an activity?", a: "Choose an activity, pick a date and time, and confirm your details — the whole booking takes about two minutes. You'll get a confirmation email straight away." },
  { id: "cancel", group: "booking", q: "Can I cancel or change my booking?", a: "Yes. Cancellation is free up to 48 hours before the start. After that we refund 50 %, and we always try to move you to another date first." },
  { id: "weather-cancel", group: "booking", q: "What happens if the weather is bad?", a: "If conditions are unsafe — extreme cold below −30 °C, storms or thin ice — we cancel and refund in full, or move you to another day. Light snow and grey skies are part of the experience." },
  { id: "private", group: "booking", q: "Can we book a private tour?", a: "Absolutely. Every activity can be booked privately for families, friends or teams. Write to us and we'll tailor the time and pace." },
  { id: "group-size", group: "booking", q: "How big are the groups?", a: "Never more than eight guests per guide. It keeps the forest quiet and gives everyone time to ask questions." },
  { id: "clothing-winter", group: "gear", q: "What should I wear in winter?", a: "Layers: wool or synthetic base layer, a fleece, and a windproof outer layer. We lend thermal overalls, boots and mittens free of charge for all winter activities." },
  { id: "clothing-summer", group: "gear", q: "What should I wear in summer?", a: "Comfortable walking shoes, a light jacket and long sleeves for the evening. Nights by the river can be cool, even in July." },
  { id: "mosquitoes", group: "gear", q: "Are there many mosquitoes?", a: "In late June and July, yes — it's Lapland. We carry repellent and head nets, and evenings by the fire keep them away. August is much calmer." },
  { id: "camera", group: "gear", q: "Can I photograph the northern lights with my phone?", a: "Yes, most modern phones can. Your guide will show you the right night-mode settings and lend you a tripod." },
  { id: "dogs-which", group: "dogs", q: "Which activities can I bring my dog to?", a: "The dog-friendly walk, snowshoe trail, campfire evenings, midnight sun hike, foraging and the summer BBQ. Look for the paw icon on each activity." },
  { id: "dogs-rules", group: "dogs", q: "Are there rules for dogs?", a: "Dogs stay on a lead — reindeer roam freely here and herders rely on calm forests. Please bring poop bags; we bring water, treats and towels." },
  { id: "dogs-cold", group: "dogs", q: "Is it too cold for my dog in winter?", a: "Short-haired dogs need a jacket below −10 °C. We carry paw wax and keep walks shorter on very cold days." },
  { id: "kids-age", group: "kids", q: "From what age can children join?", a: "Most activities welcome children from 4 years. Canoeing and river fishing start at 12. Children aged 4–11 pay a reduced price." },
  { id: "kids-gear", group: "kids", q: "Do you have winter clothing for children?", a: "Yes, overalls, boots and mittens from size 100 cm upwards. Let us know sizes when you book." },
  { id: "kids-cold", group: "kids", q: "Will the kids get cold?", a: "We plan plenty of fire breaks with hot juice. Guides watch the little ones carefully and we turn back early if anyone is cold — no discussion needed." },
  { id: "where", group: "getting-here", q: "Where exactly are you?", a: "At Aavasaksa in Ylitornio, Finnish Lapland, right by the Tornio river and the Swedish border. Meeting points are listed on each activity." },
  { id: "from-rovaniemi", group: "getting-here", q: "How do I get here from Rovaniemi?", a: "It’s about 1 h 15 min by car through the forest, south-west of Rovaniemi. From Tornio or Haparanda it's about 45 minutes. We can arrange a transfer on request." },
  { id: "transfer", group: "getting-here", q: "Do you offer transfers?", a: "Yes — private transfers from Rovaniemi, Tornio, Kemi and Haparanda can be added during booking." },
  { id: "cold", group: "weather", q: "How cold does it get?", a: "December to February averages −10 to −15 °C, with colder spells down to −30 °C. The air is dry and still, so it feels milder than you'd expect." },
  { id: "aurora-when", group: "weather", q: "When is the best time for the northern lights?", a: "From late August to early April, whenever the sky is dark and clear. Around the equinoxes in September and March, activity is often strongest." },
  { id: "midnight-sun", group: "weather", q: "When is the midnight sun?", a: "From early June to early July the sun doesn't set at Aavasaksa. Midsummer around 21 June is the peak — and a big celebration in Finland." },
];

const l = (id: string, key: "q" | "a", en: string): L10n => ({
  en,
  fi: faqTranslations.fi[id]?.[key] ?? en,
  de: faqTranslations.de[id]?.[key] ?? en,
});

export const faq: FaqItem[] = raw.map((r) => ({ id: r.id, group: r.group, q: l(r.id, "q", r.q), a: l(r.id, "a", r.a) }));
export const FAQ_GROUPS: FaqItem["group"][] = ["booking", "gear", "dogs", "kids", "getting-here", "weather"];

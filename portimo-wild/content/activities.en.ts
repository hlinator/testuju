import type { Activity, ActivityText, Difficulty, PhotoId, SeasonKey } from "./types";
import type { IconName } from "@/components/brand/icons";

/** Locale-independent facts of each activity. */
export type ActivityBase = Omit<Activity, "title" | "short" | "long" | "includes" | "bring" | "itinerary"> & {
  en: ActivityText;
};

const AAVASAKSA = { name: "Aavasaksa hill car park", lat: 66.3906, lon: 23.7286 };
const RIVERSIDE = { name: "Tornio river jetty, Aavasaksa", lat: 66.3958, lon: 23.7158 };
const LAKE = { name: "Portimo lakeside cabin", lat: 66.4121, lon: 23.7702 };

const base = (
  slug: string,
  seasons: SeasonKey[],
  icon: IconName,
  durationMin: number,
  difficulty: Difficulty,
  adult: number,
  opts: { minAge?: number; dog?: boolean; family?: boolean; meeting?: Activity["meetingPoint"]; start: string[]; images: PhotoId[] },
  en: ActivityText,
): ActivityBase => ({
  slug,
  seasons,
  icon,
  durationMin,
  difficulty,
  minAge: opts.minAge ?? 4,
  groupMax: 8,
  price: { adult, child: Math.round(adult * 0.6) },
  meetingPoint: opts.meeting ?? AAVASAKSA,
  startTimes: opts.start,
  images: opts.images,
  dogFriendly: !!opts.dog,
  familyFriendly: opts.family ?? true,
  en,
});

export const activityBases: ActivityBase[] = [
  // ---------------- WINTER ----------------
  base("snowshoe-forest-trail", ["winter"], "snowshoe", 180, "easy", 79, { dog: true, start: ["10:00", "13:00"], images: ["snowshoe-1", "snowshoe-2", "season-winter"] }, {
    title: "Snowshoe Forest Trail",
    short: "Wander through silent, snow-heavy spruce forest on the slopes of Aavasaksa — no experience needed.",
    long: [
      "Snowshoes turn knee-deep powder into a gentle walk. We leave the marked paths behind and follow our own tracks up through old spruce forest, where the only sounds are your breath and the soft crunch underfoot.",
      "Your guide reads the forest with you: hare and fox tracks, the hollow where a capercaillie slept, the frozen springs that never quite stop running. Halfway up we stop by a fire for hot berry juice and cinnamon buns baked in Ylitornio.",
      "The pace is slow on purpose. Most of our guests have never worn snowshoes — after ten minutes, nobody remembers that.",
    ],
    includes: ["Snowshoes and poles", "Warm overalls and boots if you need them", "Campfire snack and hot drinks", "Local guide (EN/FI/DE)"],
    bring: ["Warm layers (wool is best)", "Hat and mittens", "Sunglasses on bright days"],
    itinerary: [
      { time: "0:00", text: "Meet at the Aavasaksa car park, gear fitting" },
      { time: "0:20", text: "Into the forest — first steps on snowshoes" },
      { time: "1:20", text: "Campfire break with hot juice and buns" },
      { time: "2:00", text: "Viewpoint over the Tornio valley" },
      { time: "3:00", text: "Back at the start, warm and pleasantly tired" },
    ],
  }),
  base("northern-lights-hunt", ["winter"], "aurora", 180, "easy", 109, { minAge: 4, start: ["20:00", "21:30"], images: ["aurora-1", "aurora-2", "aurora-3"] }, {
    title: "Northern Lights Hunt",
    short: "Follow the forecast to dark, open places along the Tornio river and wait for the sky to move.",
    long: [
      "We check the aurora and cloud forecasts all afternoon, then drive to where the sky is clearest — a frozen bay, an open bog, a hilltop above the river. Away from lights, under real darkness.",
      "While we wait, your guide shows you how to photograph the aurora with your own phone or camera, and tells the old Finnish story of the fire fox whose tail sweeps sparks across the snow.",
      "The aurora is nature, not a show, so we can't promise it. What we can promise: a warm fire, hot drinks, a sky full of stars, and a guide who will stay out as long as the sky is worth it.",
    ],
    includes: ["Transport in a small van", "Thermal overalls and boots", "Hot drinks and grilled sausages", "Photography tips and a tripod to borrow"],
    bring: ["Warm layers", "Fully charged phone or camera", "Spare batteries (cold drains them)"],
    itinerary: [
      { time: "0:00", text: "Pick-up, forecast briefing" },
      { time: "0:30", text: "Drive to the best viewing spot of the night" },
      { time: "0:45", text: "Fire, hot drinks, camera set-up" },
      { time: "1:00", text: "Watching and waiting — the main event" },
      { time: "3:00", text: "Return drive" },
    ],
  }),
  base("ice-fishing-tornio", ["winter"], "hook", 180, "easy", 89, { meeting: RIVERSIDE, start: ["10:00"], images: ["icefish-1", "icefish-2", "icefish-3"] }, {
    title: "Ice Fishing on the Tornio River",
    short: "Drill your own hole through half a metre of ice and learn the patience of a Lapland fisherman.",
    long: [
      "Ice fishing is mostly about sitting still in a beautiful place — and then, suddenly, not sitting still at all. We walk out onto the frozen Tornio river, drill holes with a hand auger and drop a small lure for perch and grayling.",
      "Between bites, your guide grills the catch (or, honestly, the backup salmon) over a fire on the ice and tells you how the river border between Finland and Sweden freezes and moves each winter.",
    ],
    includes: ["Ice auger, rods, lures and reindeer-skin seats", "Fishing licence", "Fire-grilled lunch on the ice", "Warm overalls and boots"],
    bring: ["Warm layers", "Thermos if you like your own coffee"],
    itinerary: [
      { time: "0:00", text: "Meet at the river jetty" },
      { time: "0:15", text: "Walk out on the ice, safety talk" },
      { time: "0:30", text: "Drilling holes and fishing" },
      { time: "1:45", text: "Lunch by the fire on the ice" },
      { time: "3:00", text: "Back on shore" },
    ],
  }),
  base("kicksled-reindeer", ["winter"], "reindeer", 120, "easy", 69, { start: ["11:00", "14:00"], images: ["reindeer-1", "reindeer-2", "reindeer-3"] }, {
    title: "Kicksled & Reindeer Visit",
    short: "Glide on a Finnish kicksled to a neighbouring reindeer farm and feed the herd lichen from your hand.",
    long: [
      "The kicksled — potkukelkka — is how Lapland villagers have run errands for a hundred years. We glide along snowy village roads to the farm of our neighbours, a family that has herded reindeer here for five generations.",
      "You'll feed the reindeer, learn how herders recognise each animal by the cuts in its ear, and warm up by the kota fire with coffee and something sweet.",
    ],
    includes: ["Kicksleds", "Reindeer farm visit and feeding", "Coffee, juice and pastry in the kota"],
    bring: ["Warm layers", "Mittens rather than gloves"],
    itinerary: [
      { time: "0:00", text: "Kicksled lesson in the yard" },
      { time: "0:20", text: "Glide to the reindeer farm" },
      { time: "0:45", text: "Feeding the herd with the herder" },
      { time: "1:20", text: "Coffee by the kota fire" },
      { time: "2:00", text: "Glide back" },
    ],
  }),
  base("campfire-evening", ["winter"], "campfire", 120, "easy", 59, { dog: true, start: ["17:00", "19:00"], images: ["campfire-1", "campfire-2", "forest-aerial"] }, {
    title: "Winter Campfire Evening",
    short: "Sausages, kettle coffee and Lapland stories around a crackling fire in the blue winter dark.",
    long: [
      "A short snowy walk with lanterns leads to our fire site in the forest. Your guide lights the fire the old way, puts the blackened kettle on, and the evening slows down.",
      "Grill sausages and flatbread, try kettle coffee the way loggers drank it, and listen to stories of Aavasaksa — from 18th-century scientists measuring the shape of the Earth to the ghosts said to walk the old church road.",
    ],
    includes: ["Lantern walk", "Sausages, flatbread, marshmallows", "Kettle coffee, tea and hot juice", "Reindeer-skin seats"],
    bring: ["Warm layers", "An appetite for stories"],
    itinerary: [
      { time: "0:00", text: "Lantern walk into the forest" },
      { time: "0:15", text: "Lighting the fire" },
      { time: "0:30", text: "Grilling, kettle coffee and stories" },
      { time: "2:00", text: "Walk back under the stars" },
    ],
  }),
  base("sauna-ice-hole", ["winter"], "sauna", 150, "moderate", 95, { minAge: 4, meeting: LAKE, start: ["16:00", "18:30"], images: ["sauna-1", "sauna-2", "sauna-3"] }, {
    title: "Wilderness Sauna & Ice Hole",
    short: "Heat up in a wood-fired lakeside sauna, then — if you dare — dip into a hole cut in the ice.",
    long: [
      "Sauna is the most Finnish thing there is, and winter is its finest hour. Our wood-heated log sauna sits on the shore of a small forest lake, and the ice hole — avanto — is kept open just a few steps away.",
      "Your host explains the unwritten rules: no rush, no shame, as many rounds as you like. Between rounds, sit by the fire wrapped in a robe and drink hot blueberry juice while the snow falls.",
      "The ice dip is entirely optional. Most people who try it say it was the best ten seconds of their holiday.",
    ],
    includes: ["Private sauna use", "Towels, robes and ice-hole slippers", "Hot drinks and a light salmon soup"],
    bring: ["Swimwear", "Warm hat for between rounds"],
    itinerary: [
      { time: "0:00", text: "Arrival at the lakeside cabin" },
      { time: "0:15", text: "Sauna rules and first round" },
      { time: "0:45", text: "Ice hole dip (optional) and fireside rest" },
      { time: "1:30", text: "Salmon soup by the fire" },
      { time: "2:30", text: "Last round and goodbye" },
    ],
  }),
  // ---------------- SUMMER ----------------
  base("midnight-sun-hike", ["summer"], "mountain", 180, "moderate", 69, { dog: true, start: ["21:00", "22:30"], images: ["hike-1", "hike-2", "cta-summer"] }, {
    title: "Midnight Sun Hike to Aavasaksa",
    short: "Climb the national landscape of Aavasaksa at midnight and watch the sun refuse to set.",
    long: [
      "Aavasaksa hill has drawn travellers since the 1600s — scientists, kings and poets all came to see the sun that never sets. Part of the UNESCO Struve Geodetic Arc, it is one of Finland's national landscapes.",
      "We hike the old forest trails up to the summit as the light turns gold and then pink, past the imperial hunting lodge and the measuring point of the Arc. At the top, with the Tornio river below and Sweden on the other bank, we wait for midnight.",
      "Bring a jacket: even in July, midnight on a Lapland hill can be fresh.",
    ],
    includes: ["Guided hike", "Midnight picnic with local cheese and berries", "Mosquito repellent"],
    bring: ["Comfortable walking shoes", "Light jacket", "Camera"],
    itinerary: [
      { time: "0:00", text: "Meet at the foot of the hill" },
      { time: "0:10", text: "Forest trail climb with stories of the Struve Arc" },
      { time: "1:15", text: "Summit picnic as midnight approaches" },
      { time: "2:15", text: "Slow descent in golden light" },
      { time: "3:00", text: "Back at the car park" },
    ],
  }),
  base("tornio-river-canoeing", ["summer"], "canoe", 240, "moderate", 99, { minAge: 12, meeting: RIVERSIDE, family: false, start: ["10:00", "15:00"], images: ["canoe-1", "canoe-2", "canoe-3"] }, {
    title: "Tornio River Canoeing",
    short: "Paddle Europe's longest free-flowing river, with Finland on one bank and Sweden on the other.",
    long: [
      "The Tornio is wild, wide and completely undammed. We paddle Canadian canoes downstream along gentle stretches, with short, playful rapids for those who want them and calm water for those who don't.",
      "We stop on a sandy island for a campfire lunch — technically you'll have crossed the border by then — and swim if the weather allows.",
    ],
    includes: ["Canoe, paddles and life jackets", "Dry bags", "Campfire lunch on a river island", "Transport back upstream"],
    bring: ["Clothes that can get wet", "Sun hat and sunscreen", "Change of clothes"],
    itinerary: [
      { time: "0:00", text: "Safety briefing and paddling basics on the jetty" },
      { time: "0:30", text: "Downstream paddle" },
      { time: "1:45", text: "Island lunch and swim" },
      { time: "2:45", text: "Second stretch with small rapids" },
      { time: "4:00", text: "Pick-up and return" },
    ],
  }),
  base("river-fishing", ["summer"], "hook", 240, "moderate", 119, { minAge: 12, meeting: RIVERSIDE, family: false, start: ["06:00", "18:00"], images: ["fishing-1", "fishing-2", "river-aerial"] }, {
    title: "River Fishing: Salmon & Grayling",
    short: "Cast for grayling and wild Baltic salmon on the Tornio with a guide who knows every pool.",
    long: [
      "The Tornio is one of Europe's great wild salmon rivers. In early summer the salmon run upstream, and all season the clear riffles hold grayling that rise to a fly at dusk.",
      "Your guide sets you up with fly or spinning gear, teaches you to read the current, and takes you to pools the locals use. Beginners welcome — patience recommended.",
    ],
    includes: ["Rods, reels and lures", "Waders and boots", "Fishing licence and river fee", "Fire-grilled snack by the river"],
    bring: ["Warm layer for the evening", "Polarised sunglasses if you have them"],
    itinerary: [
      { time: "0:00", text: "Gear and licence at the jetty" },
      { time: "0:20", text: "Casting practice" },
      { time: "0:45", text: "Fishing the best pools of the day" },
      { time: "2:30", text: "Riverside fire and snack" },
      { time: "4:00", text: "Return" },
    ],
  }),
  base("campfire-bbq", ["summer"], "campfire", 150, "easy", 65, { dog: true, start: ["17:00", "19:30"], images: ["bbq-1", "bbq-2", "bbq-3"] }, {
    title: "Campfire & Lapland BBQ",
    short: "A long, slow evening meal by the fire: flamed salmon, grilled vegetables and bread baked on a stick.",
    long: [
      "Loimulohi — salmon nailed to a board and slowly flamed beside the fire — is a Lapland classic, and it takes exactly as long as a good conversation.",
      "While it cooks, you'll bake stick bread, grill local vegetables and sausages, and make coffee in the old black kettle. Vegetarian and vegan versions on request.",
    ],
    includes: ["Full campfire dinner", "Kettle coffee and juices", "Recipes to take home"],
    bring: ["Mosquito-proof long sleeves", "A relaxed schedule"],
    itinerary: [
      { time: "0:00", text: "Short walk to the riverside fire site" },
      { time: "0:15", text: "Preparing the salmon boards" },
      { time: "0:45", text: "Stick bread and grilling" },
      { time: "1:30", text: "Dinner by the fire" },
      { time: "2:30", text: "Coffee and goodbye" },
    ],
  }),
  base("berry-mushroom-foraging", ["summer"], "berry", 180, "easy", 59, { dog: true, start: ["10:00", "14:00"], images: ["berry-1", "berry-2", "berry-3"] }, {
    title: "Berry & Mushroom Foraging",
    short: "Learn Finland's 'everyman's right' and fill a bucket with blueberries, lingonberries and chanterelles.",
    long: [
      "In Finland, the forest belongs to everyone. Everyman's right lets you pick berries and mushrooms almost anywhere — if you know what you're looking at.",
      "Your guide teaches you which mushrooms to pick and which to admire from a distance, how to use a berry rake, and where cloudberries hide on the bogs. We finish with fresh pancakes topped with what you found.",
    ],
    includes: ["Buckets, baskets and berry rakes", "Mushroom identification guide", "Campfire pancakes with your berries"],
    bring: ["Rubber boots or sturdy shoes", "Long sleeves"],
    itinerary: [
      { time: "0:00", text: "Introduction to everyman's right" },
      { time: "0:15", text: "Blueberry and lingonberry slopes" },
      { time: "1:15", text: "Mushroom walk through the spruce forest" },
      { time: "2:15", text: "Pancakes at the fire" },
      { time: "3:00", text: "Take your harvest home" },
    ],
  }),
  base("lakeside-sauna-evening", ["summer"], "sauna", 150, "easy", 85, { meeting: LAKE, start: ["18:00", "20:30"], images: ["lakesauna-1", "lakesauna-2", "lakesauna-3"] }, {
    title: "Lakeside Sauna Evening",
    short: "Wood-fired sauna, a swim in a warm forest lake and a whisk of fresh birch under the bright night.",
    long: [
      "In summer the sauna is about the lake. Heat up, walk down the jetty and step into soft, dark water while the sun hangs low over the trees.",
      "We make vihta — birch whisks — together from fresh branches, and end the evening with smoked fish and new potatoes on the porch.",
    ],
    includes: ["Private sauna use", "Towels and robes", "Make-your-own birch whisk", "Smoked fish supper"],
    bring: ["Swimwear"],
    itinerary: [
      { time: "0:00", text: "Arrival and birch whisk making" },
      { time: "0:30", text: "Sauna rounds and lake swims" },
      { time: "1:45", text: "Supper on the porch" },
      { time: "2:30", text: "Goodbye" },
    ],
  }),
  // ---------------- ALL YEAR ----------------
  base("dog-friendly-walk", ["winter", "summer"], "paw", 120, "easy", 49, { dog: true, start: ["10:00", "15:00"], images: ["dog-1", "dog-3", "dog-2"] }, {
    title: "Dog-Friendly Guided Walk",
    short: "Bring your own dog on a relaxed guided forest walk — in snow or summer, the trails are theirs too.",
    long: [
      "Travelling with your dog? This one is for both of you. We pick quiet forest trails away from reindeer areas, with places to sniff, splash and rest.",
      "Your guide Lauri is a dog person — his husky Usva usually comes along. We bring water bowls, treats and towels; in winter, paw wax for the snow.",
    ],
    includes: ["Guided forest walk", "Water, treats and towels for dogs", "Hot drinks for humans"],
    bring: ["Your dog on a lead", "Poop bags", "Dog jacket in deep winter"],
    itinerary: [
      { time: "0:00", text: "Meet and greet (dogs first)" },
      { time: "0:10", text: "Forest trail walk" },
      { time: "1:00", text: "Rest stop with drinks and treats" },
      { time: "2:00", text: "Back at the start" },
    ],
  }),
];

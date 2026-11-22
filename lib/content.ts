/* ALBA MESS — the one place to edit facts. Every customer-facing fact is
   stored in English and Malayalam side by side so the two sites can never
   drift apart. Only put confirmed information here: search and answer
   engines quote it directly. Leave a field empty rather than guess.
   Malayalam text: have a native speaker proofread before launch. */

export type Locale = "en" | "ml";
export const LOCALES: Locale[] = ["en", "ml"];
export type L = Record<Locale, string>;

export const SITE = {
  name: "ALBA MESS",
  shortName: "ALBA",
  tagline: "Good Food • Everyday Comfort", // the official brand line, kept in English on both sites
  // The site's public address. Set NEXT_PUBLIC_SITE_URL=https://your-domain.com in Vercel
  // (Project → Settings → Environment Variables). Without it, Vercel's production domain is
  // used automatically; locally it falls back to localhost. Never leave a placeholder here.
  url: (process.env.NEXT_PUBLIC_SITE_URL
    ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  phoneDisplay: "+91 97787 71314",
  phoneE164: "+919778771314",
  whatsapp: "919778771314", // wa.me format: country code + number, digits only
  city: { en: "Kochi", ml: "കൊച്ചി" } as L,
  region: { en: "Kerala", ml: "കേരളം" } as L,
  regionCode: "IN-KL",
  country: "IN",
} as const;

// Update this date whenever prices, the menu, areas or contact details change.
export const CONTENT_UPDATED = "2026-10-24";

export type Meal = "Breakfast" | "Lunch" | "Dinner";
export const MEALS: Meal[] = ["Breakfast", "Lunch", "Dinner"];
export const MEAL_NAME: Record<Meal, L> = {
  Breakfast: { en: "Breakfast", ml: "പ്രഭാതഭക്ഷണം" },
  Lunch: { en: "Lunch", ml: "ഉച്ചഭക്ഷണം" },
  Dinner: { en: "Dinner", ml: "അത്താഴം" },
};

export type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
export const DAY_NAME: Record<Day, L> = {
  Monday: { en: "Monday", ml: "തിങ്കളാഴ്ച" },
  Tuesday: { en: "Tuesday", ml: "ചൊവ്വാഴ്ച" },
  Wednesday: { en: "Wednesday", ml: "ബുധനാഴ്ച" },
  Thursday: { en: "Thursday", ml: "വ്യാഴാഴ്ച" },
  Friday: { en: "Friday", ml: "വെള്ളിയാഴ്ച" },
  Saturday: { en: "Saturday", ml: "ശനിയാഴ്ച" },
};
export const DAY_SHORT: Record<Day, L> = {
  Monday: { en: "Mon", ml: "തിങ്കൾ" },
  Tuesday: { en: "Tue", ml: "ചൊവ്വ" },
  Wednesday: { en: "Wed", ml: "ബുധൻ" },
  Thursday: { en: "Thu", ml: "വ്യാഴം" },
  Friday: { en: "Fri", ml: "വെള്ളി" },
  Saturday: { en: "Sat", ml: "ശനി" },
};

/* Every dish on the menu, with the illustration that represents it. */
export type Art =
  | "idiyappam" | "appam" | "puttu" | "idli" | "dosa" | "poori" | "curry" | "rice" | "sides" | "egg"
  | "pickle" | "gheeRice" | "chicken" | "fish" | "chapatti" | "porotta" | "salad" | "friedRice" | "chammanthi";

export const DISHES = {
  idiyappam: { en: "Idiyappam", ml: "ഇടിയപ്പം", art: "idiyappam" },
  kadala: { en: "Kadala curry", ml: "കടലക്കറി", art: "curry" },
  appam: { en: "Appam", ml: "അപ്പം", art: "appam" },
  greenPeas: { en: "Green peas curry", ml: "ഗ്രീൻപീസ് കറി", art: "curry" },
  puttu: { en: "Puttu", ml: "പുട്ട്", art: "puttu" },
  payar: { en: "Payar curry", ml: "പയർ കറി", art: "curry" },
  idli: { en: "Idli", ml: "ഇഡ്ഡലി", art: "idli" },
  sambar: { en: "Sambar", ml: "സാമ്പാർ", art: "curry" },
  dosa: { en: "Dosa", ml: "ദോശ", art: "dosa" },
  chammanthi: { en: "Chammanthi", ml: "ചമ്മന്തി", art: "chammanthi" },
  poori: { en: "Poori", ml: "പൂരി", art: "poori" },
  bhaji: { en: "Bhaji", ml: "ബാജി", art: "curry" },
  rice: { en: "Rice", ml: "ചോറ്", art: "rice" },
  curry: { en: "Curry", ml: "കറി", art: "curry" },
  vegSides: { en: "Two vegetable side dishes", ml: "രണ്ട് പച്ചക്കറി വിഭവങ്ങൾ", art: "sides" },
  pickle: { en: "Pickle", ml: "അച്ചാർ", art: "pickle" },
  eggOmelette: { en: "Special egg omelette", ml: "സ്പെഷ്യൽ മുട്ട ഓംലെറ്റ്", art: "egg" },
  fishFry: { en: "Special fish fry", ml: "സ്പെഷ്യൽ മീൻ വറുത്തത്", art: "fish" },
  eggBhurji: { en: "Special egg bhurji", ml: "സ്പെഷ്യൽ എഗ്ഗ് ബുർജി", art: "egg" },
  salad: { en: "Salad", ml: "സാലഡ്", art: "salad" },
  gheeRice: { en: "Ghee rice", ml: "നെയ്ച്ചോറ്", art: "gheeRice" },
  chickenCurry: { en: "Chicken curry", ml: "ചിക്കൻ കറി", art: "chicken" },
  chickenRoast: { en: "Chicken roast (special)", ml: "ചിക്കൻ റോസ്റ്റ് (സ്പെഷ്യൽ)", art: "chicken" },
  chapatti: { en: "Chapatti", ml: "ചപ്പാത്തി", art: "chapatti" },
  channa: { en: "Channa masala curry", ml: "ചന്ന മസാല കറി", art: "curry" },
  vegKuruma: { en: "Vegetable kuruma", ml: "വെജിറ്റബിൾ കുറുമ", art: "curry" },
  porotta: { en: "Porotta", ml: "പൊറോട്ട", art: "porotta" },
  eggCurry: { en: "Egg curry", ml: "മുട്ടക്കറി", art: "egg" },
  eggFriedRice: { en: "Egg fried rice", ml: "എഗ്ഗ് ഫ്രൈഡ് റൈസ്", art: "friedRice" },
  chickenStew: { en: "Chicken stew", ml: "ചിക്കൻ സ്റ്റ്യൂ", art: "chicken" },
  soyaCurry: { en: "Soya bean curry", ml: "സോയാബീൻ കറി", art: "curry" },
} satisfies Record<string, L & { art: Art }>;

export type DishId = keyof typeof DISHES;

export interface DayMenu {
  day: Day;
  photo: string; // the day's lead plate (its lunch)
  plates: Record<Meal, string>; // one plate photo per meal — illustrative, AI-generated; replace with real photos
  meals: Record<Meal, DishId[]>;
}

// Illustrative plate photos (AI-generated from each meal's exact dishes). Replace with real photos when available.
const plates = (day: string, lunch = day): Record<Meal, string> => ({
  Breakfast: `/meals/${day}-breakfast.webp`, Lunch: `/meals/${lunch}-lunch.webp`, Dinner: `/meals/${day}-dinner.webp`,
});

// The weekly menu, Monday to Saturday — exactly as the business serves it. No Sunday service.
// Matches the owner's menu poster. Wednesday lunch includes pickle on the poster (an earlier note said it didn't).
export const WEEKLY_MENU: DayMenu[] = [
  { day: "Monday", photo: "/meals/monday-lunch.webp", plates: plates("monday"), meals: {
    Breakfast: ["idiyappam", "kadala"],
    Lunch: ["rice", "curry", "vegSides", "eggOmelette", "pickle"],
    Dinner: ["porotta", "eggCurry"] } },
  { day: "Tuesday", photo: "/meals/fishfry-lunch.webp", plates: plates("tuesday", "fishfry"), meals: {
    Breakfast: ["appam", "greenPeas"],
    Lunch: ["rice", "curry", "vegSides", "fishFry", "pickle"],
    Dinner: ["chapatti", "channa"] } },
  { day: "Wednesday", photo: "/meals/wednesday-lunch.webp", plates: plates("wednesday"), meals: {
    Breakfast: ["puttu", "payar"],
    Lunch: ["gheeRice", "chickenRoast", "pickle"],
    Dinner: ["appam", "vegKuruma"] } },
  { day: "Thursday", photo: "/meals/fishfry-lunch.webp", plates: plates("thursday", "fishfry"), meals: {
    Breakfast: ["idli", "sambar"],
    Lunch: ["rice", "curry", "vegSides", "fishFry", "pickle"],
    Dinner: ["idiyappam", "chickenStew"] } },
  { day: "Friday", photo: "/meals/friday-chicken-lunch.webp", plates: plates("friday", "friday-chicken"), meals: {
    Breakfast: ["dosa", "chammanthi"],
    Lunch: ["rice", "chickenCurry", "salad", "pickle"],
    Dinner: ["chapatti", "soyaCurry"] } },
  { day: "Saturday", photo: "/meals/saturday-lunch.webp", plates: plates("saturday"), meals: {
    Breakfast: ["puttu", "kadala"],
    Lunch: ["rice", "curry", "vegSides", "eggBhurji", "pickle"],
    Dinner: ["appam", "eggCurry"] } },
];

// When each meal starts, in Kochi time ("HH:MM"). Not confirmed yet — leave empty and the site
// shows no countdowns. TODO (owner): fill in real times, e.g. { Breakfast: "07:30", Lunch: "12:30", Dinner: "19:30" }.
export const MEAL_TIMES: Partial<Record<Meal, string>> = {};

export const dishNames = (ids: DishId[], locale: Locale) => ids.map((id) => DISHES[id][locale]);
/** The illustration that leads a meal: its first dish that isn't a generic side. */
export const leadArt = (ids: DishId[]): Art => {
  const generic: Art[] = ["rice", "curry", "sides", "pickle"];
  const special = ids.find((id) => !generic.includes(DISHES[id].art) || id === "gheeRice");
  return DISHES[special ?? ids[0]].art;
};

export interface Plan { id: string; name: L; meals: Meal[]; price: number; summary: L; complete?: boolean }

export const PLANS: Plan[] = [
  { id: "breakfast", name: { en: "Breakfast", ml: "പ്രഭാതഭക്ഷണം" }, meals: ["Breakfast"], price: 1300,
    summary: { en: "A Kerala breakfast every morning, Monday to Saturday.", ml: "തിങ്കൾ മുതൽ ശനി വരെ എല്ലാ ദിവസവും രാവിലെ ഒരു കേരള പ്രഭാതഭക്ഷണം." } },
  { id: "lunch", name: { en: "Lunch", ml: "ഉച്ചഭക്ഷണം" }, meals: ["Lunch"], price: 2080,
    summary: { en: "A proper midday meal, Monday to Saturday.", ml: "തിങ്കൾ മുതൽ ശനി വരെ നല്ലൊരു ഉച്ചയൂണ്." } },
  { id: "dinner", name: { en: "Dinner", ml: "അത്താഴം" }, meals: ["Dinner"], price: 1300,
    summary: { en: "Dinner sorted every evening, Monday to Saturday.", ml: "തിങ്കൾ മുതൽ ശനി വരെ എല്ലാ വൈകുന്നേരവും അത്താഴം റെഡി." } },
  { id: "complete", name: { en: "Complete", ml: "സമ്പൂർണ്ണ" }, meals: ["Breakfast", "Lunch", "Dinner"], price: 4160, complete: true,
    summary: { en: "Breakfast, lunch and dinner, Monday to Saturday.", ml: "തിങ്കൾ മുതൽ ശനി വരെ പ്രഭാതഭക്ഷണവും ഉച്ചഭക്ഷണവും അത്താഴവും." } },
];

export const separateTotal = PLANS.filter((p) => !p.complete).reduce((n, p) => n + p.price, 0); // 4680
export const completePlan = PLANS.find((p) => p.complete)!;
export const completeSaving = separateTotal - completePlan.price; // 520

// Areas where customers can ask about service. Not branches; no addresses.
export const AREAS: L[] = [
  { en: "Aluva", ml: "ആലുവ" },
  { en: "Kalamassery", ml: "കളമശ്ശേരി" },
  { en: "Edappally", ml: "ഇടപ്പള്ളി" },
  { en: "Kaloor", ml: "കലൂർ" },
  { en: "Palarivattom", ml: "പാലാരിവട്ടം" },
];

export const rupee = (n: number) => "₹" + n.toLocaleString("en-IN");
const list = (items: string[], locale: Locale) =>
  locale === "ml" ? items.join(", ") : items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
export const areaList = (locale: Locale) => list(AREAS.map((a) => a[locale]), locale);

// Every answer is a confirmed fact. TODO (owner): add pausing/skipping, payment, delivery times once decided.
export const FAQS: { q: L; a: L }[] = [
  {
    q: { en: "How much does an ALBA MESS meal plan cost?", ml: "ALBA MESS മീൽ പ്ലാനിന് എത്ര രൂപയാണ്?" },
    a: {
      en: "Breakfast is ₹1,300 a month, lunch is ₹2,080 a month and dinner is ₹1,300 a month. The complete plan with all three meals is ₹4,160 a month.",
      ml: "പ്രഭാതഭക്ഷണത്തിന് മാസം ₹1,300, ഉച്ചഭക്ഷണത്തിന് മാസം ₹2,080, അത്താഴത്തിന് മാസം ₹1,300. മൂന്നു നേരവും ഉൾപ്പെടുന്ന സമ്പൂർണ്ണ പ്ലാനിന് മാസം ₹4,160.",
    },
  },
  {
    q: { en: "Which days are meals served?", ml: "ഏതൊക്കെ ദിവസങ്ങളിലാണ് ഭക്ഷണം?" },
    a: { en: "Monday to Saturday. There is no Sunday menu.", ml: "തിങ്കൾ മുതൽ ശനി വരെ. ഞായറാഴ്ച മെനു ഇല്ല." },
  },
  {
    q: { en: "Which areas can I enquire from?", ml: "ഏതൊക്കെ സ്ഥലങ്ങളിൽ നിന്ന് അന്വേഷിക്കാം?" },
    a: {
      en: "Aluva, Kalamassery, Edappally, Kaloor and Palarivattom in Kochi. Message us on WhatsApp to confirm service at your location.",
      ml: "കൊച്ചിയിലെ ആലുവ, കളമശ്ശേരി, ഇടപ്പള്ളി, കലൂർ, പാലാരിവട്ടം. നിങ്ങളുടെ സ്ഥലത്ത് സേവനം ലഭ്യമാണോ എന്ന് WhatsApp-ൽ ചോദിക്കൂ.",
    },
  },
  {
    q: { en: "What is on the weekly menu?", ml: "ആഴ്ചയിലെ മെനുവിൽ എന്തൊക്കെയുണ്ട്?" },
    a: {
      en: "A set breakfast, lunch and dinner for each day — for example idiyappam with kadala curry, appam with green peas curry, puttu with payar curry, rice meals with a fish fry or egg special, ghee rice with chicken roast on Wednesday, rice with chicken curry on Friday, porotta with egg curry on Monday and idiyappam with chicken stew on Thursday. The full menu is on the Weekly Menu page.",
      ml: "ഓരോ ദിവസത്തിനും നിശ്ചിത പ്രഭാതഭക്ഷണവും ഉച്ചഭക്ഷണവും അത്താഴവും — ഉദാഹരണത്തിന് ഇടിയപ്പവും കടലക്കറിയും, അപ്പവും ഗ്രീൻപീസ് കറിയും, പുട്ടും പയർ കറിയും, മീൻ വറുത്തതോ മുട്ട സ്പെഷ്യലോ ഉള്ള ഊണ്, ബുധനാഴ്ച നെയ്ച്ചോറും ചിക്കൻ റോസ്റ്റും, വെള്ളിയാഴ്ച ചോറും ചിക്കൻ കറിയും, തിങ്കളാഴ്ച പൊറോട്ടയും മുട്ടക്കറിയും, വ്യാഴാഴ്ച ഇടിയപ്പവും ചിക്കൻ സ്റ്റ്യൂവും. മുഴുവൻ മെനു 'ആഴ്ചയിലെ മെനു' പേജിലുണ്ട്.",
    },
  },
  {
    q: { en: "How do I start a plan?", ml: "പ്ലാൻ എങ്ങനെ തുടങ്ങാം?" },
    a: {
      en: `Send an enquiry on WhatsApp or call ${SITE.phoneDisplay}. Tell us the plan you want and your area, and the ALBA MESS team will reply to confirm.`,
      ml: `WhatsApp-ൽ അന്വേഷണം അയയ്ക്കുകയോ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യൂ. വേണ്ട പ്ലാനും നിങ്ങളുടെ സ്ഥലവും പറഞ്ഞാൽ ALBA MESS ടീം മറുപടി നൽകി ഉറപ്പിക്കും.`,
    },
  },
];

/* ---------- links ---------- */
export const localePath = (locale: Locale, path: string) => (locale === "ml" ? (path === "/" ? "/ml" : "/ml" + path) : path);
export const stripLocale = (pathname: string) => (pathname === "/ml" ? "/" : pathname.startsWith("/ml/") ? pathname.slice(3) : pathname);
export const localeOf = (pathname: string): Locale => (pathname === "/ml" || pathname.startsWith("/ml/") ? "ml" : "en");

export const wa = (message: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
export const tel = `tel:${SITE.phoneE164}`;

/* WhatsApp messages, written in the visitor's language. */
export const MSG = {
  general: { en: "Hi ALBA MESS, I'd like to know more about your monthly meal plans.", ml: "ഹായ് ALBA MESS, നിങ്ങളുടെ മാസ മീൽ പ്ലാനുകളെക്കുറിച്ച് കൂടുതൽ അറിയണം." } as L,
  plan: (p: Plan, l: Locale) =>
    l === "ml"
      ? `ഹായ് ALBA MESS, ${p.name.ml} പ്ലാനിനെക്കുറിച്ച് (മാസം ${rupee(p.price)}) അറിയണം.`
      : `Hi ALBA MESS, I'd like to enquire about the ${p.name.en} plan (${rupee(p.price)}/month).`,
  area: (a: L, l: Locale) =>
    l === "ml" ? `ഹായ് ALBA MESS, ${a.ml}-ൽ മാസ മീൽ പ്ലാൻ ലഭ്യമാണോ?` : `Hi ALBA MESS, is the monthly meal plan available in ${a.en}?`,
  otherArea: { en: "Hi ALBA MESS, is the monthly meal plan available at my location? I'm in: ", ml: "ഹായ് ALBA MESS, എന്റെ സ്ഥലത്ത് മാസ മീൽ പ്ലാൻ ലഭ്യമാണോ? എന്റെ സ്ഥലം: " } as L,
};

/** Alt text for a meal's plate photo, written from the menu: "Monday lunch at ALBA MESS — Rice, Curry, …" */
export const plateAlt = (day: Day, meal: Meal, locale: Locale) => {
  const dishes = WEEKLY_MENU.find((w) => w.day === day)!.meals[meal].map((id) => DISHES[id][locale]).join(", ");
  return locale === "ml"
    ? `${DAY_NAME[day].ml} ${MEAL_NAME[meal].ml}, ALBA MESS — ${dishes}`
    : `${day} ${MEAL_NAME[meal].en.toLowerCase()} at ALBA MESS — ${dishes}`;
};

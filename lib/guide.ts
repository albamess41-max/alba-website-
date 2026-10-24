/* The dish guide, the per-day menu pages and the long FAQ — all derived from
   lib/content.ts. Dish descriptions say what a dish generally is in Kerala
   cooking; they make no claims about ALBA MESS's own recipes, ingredients or
   dietary suitability. "Where ALBA serves it" is always computed from
   WEEKLY_MENU, never typed by hand. Malayalam: proofread before launch. */
import {
  DAY_NAME, DAY_SHORT, DISHES, MEALS, MEAL_NAME, MEAL_TIMES, PLANS, SITE, WEEKLY_MENU,
  areaList, completePlan, completeSaving, rupee, separateTotal,
  type Day, type DishId, type L, type Locale,
} from "./content";
import { HEALTHY_FAQ } from "./healthy";

/* ---------- dish guide ---------- */

export type GroupId = "breads" | "curries" | "rice" | "specials";
export const GROUPS: { id: GroupId; name: L; lead: L }[] = [
  { id: "breads", name: { en: "Breads, pancakes and steamed dishes", ml: "പലഹാരങ്ങളും റൊട്ടികളും" },
    lead: { en: "The base of most ALBA breakfasts and dinners.", ml: "ALBA-യുടെ മിക്ക പ്രഭാതഭക്ഷണങ്ങളുടെയും അത്താഴങ്ങളുടെയും അടിസ്ഥാനം." } },
  { id: "curries", name: { en: "Curries and companions", ml: "കറികളും കൂട്ടുകളും" },
    lead: { en: "What goes alongside — each bread on the menu has its own partner.", ml: "ഓരോ പലഹാരത്തിനും മെനുവിൽ അതിന്റേതായ കൂട്ടുണ്ട്." } },
  { id: "rice", name: { en: "Rice", ml: "ചോറും റൈസും" },
    lead: { en: "From the everyday Kerala rice meal to ghee rice and egg fried rice.", ml: "ദിവസേനയുള്ള ഊണ് മുതൽ നെയ്ച്ചോറും എഗ്ഗ് ഫ്രൈഡ് റൈസും വരെ." } },
  { id: "specials", name: { en: "Fish, chicken and egg", ml: "മീൻ, ചിക്കൻ, മുട്ട" },
    lead: { en: "The day's special — the dish most people look for first.", ml: "ആ ദിവസത്തെ സ്പെഷ്യൽ — ആദ്യം നോക്കുന്ന വിഭവം." } },
];

export interface GuideEntry {
  slug: string;
  group: GroupId;
  name: L;
  /** the menu dish ids this entry covers (the rice meal covers several) */
  ids: DishId[];
  about: L;
}

export const GUIDE: GuideEntry[] = [
  // breads, pancakes and steamed dishes
  { slug: "idiyappam", group: "breads", name: DISHES.idiyappam, ids: ["idiyappam"],
    about: { en: "Also called string hoppers: rice-flour dough pressed into fine strands and steamed in small nests. Soft and light, it is usually eaten with a curry.",
      ml: "അരിമാവ് നൂലുപോലെ പിഴിഞ്ഞ് ചെറിയ കൂടുകളായി ആവിയിൽ വേവിക്കുന്ന പലഹാരം. മൃദുവും ലഘുവുമായ ഇടിയപ്പം സാധാരണയായി കറിയോടൊപ്പം കഴിക്കുന്നു." } },
  { slug: "appam", group: "breads", name: DISHES.appam, ids: ["appam"],
    about: { en: "A bowl-shaped pancake of fermented rice batter, traditionally made with coconut — lacy and crisp at the edges, soft and thick in the centre.",
      ml: "പുളിപ്പിച്ച അരിമാവിൽ, പരമ്പരാഗതമായി തേങ്ങ ചേർത്ത്, ചുട്ടെടുക്കുന്ന പലഹാരം — അരികുകൾ നേർത്ത് മൊരിഞ്ഞതും നടുവ് മൃദുവും." } },
  { slug: "puttu", group: "breads", name: DISHES.puttu, ids: ["puttu"],
    about: { en: "Coarse rice flour layered with grated coconut and steamed in a cylinder. One of Kerala's most familiar breakfasts, usually eaten with a curry made from pulses.",
      ml: "തരിയുള്ള അരിപ്പൊടിയും ചിരകിയ തേങ്ങയും അടുക്കുകളായി നിറച്ച് പുട്ടുകുറ്റിയിൽ ആവിയിൽ വേവിക്കുന്നത്. കേരളത്തിന്റെ ഏറ്റവും പരിചിതമായ പ്രഭാതഭക്ഷണങ്ങളിലൊന്ന്." } },
  { slug: "idli", group: "breads", name: DISHES.idli, ids: ["idli"],
    about: { en: "Soft, round cakes steamed from a fermented batter of rice and urad dal — one of South India's best-known breakfasts, classically served with sambar.",
      ml: "അരിയും ഉഴുന്നും ചേർത്ത പുളിപ്പിച്ച മാവ് ആവിയിൽ വേവിച്ചെടുക്കുന്ന മൃദുവായ പലഹാരം — സാമ്പാറിനൊപ്പം കഴിക്കുന്ന പ്രശസ്ത ദക്ഷിണേന്ത്യൻ പ്രഭാതഭക്ഷണം." } },
  { slug: "dosa", group: "breads", name: DISHES.dosa, ids: ["dosa"],
    about: { en: "A thin pancake of fermented rice and urad dal batter, spread on a hot griddle until golden.",
      ml: "അരിയും ഉഴുന്നും ചേർത്ത പുളിപ്പിച്ച മാവ് ചൂടുള്ള കല്ലിൽ നേർത്തായി പരത്തി ചുട്ടെടുക്കുന്ന പലഹാരം." } },
  { slug: "poori", group: "breads", name: DISHES.poori, ids: ["poori"],
    about: { en: "Small rounds of wheat dough deep-fried until they puff up — soft inside, crisp outside.",
      ml: "ഗോതമ്പ് മാവ് ചെറിയ വട്ടങ്ങളായി പരത്തി എണ്ണയിൽ പൊള്ളിച്ചെടുക്കുന്ന പലഹാരം." } },
  { slug: "chapatti", group: "breads", name: DISHES.chapatti, ids: ["chapatti"],
    about: { en: "Unleavened whole-wheat flatbread, rolled thin and cooked on a dry griddle.",
      ml: "ഗോതമ്പ് മാവ് നേർത്ത് പരത്തി കല്ലിൽ ചുട്ടെടുക്കുന്ന റൊട്ടി." } },
  { slug: "porotta", group: "breads", name: DISHES.porotta, ids: ["porotta"],
    about: { en: "Kerala's layered, flaky flatbread, usually made from maida (refined wheat flour), coiled and griddle-cooked so it pulls apart in soft layers.",
      ml: "സാധാരണയായി മൈദ കൊണ്ട് ഉണ്ടാക്കുന്ന, അടരുകളായി വിടരുന്ന കേരളത്തിന്റെ പ്രിയപ്പെട്ട പൊറോട്ട." } },

  // curries and companions
  { slug: "kadala-curry", group: "curries", name: DISHES.kadala, ids: ["kadala"],
    about: { en: "A curry of black chickpeas (kadala), cooked with onion and spices and often with coconut — a classic Kerala breakfast curry.",
      ml: "കറുത്ത കടല ഉള്ളിയും മസാലയും, പലപ്പോഴും തേങ്ങയും ചേർത്ത് വയ്ക്കുന്ന കറി — കേരളത്തിന്റെ പ്രശസ്തമായ പ്രഭാതക്കറി." } },
  { slug: "green-peas-curry", group: "curries", name: DISHES.greenPeas, ids: ["greenPeas"],
    about: { en: "Green peas in a gently spiced gravy — a common partner for appam and idiyappam.",
      ml: "മിതമായ മസാലയിൽ വയ്ക്കുന്ന ഗ്രീൻപീസ് കറി — അപ്പത്തിനും ഇടിയപ്പത്തിനും പതിവ് കൂട്ട്." } },
  { slug: "payar-curry", group: "curries", name: DISHES.payar, ids: ["payar"],
    about: { en: "Payar is the Malayalam word for pulses such as green gram; payar curry is a simple curry of them, often cooked with coconut, and a traditional partner for puttu.",
      ml: "ചെറുപയർ പോലുള്ള പയറുവർഗങ്ങൾ കൊണ്ട്, പലപ്പോഴും തേങ്ങ ചേർത്ത് വയ്ക്കുന്ന ലളിതമായ കറി — പുട്ടിന്റെ പരമ്പരാഗത കൂട്ട്." } },
  { slug: "sambar", group: "curries", name: DISHES.sambar, ids: ["sambar"],
    about: { en: "A stew of lentils and vegetables, soured with tamarind and flavoured with sambar spices.",
      ml: "പരിപ്പും പച്ചക്കറികളും പുളിയും സാമ്പാർ മസാലയും ചേർത്ത് വയ്ക്കുന്ന കറി." } },
  { slug: "chammanthi", group: "curries", name: DISHES.chammanthi, ids: ["chammanthi"],
    about: { en: "Kerala's coconut chutney: grated coconut ground with chilli and seasonings. It is served alongside dosa.",
      ml: "ചിരകിയ തേങ്ങ മുളകും മറ്റു ചേരുവകളും ചേർത്ത് അരച്ചെടുക്കുന്ന ചമ്മന്തി — ദോശയുടെ കൂട്ട്." } },
  { slug: "bhaji", group: "curries", name: DISHES.bhaji, ids: ["bhaji"],
    about: { en: "In Kerala, the curry served with poori is usually called bhaji — typically a soft, spiced potato curry.",
      ml: "കേരളത്തിൽ പൂരിക്കൊപ്പം വിളമ്പുന്ന കറിയെ സാധാരണയായി ബാജി എന്ന് വിളിക്കുന്നു — പൊതുവെ മസാല ചേർത്ത ഉരുളക്കിഴങ്ങ് കറി." } },
  { slug: "channa-masala", group: "curries", name: DISHES.channa, ids: ["channa"],
    about: { en: "White chickpeas (channa) simmered in a spiced onion-and-tomato gravy.",
      ml: "വെള്ളക്കടല ഉള്ളിയും തക്കാളിയും മസാലയും ചേർത്ത ഗ്രേവിയിൽ വേവിക്കുന്ന കറി." } },
  { slug: "vegetable-kuruma", group: "curries", name: DISHES.vegKuruma, ids: ["vegKuruma"],
    about: { en: "Mixed vegetables in a mild, creamy gravy, usually based on coconut — a well-known partner for appam.",
      ml: "സാധാരണയായി തേങ്ങ അരച്ച, മിതമായ എരിവുള്ള ഗ്രേവിയിൽ പച്ചക്കറികൾ — അപ്പത്തിന്റെ പ്രശസ്തമായ കൂട്ട്." } },

  // rice
  { slug: "kerala-rice-meal", group: "rice", name: { en: "Kerala rice meal", ml: "ഊണ്" }, ids: ["rice", "curry", "vegSides", "pickle", "salad"],
    about: { en: "The everyday Kerala lunch (oonu): rice with a curry, vegetable side dishes and pickle. At ALBA MESS the rice meal changes with the day's special.",
      ml: "കേരളത്തിന്റെ ദിവസേനയുള്ള ഉച്ചയൂണ്: ചോറും കറിയും പച്ചക്കറി വിഭവങ്ങളും അച്ചാറും. ALBA MESS-ൽ ഓരോ ദിവസത്തെയും സ്പെഷ്യലിനൊപ്പം ഊണ് മാറുന്നു." } },
  { slug: "ghee-rice", group: "rice", name: DISHES.gheeRice, ids: ["gheeRice"],
    about: { en: "Fragrant rice cooked with ghee and whole spices, often finished with fried onions, cashews and raisins.",
      ml: "നെയ്യും മസാലകളും ചേർത്ത് വേവിക്കുന്ന സുഗന്ധമുള്ള ചോറ്; പലപ്പോഴും വറുത്ത ഉള്ളിയും അണ്ടിപ്പരിപ്പും മുന്തിരിയും ചേർക്കുന്നു." } },
  { slug: "egg-fried-rice", group: "rice", name: DISHES.eggFriedRice, ids: ["eggFriedRice"],
    about: { en: "Rice stir-fried with scrambled egg, vegetables and seasonings.",
      ml: "മുട്ടയും പച്ചക്കറികളും ചേർത്ത് വറുത്തെടുക്കുന്ന റൈസ്." } },

  // fish, chicken and egg
  { slug: "fish-fry", group: "specials", name: DISHES.fishFry, ids: ["fishFry"],
    about: { en: "Fish coated in a chilli-and-spice paste and fried — one of the best-loved parts of a Kerala lunch.",
      ml: "മുളകും മസാലയും പുരട്ടി വറുത്തെടുക്കുന്ന മീൻ — കേരള ഊണിന്റെ ഏറ്റവും പ്രിയപ്പെട്ട ഭാഗങ്ങളിലൊന്ന്." } },
  { slug: "chicken-curry", group: "specials", name: DISHES.chickenCurry, ids: ["chickenCurry"],
    about: { en: "Chicken simmered in a spiced, onion-based gravy.",
      ml: "ഉള്ളിയും മസാലയും ചേർത്ത ഗ്രേവിയിൽ വേവിക്കുന്ന ചിക്കൻ." } },
  { slug: "chicken-roast", group: "specials", name: DISHES.chickenRoast, ids: ["chickenRoast"],
    about: { en: "In Kerala cooking a \"roast\" is a dry dish: the meat is cooked down with onions and spices until the masala is thick and clings to it.",
      ml: "കേരള പാചകത്തിൽ 'റോസ്റ്റ്' എന്നാൽ ഉള്ളിയും മസാലയും ചേർത്ത് കുറുകി ഇറച്ചിയിൽ പിടിക്കുന്നതുവരെ വരട്ടിയെടുക്കുന്ന വിഭവം." } },
  { slug: "egg-omelette", group: "specials", name: DISHES.eggOmelette, ids: ["eggOmelette"],
    about: { en: "An omelette, typically made with onion and green chilli, served as a side with the rice meal.",
      ml: "സാധാരണയായി ഉള്ളിയും പച്ചമുളകും ചേർത്ത ഓംലെറ്റ് — ഊണിനൊപ്പം." } },
  { slug: "egg-bhurji", group: "specials", name: DISHES.eggBhurji, ids: ["eggBhurji"],
    about: { en: "Spiced scrambled egg, cooked with onion and chilli.",
      ml: "ഉള്ളിയും മുളകും ചേർത്ത് ചിക്കിയെടുക്കുന്ന മുട്ട." } },
  { slug: "egg-curry", group: "specials", name: DISHES.eggCurry, ids: ["eggCurry"],
    about: { en: "Boiled eggs in a spiced onion-and-tomato gravy — a popular partner for porotta and appam.",
      ml: "പുഴുങ്ങിയ മുട്ട ഉള്ളിയും തക്കാളിയും മസാലയും ചേർത്ത ഗ്രേവിയിൽ — പൊറോട്ടയ്ക്കും അപ്പത്തിനും പ്രിയപ്പെട്ട കൂട്ട്." } },
];

export const guideFor = (id: DishId) => GUIDE.find((g) => g.ids.includes(id));

/** Every day + meal where a guide entry is on the menu, in week order. */
export const servedAt = (g: GuideEntry) =>
  WEEKLY_MENU.flatMap((w) => MEALS.filter((m) => w.meals[m].some((id) => g.ids.includes(id))).map((m) => ({ day: w.day, meal: m, dishes: w.meals[m] })));

/* ---------- day pages ---------- */

export const DAY_SLUG: Record<Day, string> = { Monday: "monday", Tuesday: "tuesday", Wednesday: "wednesday", Thursday: "thursday", Friday: "friday", Saturday: "saturday" };
export const dayFromSlug = (slug: string) => (Object.keys(DAY_SLUG) as Day[]).find((d) => DAY_SLUG[d] === slug);
export const dayPath = (day: Day) => `/menu/${DAY_SLUG[day]}`;

const GENERIC: DishId[] = ["rice", "curry", "vegSides", "pickle", "salad"];
const SPECIALS: DishId[] = ["fishFry", "chickenRoast", "eggOmelette", "eggBhurji"];
/** The dish that names a meal: its special if it has one, else the first dish that isn't rice/curry/sides/pickle. */
export const leadDish = (ids: DishId[]) => ids.find((id) => SPECIALS.includes(id)) ?? ids.find((id) => !GENERIC.includes(id)) ?? ids[0];
/** A dish name without the "(special)" tag, for use inside a sentence that already has brackets. */
const plain = (id: DishId, l: Locale) => DISHES[id][l].replace(/\s*\((special|സ്പെഷ്യൽ)\)/, "");

export const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
export const joinEn = (xs: string[]) => (xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1]);

/** A dish name without "Special" / "(special)" — for titles and one-line summaries. */
export const short = (id: DishId, l: Locale) => plain(id, l).replace(/^(Special |സ്പെഷ്യൽ )/, "").replace(/^./, (c) => c.toUpperCase());

/** The meal in a few words: "idiyappam with kadala curry", "a rice meal with fish fry". */
const brief = (ids: DishId[], l: Locale) => {
  const lead = leadDish(ids);
  if (ids.includes("rice")) return l === "ml" ? `ഊണ് (${short(lead, "ml")})` : `a rice meal with ${lower(short(lead, "en"))}`;
  const names = ids.map((id) => short(id, l));
  if (l === "ml") return names.join(", ");
  const [first, ...rest] = names.map(lower);
  return rest.length ? `${first} with ${joinEn(rest)}` : first;
};

/** One complete sentence for the meta description (kept under ~160 characters). */
export const dayDescription = (day: Day, l: Locale) => {
  const w = WEEKLY_MENU.find((x) => x.day === day)!;
  const [b, lu, d] = MEALS.map((m) => brief(w.meals[m], l));
  return l === "ml"
    ? `${DAY_NAME[day].ml} ALBA MESS-ൽ: രാവിലെ ${b}; ഉച്ചയ്ക്ക് ${lu}; രാത്രി ${d}. കൊച്ചിയിലെ മാസ മീൽ പ്ലാൻ.`
    : `${day} at ALBA MESS, Kochi: ${b} for breakfast, ${lu} for lunch and ${d} for dinner.`;
};

/** "idiyappam with kadala curry" / "rice with curry, two vegetable side dishes, special egg omelette and pickle" */
export const mealPhrase = (ids: DishId[], l: Locale) => {
  const names = ids.map((id) => DISHES[id][l]);
  if (l === "ml") return names.join(", ");
  const [first, ...rest] = names.map(lower);
  return rest.length ? `${first} with ${joinEn(rest)}` : first;
};

export const daySummary = (day: Day, l: Locale) => {
  const w = WEEKLY_MENU.find((x) => x.day === day)!;
  if (l === "ml")
    return `${DAY_NAME[day].ml} ALBA MESS-ൽ: പ്രഭാതഭക്ഷണത്തിന് ${mealPhrase(w.meals.Breakfast, "ml")}; ഉച്ചയ്ക്ക് ${mealPhrase(w.meals.Lunch, "ml")}; അത്താഴത്തിന് ${mealPhrase(w.meals.Dinner, "ml")}.`;
  return `On ${day}, ALBA MESS serves ${mealPhrase(w.meals.Breakfast, "en")} for breakfast, ${mealPhrase(w.meals.Lunch, "en")} for lunch, and ${mealPhrase(w.meals.Dinner, "en")} for dinner.`;
};

/** A short title naming the day's three lead dishes. */
export const dayTitle = (day: Day, l: Locale) => {
  const w = WEEKLY_MENU.find((x) => x.day === day)!;
  const leads = MEALS.map((m) => short(leadDish(w.meals[m]), l));
  return l === "ml" ? `${DAY_SHORT[day].ml} മെനു — ${leads.join(", ")}` : `${day} Menu — ${leads.join(", ")}`;
};

/* ---------- FAQ ---------- */

const daysWith = (pred: (id: DishId) => boolean, l: Locale) =>
  WEEKLY_MENU.flatMap((w) => MEALS.filter((m) => w.meals[m].some(pred)).map((m) =>
    l === "ml" ? `${DAY_NAME[w.day].ml} ${MEAL_NAME[m].ml} (${w.meals[m].filter(pred).map((id) => plain(id, "ml")).join(", ")})`
      : `${w.day} ${lower(MEAL_NAME[m].en)} (${w.meals[m].filter(pred).map((id) => lower(plain(id, "en"))).join(", ")})`));
const listOf = (xs: string[], l: Locale) => (l === "ml" ? xs.join("; ") : joinEn(xs));

export type FaqGroup = "plans" | "menu" | "enquiring" | "healthy";
export const FAQ_GROUPS: { id: FaqGroup; name: L }[] = [
  { id: "plans", name: { en: "Plans and prices", ml: "പ്ലാനുകളും വിലയും" } },
  { id: "menu", name: { en: "The menu", ml: "മെനു" } },
  { id: "enquiring", name: { en: "Areas and enquiring", ml: "സ്ഥലങ്ങളും അന്വേഷണവും" } },
  { id: "healthy", name: { en: "Healthy Meals", ml: "ഹെൽത്തി മീൽസ്" } },
];

const times = MEALS.filter((m) => MEAL_TIMES[m]);

const BASE_FAQ: { group: FaqGroup; q: L; a: L }[] = [
  // plans
  { group: "plans", q: { en: "How much does a Kerala meal plan cost?", ml: "കേരള മീൽ പ്ലാനിന് എത്ര രൂപയാണ്?" },
    a: { en: `Breakfast is ${rupee(PLANS[0].price)} a month, lunch ${rupee(PLANS[1].price)} a month and dinner ${rupee(PLANS[2].price)} a month. The complete plan — all three meals — is ${rupee(completePlan.price)} a month.`,
      ml: `പ്രഭാതഭക്ഷണത്തിന് മാസം ${rupee(PLANS[0].price)}, ഉച്ചഭക്ഷണത്തിന് ${rupee(PLANS[1].price)}, അത്താഴത്തിന് ${rupee(PLANS[2].price)}. മൂന്നു നേരവും ചേർന്ന സമ്പൂർണ്ണ പ്ലാനിന് മാസം ${rupee(completePlan.price)}.` } },
  { group: "plans", q: { en: "How much do I save with the complete plan?", ml: "സമ്പൂർണ്ണ പ്ലാനിൽ എത്ര ലാഭിക്കാം?" },
    a: { en: `Taken separately, breakfast, lunch and dinner add up to ${rupee(separateTotal)} a month. The complete plan is ${rupee(completePlan.price)}, which is ${rupee(completeSaving)} less.`,
      ml: `മൂന്നു നേരവും വെവ്വേറെ എടുത്താൽ മാസം ${rupee(separateTotal)}. സമ്പൂർണ്ണ പ്ലാൻ ${rupee(completePlan.price)} — ${rupee(completeSaving)} കുറവ്.` } },
  { group: "plans", q: { en: "Can I take just one meal a day?", ml: "ഒരു നേരം മാത്രം എടുക്കാമോ?" },
    a: { en: "Yes. Breakfast, lunch and dinner are each available as a monthly plan on their own, or all three together as the complete plan.",
      ml: "എടുക്കാം. പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം എന്നിവ ഓരോന്നും വെവ്വേറെ മാസ പ്ലാനായി ലഭ്യമാണ്; മൂന്നും ചേർന്നതാണ് സമ്പൂർണ്ണ പ്ലാൻ." } },
  { group: "plans", q: { en: "Are the prices per month or per meal?", ml: "വില മാസത്തേക്കാണോ ഓരോ നേരത്തേക്കാണോ?" },
    a: { en: "Per month. Each plan covers that meal Monday to Saturday.", ml: "മാസത്തേക്ക്. ഓരോ പ്ലാനിലും ആ നേരത്തെ ഭക്ഷണം തിങ്കൾ മുതൽ ശനി വരെ." } },
  { group: "plans", q: { en: "Can I pay or book on the website?", ml: "വെബ്സൈറ്റിൽ പണമടയ്ക്കാനോ ബുക്ക് ചെയ്യാനോ പറ്റുമോ?" },
    a: { en: `No — the website takes no payments or bookings. Send an enquiry on WhatsApp or call ${SITE.phoneDisplay}; the ALBA MESS team will reply to confirm your plan and how to pay.`,
      ml: `ഇല്ല — വെബ്സൈറ്റിൽ പണമടയ്ക്കലോ ബുക്കിംഗോ ഇല്ല. WhatsApp-ൽ അന്വേഷിക്കുകയോ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യൂ; പ്ലാനും പണമടയ്ക്കേണ്ട രീതിയും ALBA MESS ടീം അറിയിക്കും.` } },

  // menu
  { group: "menu", q: { en: "Which days are meals served?", ml: "ഏതൊക്കെ ദിവസങ്ങളിലാണ് ഭക്ഷണം?" },
    a: { en: "Monday to Saturday. There is no Sunday menu.", ml: "തിങ്കൾ മുതൽ ശനി വരെ. ഞായറാഴ്ച മെനു ഇല്ല." } },
  { group: "menu", q: { en: "What is for breakfast each day?", ml: "ഓരോ ദിവസവും പ്രഭാതഭക്ഷണം എന്താണ്?" },
    a: { en: WEEKLY_MENU.map((w) => `${w.day}: ${mealPhrase(w.meals.Breakfast, "en")}`).join(". ") + ".",
      ml: WEEKLY_MENU.map((w) => `${DAY_NAME[w.day].ml}: ${mealPhrase(w.meals.Breakfast, "ml")}`).join(". ") + "." } },
  { group: "menu", q: { en: "What is for dinner each day?", ml: "ഓരോ ദിവസവും അത്താഴം എന്താണ്?" },
    a: { en: WEEKLY_MENU.map((w) => `${w.day}: ${mealPhrase(w.meals.Dinner, "en")}`).join(". ") + ".",
      ml: WEEKLY_MENU.map((w) => `${DAY_NAME[w.day].ml}: ${mealPhrase(w.meals.Dinner, "ml")}`).join(". ") + "." } },
  { group: "menu", q: { en: "What comes with lunch?", ml: "ഉച്ചഭക്ഷണത്തിൽ എന്തൊക്കെയുണ്ട്?" },
    a: { en: "Most days lunch is a Kerala rice meal — rice with a curry, two vegetable side dishes and pickle, plus the day's special. Wednesday is ghee rice with a special chicken roast, and Friday is rice with chicken curry, salad and pickle.",
      ml: "മിക്ക ദിവസവും ഉച്ചയ്ക്ക് ഊണ് — ചോറ്, കറി, രണ്ട് പച്ചക്കറി വിഭവങ്ങൾ, അച്ചാർ, ഒപ്പം ആ ദിവസത്തെ സ്പെഷ്യൽ. ബുധനാഴ്ച നെയ്ച്ചോറും സ്പെഷ്യൽ ചിക്കൻ റോസ്റ്റും; വെള്ളിയാഴ്ച ചോറ്, ചിക്കൻ കറി, സാലഡ്, അച്ചാർ." } },
  { group: "menu", q: { en: "Which days have fish?", ml: "ഏതൊക്കെ ദിവസം മീനുണ്ട്?" },
    a: { en: `${listOf(daysWith((id) => id === "fishFry", "en"), "en")}.`,
      ml: `${listOf(daysWith((id) => id === "fishFry", "ml"), "ml")}.` } },
  { group: "menu", q: { en: "Which days have chicken?", ml: "ഏതൊക്കെ ദിവസം ചിക്കനുണ്ട്?" },
    a: { en: `${listOf(daysWith((id) => id === "chickenCurry" || id === "chickenRoast", "en"), "en")}.`,
      ml: `${listOf(daysWith((id) => id === "chickenCurry" || id === "chickenRoast", "ml"), "ml")}.` } },
  { group: "menu", q: { en: "Which meals include egg?", ml: "ഏതൊക്കെ നേരത്ത് മുട്ടയുണ്ട്?" },
    a: { en: `${listOf(daysWith((id) => DISHES[id].art === "egg" || id === "eggFriedRice", "en"), "en")}.`,
      ml: `${listOf(daysWith((id) => DISHES[id].art === "egg" || id === "eggFriedRice", "ml"), "ml")}.` } },
  { group: "menu", q: { en: "Is there a vegetarian plan?", ml: "വെജിറ്റേറിയൻ പ്ലാൻ ഉണ്ടോ?" },
    a: { en: "The Kerala menu has one set menu each day, and several of its meals include egg, fish or chicken. Healthy Meals are fully customisable — tell the ALBA MESS team your needs on WhatsApp and they will confirm what they can prepare.",
      ml: "കേരള മെനുവിൽ ഓരോ ദിവസത്തിനും ഒരു നിശ്ചിത മെനുവാണ്, പല നേരങ്ങളിലും മുട്ട, മീൻ അല്ലെങ്കിൽ ചിക്കൻ ഉണ്ട്. ഹെൽത്തി മീൽസ് പൂർണ്ണമായും നിങ്ങളുടെ ഇഷ്ടത്തിന് — ആവശ്യങ്ങൾ WhatsApp-ൽ ALBA MESS ടീമിനോട് പറയൂ; എന്ത് ഒരുക്കാനാകുമെന്ന് അവർ ഉറപ്പിക്കും." } },
  { group: "menu", q: { en: "What are the meal timings?", ml: "ഭക്ഷണ സമയം എപ്പോഴാണ്?" },
    a: times.length
      ? { en: times.map((m) => `${m}: from ${MEAL_TIMES[m]}`).join(". ") + ".", ml: times.map((m) => `${MEAL_NAME[m].ml}: ${MEAL_TIMES[m]} മുതൽ`).join(". ") + "." }
      : { en: `Meal timings aren't published on the website yet. Ask on WhatsApp or call ${SITE.phoneDisplay}.`, ml: `ഭക്ഷണ സമയം വെബ്സൈറ്റിൽ ഇതുവരെ നൽകിയിട്ടില്ല. WhatsApp-ൽ ചോദിക്കുകയോ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യൂ.` } },
  { group: "menu", q: { en: "Are the food photos on the website real?", ml: "വെബ്സൈറ്റിലെ ഭക്ഷണ ചിത്രങ്ങൾ യഥാർത്ഥമാണോ?" },
    a: { en: "The photos are illustrative. Your plate follows the weekly menu.", ml: "ചിത്രങ്ങൾ മാതൃകയ്ക്കുള്ളതാണ്. നിങ്ങളുടെ ഭക്ഷണം ആഴ്ചയിലെ മെനു പ്രകാരമായിരിക്കും." } },

  // enquiring
  { group: "enquiring", q: { en: "Which areas can I enquire from?", ml: "ഏതൊക്കെ സ്ഥലങ്ങളിൽ നിന്ന് അന്വേഷിക്കാം?" },
    a: { en: `${areaList("en")} in ${SITE.city.en}. Message ALBA MESS on WhatsApp to confirm service at your exact location.`,
      ml: `${SITE.city.ml}യിലെ ${areaList("ml")}. നിങ്ങളുടെ കൃത്യമായ സ്ഥലത്ത് സേവനമുണ്ടോ എന്ന് WhatsApp-ൽ ചോദിക്കൂ.` } },
  { group: "enquiring", q: { en: "My area isn't listed — can I still ask?", ml: "എന്റെ സ്ഥലം പട്ടികയിൽ ഇല്ല — ചോദിക്കാമോ?" },
    a: { en: "Yes. Send your location on WhatsApp and the team will tell you whether they can serve it.", ml: "ചോദിക്കാം. WhatsApp-ൽ നിങ്ങളുടെ സ്ഥലം അയയ്ക്കൂ; സേവനം സാധ്യമാണോ എന്ന് ടീം അറിയിക്കും." } },
  { group: "enquiring", q: { en: "How do I start a plan?", ml: "പ്ലാൻ എങ്ങനെ തുടങ്ങാം?" },
    a: { en: `Send an enquiry on WhatsApp or call ${SITE.phoneDisplay}. Tell the team the plan you want and your area; they will reply to confirm. An enquiry is not a booking until they confirm.`,
      ml: `WhatsApp-ൽ അന്വേഷണം അയയ്ക്കുകയോ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യൂ. വേണ്ട പ്ലാനും സ്ഥലവും പറയൂ; ടീം മറുപടി നൽകി ഉറപ്പിക്കും. അവർ ഉറപ്പിക്കുന്നതുവരെ അന്വേഷണം ബുക്കിംഗ് അല്ല.` } },
  { group: "enquiring", q: { en: "What is the ALBA MESS phone number?", ml: "ALBA MESS-ന്റെ ഫോൺ നമ്പർ എന്താണ്?" },
    a: { en: `${SITE.phoneDisplay} — for calls and WhatsApp.`, ml: `${SITE.phoneDisplay} — വിളിക്കാനും WhatsApp-നും.` } },
];


/* ---------- page copy ---------- */

export const GUIDE_TEXT = {
  en: {
    dishes: {
      eyebrow: "Dish guide · Kerala food in Kochi",
      title: ["Know your plate,", "dish by dish."],
      lead: "Every dish on the ALBA MESS weekly menu: what it is, and the days it's served. Descriptions explain each dish as it's generally made in Kerala — ask the team about specific ingredients.",
      jump: "Jump to",
      served: "On the ALBA menu",
      with: "with",
      note: "Food photos are illustrative. Your plate follows the weekly menu.",
    },
    faq: {
      eyebrow: "Questions · ALBA MESS",
      title: ["Questions,", "answered plainly."],
      lead: "Prices, the menu and how enquiring works. Every answer comes straight from the menu and plans on this site.",
      more: "Didn't find your question?",
      moreBody: "Ask the ALBA MESS team directly — they reply on WhatsApp.",
    },
    day: {
      eyebrow: (day: string) => `Weekly menu · ${day}`,
      title: (day: string) => [day, "at ALBA MESS"] as const,
      whatIs: "What's on the plate",
      guideLink: "More in the dish guide",
      week: "The rest of the week",
      prev: "Previous day",
      next: "Next day",
      allDays: "All six days",
      planFor: (meal: string) => `${meal} plan`,
      note: "Photos are illustrative — your plate follows the menu. Please confirm availability with ALBA MESS.",
      dayPages: "Each day, its own page",
      dayPagesLead: "Open a day for its three meals and what each dish is.",
    },
    nav: { dishes: "Dish Guide", faq: "Questions" },
  },
  ml: {
    dishes: {
      eyebrow: "വിഭവങ്ങൾ · കൊച്ചിയിലെ കേരള ഭക്ഷണം",
      title: ["പ്ലേറ്റിൽ എന്താണ്,", "ഓരോ വിഭവവും."],
      lead: "ALBA MESS ആഴ്ച മെനുവിലെ എല്ലാ വിഭവങ്ങളും: എന്താണ്, ഏതൊക്കെ ദിവസം വിളമ്പുന്നു. വിവരണങ്ങൾ കേരളത്തിൽ പൊതുവെ ഉണ്ടാക്കുന്ന രീതിയാണ് — കൃത്യമായ ചേരുവകൾ ടീമിനോട് ചോദിക്കൂ.",
      jump: "നേരെ പോകാം",
      served: "ALBA മെനുവിൽ",
      with: "ഒപ്പം",
      note: "ഭക്ഷണ ചിത്രങ്ങൾ മാതൃകയ്ക്കുള്ളതാണ്. നിങ്ങളുടെ ഭക്ഷണം ആഴ്ചയിലെ മെനു പ്രകാരമായിരിക്കും.",
    },
    faq: {
      eyebrow: "ചോദ്യങ്ങൾ · ALBA MESS",
      title: ["ചോദ്യങ്ങൾ,", "ലളിതമായ ഉത്തരങ്ങൾ."],
      lead: "വില, മെനു, അന്വേഷണ രീതി. ഓരോ ഉത്തരവും ഈ സൈറ്റിലെ മെനുവിൽ നിന്നും പ്ലാനുകളിൽ നിന്നും നേരിട്ട്.",
      more: "നിങ്ങളുടെ ചോദ്യം ഇവിടെ ഇല്ലേ?",
      moreBody: "ALBA MESS ടീമിനോട് നേരിട്ട് ചോദിക്കൂ — WhatsApp-ൽ മറുപടി നൽകും.",
    },
    day: {
      eyebrow: (day: string) => `ആഴ്ചയിലെ മെനു · ${day}`,
      title: (day: string) => [day, "ALBA MESS-ൽ"] as const,
      whatIs: "പ്ലേറ്റിൽ എന്തൊക്കെ",
      guideLink: "വിഭവങ്ങളെക്കുറിച്ച് കൂടുതൽ",
      week: "ആഴ്ചയിലെ മറ്റു ദിവസങ്ങൾ",
      prev: "മുൻ ദിവസം",
      next: "അടുത്ത ദിവസം",
      allDays: "ആറു ദിവസവും",
      planFor: (meal: string) => `${meal} പ്ലാൻ`,
      note: "ചിത്രങ്ങൾ മാതൃകയ്ക്കുള്ളതാണ് — ഭക്ഷണം മെനു പ്രകാരം. ലഭ്യത ALBA MESS-നോട് ഉറപ്പാക്കൂ.",
      dayPages: "ഓരോ ദിവസത്തിനും ഒരു പേജ്",
      dayPagesLead: "മൂന്നു നേരത്തെ ഭക്ഷണവും ഓരോ വിഭവവും എന്താണെന്നും കാണാൻ ഒരു ദിവസം തുറക്കൂ.",
    },
    nav: { dishes: "വിഭവങ്ങൾ", faq: "ചോദ്യങ്ങൾ" },
  },
};

/** Every question on the FAQ page: the Kerala-menu questions, then Healthy Meals. */
export const LONG_FAQ: { group: FaqGroup; q: L; a: L }[] = [...BASE_FAQ, ...HEALTHY_FAQ.map((f) => ({ group: "healthy" as const, ...f }))];

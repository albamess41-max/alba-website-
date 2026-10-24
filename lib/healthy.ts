/* ALBA MESS Healthy Meals — the second line, with the same weight as the
   Kerala menu. Facts come from the owner's Healthy Meals poster and answers:
   three meals, Monday to Saturday, fully customisable, and a price that depends
   on the plan each customer builds (so no figure is shown anywhere — the team
   quotes on WhatsApp). No calorie numbers, nutrition claims, vegetarian or
   allergen statements are made: those are for the team to confirm.
   Photos are illustrative: AI-generated in Figma ("ALBA — healthy meals") from the
   dishes on the owner's poster; replace with real photos when available. Malayalam: proofread. */
import { SITE, type L, type Locale, type Meal } from "./content";

export const HEALTHY = {
  name: { en: "Healthy Meals", ml: "ഹെൽത്തി മീൽസ്" } as L,
  words: { en: ["Fresh", "Nutritious", "Delicious"], ml: ["ഫ്രഷ്", "പോഷകസമൃദ്ധം", "രുചികരം"] },
  slogan: { en: "Eat healthy, live better", ml: "ആരോഗ്യത്തോടെ കഴിക്കൂ, നന്നായി ജീവിക്കൂ" } as L,
  days: { en: "Monday to Saturday", ml: "തിങ്കൾ മുതൽ ശനി വരെ" } as L,
  price: { en: "Price depends on the plan you build", ml: "വില നിങ്ങൾ ഒരുക്കുന്ന പ്ലാൻ അനുസരിച്ച്" } as L,
};

export interface HealthyMeal { meal: Meal; name: L; line: L; img: string; /** round, transparent view for the hero table */ plate: string }
export const HEALTHY_MEALS: HealthyMeal[] = [
  { meal: "Breakfast", name: { en: "Overnight Oats", ml: "ഓവർനൈറ്റ് ഓട്സ്" }, line: { en: "Creamy. Fresh. Full of goodness.", ml: "ക്രീമിയും ഫ്രഷും, നന്മ നിറഞ്ഞതും." }, img: "/healthy/card-oats.webp", plate: "/healthy/plate-oats.webp" },
  { meal: "Lunch", name: { en: "Rice + Chicken Salad", ml: "റൈസ് + ചിക്കൻ സാലഡ്" }, line: { en: "Wholesome rice, tender chicken, fresh greens.", ml: "ചോറ്, മൃദുവായ ചിക്കൻ, ഫ്രഷ് ഇലക്കറികൾ." }, img: "/healthy/card-bowl.webp", plate: "/healthy/plate-bowl.webp" },
  { meal: "Dinner", name: { en: "Healthy Dinner Set", ml: "ഹെൽത്തി ഡിന്നർ സെറ്റ്" }, line: { en: "Light, balanced, satisfying.", ml: "ലഘുവും സന്തുലിതവും തൃപ്തികരവും." }, img: "/healthy/card-dinner.webp", plate: "/healthy/plate-dinner.webp" },
];

export type CustomKey = "calories" | "protein" | "carbs" | "veggies" | "yourWay";
/** The five ways a healthy plan can be customised (from the poster). */
export const CUSTOM: { key: CustomKey; name: L; hint: L; choices?: L[] }[] = [
  { key: "calories", name: { en: "Choose your calories", ml: "കലോറി തിരഞ്ഞെടുക്കൂ" }, hint: { en: "How filling each meal should be", ml: "ഓരോ നേരവും എത്ര വയറുനിറയണം" },
    choices: [{ en: "Lighter", ml: "കുറച്ച്" }, { en: "Regular", ml: "സാധാരണ" }, { en: "More filling", ml: "കൂടുതൽ" }] },
  { key: "protein", name: { en: "Pick your protein", ml: "പ്രോട്ടീൻ തിരഞ്ഞെടുക്കൂ" }, hint: { en: "Tell us the protein you'd like", ml: "വേണ്ട പ്രോട്ടീൻ പറയൂ" } },
  { key: "carbs", name: { en: "Select your carbs", ml: "കാർബ്സ് തിരഞ്ഞെടുക്കൂ" }, hint: { en: "How much rice, grains or bread", ml: "ചോറ്, ധാന്യം, റൊട്ടി എത്ര വേണം" },
    choices: [{ en: "Less", ml: "കുറവ്" }, { en: "Regular", ml: "സാധാരണ" }, { en: "More", ml: "കൂടുതൽ" }] },
  { key: "veggies", name: { en: "Add your veggies", ml: "പച്ചക്കറികൾ ചേർക്കൂ" }, hint: { en: "How many vegetables on the plate", ml: "പ്ലേറ്റിൽ എത്ര പച്ചക്കറി" },
    choices: [{ en: "Regular", ml: "സാധാരണ" }, { en: "Extra veggies", ml: "കൂടുതൽ പച്ചക്കറി" }] },
  { key: "yourWay", name: { en: "Make it your way", ml: "നിങ്ങളുടെ രീതിയിൽ" }, hint: { en: "Anything else — likes, dislikes, timing", ml: "മറ്റെന്തും — ഇഷ്ടങ്ങൾ, ഇഷ്ടമില്ലാത്തവ" } },
];

export const HEALTHY_TEXT = {
  en: {
    eyebrow: "Healthy Meals · Fully customisable",
    title: ["Healthy meals,", "made your way."],
    lead: "Fresh, nutritious and delicious — breakfast, lunch and dinner from ALBA MESS, Monday to Saturday in Kochi. Every plan is built around you.",
    mealsTitle: "Three meals a day",
    customTitle: "Everything customisable",
    customLead: "Tell us how you want each meal. The ALBA MESS team builds the plan with you and confirms it.",
    builderTitle: ["Build your", "healthy plan"],
    builderLead: "Pick the meals you want and how you'd like them. We'll turn it into a WhatsApp message for the team.",
    whichMeals: "Which meals?",
    optional: "optional",
    typeHere: "Type here",
    send: "Send my plan on WhatsApp",
    notOrder: "This is a request, not a confirmed order. The team replies with your plan and its price.",
    priceNote: "There's no fixed price: it depends on the meals and choices in your plan. The team tells you the price on WhatsApp.",
    pickMeal: "Choose at least one meal",
    twoWays: ["Two ways", "to eat with ALBA"],
    twoWaysLead: "The Kerala weekly menu, or healthy meals built around you — both Monday to Saturday.",
    keralaName: "Kerala Meals",
    keralaLine: "A set Kerala breakfast, lunch and dinner for every day of the week.",
    keralaCta: "See the weekly menu",
    healthyCta: "Build a healthy plan",
    photos: "Photos are illustrative.",
    faqTitle: "Healthy meals: questions",
    priced: "Customised · priced to your plan",
  },
  ml: {
    eyebrow: "ഹെൽത്തി മീൽസ് · പൂർണ്ണമായും നിങ്ങളുടെ ഇഷ്ടത്തിന്",
    title: ["ഹെൽത്തി മീൽസ്,", "നിങ്ങളുടെ രീതിയിൽ."],
    lead: "ഫ്രഷ്, പോഷകസമൃദ്ധം, രുചികരം — ALBA MESS-ന്റെ പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം, കൊച്ചിയിൽ തിങ്കൾ മുതൽ ശനി വരെ. ഓരോ പ്ലാനും നിങ്ങൾക്കായി ഒരുക്കുന്നു.",
    mealsTitle: "ദിവസം മൂന്നു നേരം",
    customTitle: "എല്ലാം നിങ്ങളുടെ ഇഷ്ടത്തിന്",
    customLead: "ഓരോ നേരവും എങ്ങനെ വേണമെന്ന് പറയൂ. ALBA MESS ടീം നിങ്ങളോടൊപ്പം പ്ലാൻ ഒരുക്കി ഉറപ്പിക്കും.",
    builderTitle: ["നിങ്ങളുടെ", "ഹെൽത്തി പ്ലാൻ"],
    builderLead: "വേണ്ട നേരങ്ങളും അവ എങ്ങനെ വേണമെന്നും തിരഞ്ഞെടുക്കൂ. ടീമിനുള്ള WhatsApp മെസേജായി ഞങ്ങൾ മാറ്റാം.",
    whichMeals: "ഏതൊക്കെ നേരം?",
    optional: "ഐച്ഛികം",
    typeHere: "ഇവിടെ എഴുതൂ",
    send: "എന്റെ പ്ലാൻ WhatsApp-ൽ അയയ്ക്കൂ",
    notOrder: "ഇത് ഒരു അഭ്യർത്ഥനയാണ്, ഉറപ്പിച്ച ഓർഡർ അല്ല. ടീം നിങ്ങളുടെ പ്ലാനും വിലയും അറിയിക്കും.",
    priceNote: "നിശ്ചിത വിലയില്ല: നിങ്ങളുടെ പ്ലാനിലെ നേരങ്ങളും തിരഞ്ഞെടുപ്പുകളും അനുസരിച്ചാണ്. വില ടീം WhatsApp-ൽ അറിയിക്കും.",
    pickMeal: "കുറഞ്ഞത് ഒരു നേരം തിരഞ്ഞെടുക്കൂ",
    twoWays: ["ALBA-യിൽ", "രണ്ടു വഴികൾ"],
    twoWaysLead: "കേരള ആഴ്ച മെനു, അല്ലെങ്കിൽ നിങ്ങൾക്കായി ഒരുക്കുന്ന ഹെൽത്തി മീൽസ് — രണ്ടും തിങ്കൾ മുതൽ ശനി വരെ.",
    keralaName: "കേരള ഭക്ഷണം",
    keralaLine: "ആഴ്ചയിലെ ഓരോ ദിവസത്തിനും നിശ്ചിത കേരള പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം.",
    keralaCta: "ആഴ്ചയിലെ മെനു കാണാം",
    healthyCta: "ഹെൽത്തി പ്ലാൻ ഒരുക്കൂ",
    photos: "ചിത്രങ്ങൾ മാതൃകയ്ക്കുള്ളതാണ്.",
    faqTitle: "ഹെൽത്തി മീൽസ്: ചോദ്യങ്ങൾ",
    priced: "നിങ്ങളുടെ ഇഷ്ടത്തിന് · വില പ്ലാൻ അനുസരിച്ച്",
  },
};

/** Questions about the healthy line — answered only from confirmed facts. */
export const HEALTHY_FAQ: { q: L; a: L }[] = [
  { q: { en: "What are ALBA MESS Healthy Meals?", ml: "ALBA MESS ഹെൽത്തി മീൽസ് എന്താണ്?" },
    a: { en: "A second line alongside the Kerala menu: overnight oats in the morning, rice with chicken salad at lunch and a healthy dinner set in the evening — each customised to you, Monday to Saturday.",
      ml: "കേരള മെനുവിനൊപ്പമുള്ള രണ്ടാമത്തെ നിര: രാവിലെ ഓവർനൈറ്റ് ഓട്സ്, ഉച്ചയ്ക്ക് റൈസും ചിക്കൻ സാലഡും, വൈകുന്നേരം ഹെൽത്തി ഡിന്നർ സെറ്റ് — ഓരോന്നും നിങ്ങൾക്കായി, തിങ്കൾ മുതൽ ശനി വരെ." } },
  { q: { en: "How much does a healthy meal plan cost?", ml: "ഹെൽത്തി മീൽ പ്ലാനിന് എത്രയാണ്?" },
    a: { en: `There is no fixed price — it depends on the meals and choices in your plan. Build your plan and send it on WhatsApp, or call ${SITE.phoneDisplay}; the team will tell you the price.`,
      ml: `നിശ്ചിത വിലയില്ല — പ്ലാനിലെ നേരങ്ങളും തിരഞ്ഞെടുപ്പുകളും അനുസരിച്ചാണ്. പ്ലാൻ ഒരുക്കി WhatsApp-ൽ അയയ്ക്കുകയോ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യൂ; വില ടീം അറിയിക്കും.` } },
  { q: { en: "What can I customise?", ml: "എന്തൊക്കെ മാറ്റാം?" },
    a: { en: "Everything: your calories, your protein, your carbs, your veggies — and anything else, your way. The team confirms what they can prepare for you.",
      ml: "എല്ലാം: കലോറി, പ്രോട്ടീൻ, കാർബ്സ്, പച്ചക്കറികൾ — പിന്നെ നിങ്ങളുടെ രീതിയിൽ മറ്റെന്തും. എന്തൊക്കെ ഒരുക്കാനാകുമെന്ന് ടീം ഉറപ്പിക്കും." } },
  { q: { en: "Which days are healthy meals served?", ml: "ഹെൽത്തി മീൽസ് ഏതൊക്കെ ദിവസം?" },
    a: { en: "Monday to Saturday.", ml: "തിങ്കൾ മുതൽ ശനി വരെ." } },
  { q: { en: "Is there a vegetarian option, and what about allergies?", ml: "വെജിറ്റേറിയൻ ഉണ്ടോ? അലർജിയുള്ളവർക്ക്?" },
    a: { en: "Tell the team your needs when you build your plan — they will confirm what they can prepare. The website makes no dietary or allergen claims.",
      ml: "പ്ലാൻ ഒരുക്കുമ്പോൾ നിങ്ങളുടെ ആവശ്യങ്ങൾ ടീമിനോട് പറയൂ — എന്ത് ഒരുക്കാനാകുമെന്ന് അവർ ഉറപ്പിക്കും. വെബ്സൈറ്റ് ഭക്ഷണക്രമമോ അലർജിയോ സംബന്ധിച്ച് ഉറപ്പുകൾ നൽകുന്നില്ല." } },
];

/** The WhatsApp message the builder writes. */
export function healthyMessage(l: Locale, meals: Meal[], picks: Partial<Record<CustomKey, string>>) {
  const mealName = (m: Meal) => HEALTHY_MEALS.find((x) => x.meal === m)!.name[l];
  const lines = CUSTOM.filter((c) => picks[c.key]?.trim()).map((c) => `• ${c.name[l]}: ${picks[c.key]!.trim()}`);
  return l === "ml"
    ? [`ഹായ് ALBA MESS, എനിക്ക് ഒരു ഹെൽത്തി മീൽ പ്ലാൻ വേണം (തിങ്കൾ–ശനി).`, `നേരങ്ങൾ: ${meals.map(mealName).join(", ")}`, ...lines, `വിലയും ലഭ്യതയും അറിയിക്കാമോ?`].join("\n")
    : [`Hi ALBA MESS, I'd like a Healthy Meals plan (Monday to Saturday).`, `Meals: ${meals.map(mealName).join(", ")}`, ...lines, `Could you tell me the price and availability?`].join("\n");
}

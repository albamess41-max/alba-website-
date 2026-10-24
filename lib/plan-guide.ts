/* Per-plan pages and the "How it works" page — every price, day and dish
   computed from lib/content.ts. Nothing here promises delivery, timings or a
   payment method; those are left for the ALBA MESS team to confirm.
   Malayalam: proofread before launch. */
import { DAY_NAME, MEAL_NAME, PLANS, SITE, WEEKLY_MENU, areaList, completePlan, completeSaving, rupee, separateTotal, type Locale, type Plan } from "./content";
import { joinEn, leadDish, lower, mealPhrase, short } from "./guide";

export const planPath = (id: string) => `/meal-plans/${id}`;
export const planById = (id: string) => PLANS.find((p) => p.id === id);
export const PLAN_IDS = PLANS.map((p) => p.id);

export const planName = (p: Plan, l: Locale) =>
  l === "ml" ? `${p.name.ml} പ്ലാൻ` : p.complete ? "Complete plan" : `${p.name.en} plan`;

export const planTitle = (p: Plan, l: Locale) =>
  l === "ml"
    ? `${planName(p, l)} — മാസം ${rupee(p.price)}, കൊച്ചി`
    : p.complete ? `Complete Meal Plan in Kochi — ${rupee(p.price)}/month` : `Monthly ${p.name.en} Plan in Kochi — ${rupee(p.price)}/month`;

export const planDescription = (p: Plan, l: Locale) => {
  if (p.complete)
    return l === "ml"
      ? `പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം — തിങ്കൾ മുതൽ ശനി വരെ, മാസം ${rupee(p.price)}. വെവ്വേറെ എടുക്കുന്നതിനേക്കാൾ ${rupee(completeSaving)} കുറവ്.`
      : `Breakfast, lunch and dinner from ALBA MESS, Monday to Saturday, for ${rupee(p.price)} a month — ${rupee(completeSaving)} less than taking the three separately.`;
  const m = p.meals[0];
  const leads = WEEKLY_MENU.map((w) => short(leadDish(w.meals[m]), l)).filter((v, i, a) => a.indexOf(v) === i);
  return l === "ml"
    ? `ALBA MESS ${MEAL_NAME[m].ml} പ്ലാൻ, മാസം ${rupee(p.price)}, തിങ്കൾ മുതൽ ശനി വരെ: ${leads.slice(0, 4).join(", ")} എന്നിവയും മറ്റും.`
    : `ALBA MESS ${lower(MEAL_NAME[m].en)} plan, ${rupee(p.price)} a month, Monday to Saturday in Kochi: ${leads.slice(0, 4).map(lower).join(", ")} and more.`;
};

/** Questions specific to one plan — every answer computed from PLANS and WEEKLY_MENU. */
export const planFaq = (p: Plan, l: Locale): { q: string; a: string }[] => {
  const start = l === "ml"
    ? `WhatsApp-ൽ അന്വേഷിക്കുകയോ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യൂ. ALBA MESS ടീം മറുപടി നൽകി ഉറപ്പിക്കും — അതുവരെ അന്വേഷണം ബുക്കിംഗ് അല്ല.`
    : `Send an enquiry on WhatsApp or call ${SITE.phoneDisplay}. The ALBA MESS team will reply to confirm — an enquiry is not a booking until they do.`;
  if (p.complete)
    return l === "ml"
      ? [
          { q: "സമ്പൂർണ്ണ പ്ലാനിൽ എന്തൊക്കെയുണ്ട്?", a: "തിങ്കൾ മുതൽ ശനി വരെ എല്ലാ ദിവസവും പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം — ആഴ്ചയിൽ 18 നേരം, ആഴ്ചയിലെ മെനു പ്രകാരം." },
          { q: "സമ്പൂർണ്ണ പ്ലാനിന് എത്രയാണ്?", a: `മാസം ${rupee(p.price)}. മൂന്നു നേരവും വെവ്വേറെ എടുത്താൽ ${rupee(separateTotal)} — സമ്പൂർണ്ണ പ്ലാനിൽ ${rupee(completeSaving)} കുറവ്.` },
          { q: "ഞായറാഴ്ച ഭക്ഷണമുണ്ടോ?", a: "ഇല്ല. തിങ്കൾ മുതൽ ശനി വരെയാണ്; ഞായറാഴ്ച മെനു ഇല്ല." },
          { q: "സമ്പൂർണ്ണ പ്ലാൻ എങ്ങനെ തുടങ്ങാം?", a: start },
        ]
      : [
          { q: "What does the complete plan include?", a: "Breakfast, lunch and dinner every day from Monday to Saturday — 18 meals a week, following the weekly menu." },
          { q: "How much is the complete plan?", a: `${rupee(p.price)} a month. Taken separately the three meals add up to ${rupee(separateTotal)}, so the complete plan is ${rupee(completeSaving)} less.` },
          { q: "Is there food on Sunday?", a: "No. The plan covers Monday to Saturday; there is no Sunday menu." },
          { q: "How do I start the complete plan?", a: start },
        ];
  const m = p.meals[0];
  const others = PLANS.filter((x) => !x.complete && x.id !== p.id);
  const week = WEEKLY_MENU.map((w) => (l === "ml" ? `${DAY_NAME[w.day].ml}: ${mealPhrase(w.meals[m], "ml")}` : `${w.day}: ${mealPhrase(w.meals[m], "en")}`)).join(". ") + ".";
  return l === "ml"
    ? [
        { q: `${MEAL_NAME[m].ml} പ്ലാനിൽ ഓരോ ദിവസവും എന്താണ്?`, a: week },
        { q: `${MEAL_NAME[m].ml} പ്ലാനിന് എത്രയാണ്?`, a: `മാസം ${rupee(p.price)}, തിങ്കൾ മുതൽ ശനി വരെ.` },
        { q: "മറ്റു നേരങ്ങളും എടുക്കാമോ?", a: `${others.map((x) => `${x.name.ml} (മാസം ${rupee(x.price)})`).join(", ")} എന്നിവയും വെവ്വേറെ പ്ലാനുകളായി ലഭ്യമാണ്; മൂന്നും ചേർന്ന സമ്പൂർണ്ണ പ്ലാൻ മാസം ${rupee(completePlan.price)}.` },
        { q: `${MEAL_NAME[m].ml} പ്ലാൻ എങ്ങനെ തുടങ്ങാം?`, a: start },
      ]
    : [
        { q: `What is in the ${lower(MEAL_NAME[m].en)} plan each day?`, a: week },
        { q: `How much is the ${lower(MEAL_NAME[m].en)} plan?`, a: `${rupee(p.price)} a month, covering ${lower(MEAL_NAME[m].en)} from Monday to Saturday.` },
        { q: "Can I take other meals too?", a: `${joinEn(others.map((x) => `${lower(x.name.en)} (${rupee(x.price)} a month)`)).replace(/^./, (c) => c.toUpperCase())} are available as their own plans, or take all three as the complete plan for ${rupee(completePlan.price)} a month.` },
        { q: `How do I start the ${lower(MEAL_NAME[m].en)} plan?`, a: start },
      ];
};

export const PLAN_TEXT = {
  en: { eyebrow: "Monthly plan", week: "Your week on this plan", perMonth: "a month", covers: "Monday to Saturday", others: "Other plans", questions: "Questions about this plan", allPlans: "Compare all plans", details: "Plan details", howLink: "How it works" },
  ml: { eyebrow: "മാസ പ്ലാൻ", week: "ഈ പ്ലാനിൽ നിങ്ങളുടെ ആഴ്ച", perMonth: "മാസം", covers: "തിങ്കൾ മുതൽ ശനി വരെ", others: "മറ്റു പ്ലാനുകൾ", questions: "ഈ പ്ലാനിനെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ", allPlans: "എല്ലാ പ്ലാനുകളും താരതമ്യം ചെയ്യൂ", details: "പ്ലാൻ വിവരങ്ങൾ", howLink: "എങ്ങനെ" },
};

/* ---------- how it works ---------- */

export const HOW = {
  en: {
    eyebrow: "How it works · Monthly meal plans in Kochi",
    title: ["Simple from", "the first message."],
    lead: "What a mess plan is, how to start one with ALBA MESS, and what to ask before you begin.",
    whatTitle: "What is a mess plan?",
    what: [
      "In Kerala, a mess is a place that serves simple, home-style meals on a regular basis. Instead of paying meal by meal, you take a monthly plan for the meals you want.",
      `ALBA MESS has one set menu for each day, Monday to Saturday — a Kerala breakfast, lunch and dinner. You can take any one meal as a plan, or all three as the complete plan for ${rupee(completePlan.price)} a month.`,
    ],
    stepsTitle: "Starting a plan, step by step",
    steps: [
      { name: "Look at the weekly menu", text: "See what is served each day — six breakfasts, six lunches and six dinners." },
      { name: "Choose your meals", text: `Breakfast ${rupee(PLANS[0].price)}, lunch ${rupee(PLANS[1].price)} or dinner ${rupee(PLANS[2].price)} a month — or all three for ${rupee(completePlan.price)}.` },
      { name: "Send an enquiry", text: `Message ALBA MESS on WhatsApp or call ${SITE.phoneDisplay}. Mention the plan, your area and when you would like to start.` },
      { name: "Wait for the team to confirm", text: "The ALBA MESS team replies to confirm your plan. Until they do, an enquiry is not a booking — the website takes no payments." },
    ],
    msgTitle: "What to put in your message",
    msg: ["The plan you want: breakfast, lunch, dinner or complete", "Your area or location", "The day you would like to start", "Any question about the menu"],
    fixedTitle: "Fixed on the website",
    fixed: [`Prices: ${PLANS.map((p) => `${p.name.en} ${rupee(p.price)}`).join(", ")} a month`, "The weekly menu, Monday to Saturday", "No Sunday menu", `Areas: ${areaList("en")}`],
    askTitle: "Ask the team",
    ask: ["Meal timings", "Whether they serve your exact location", "How to pay", "Anything about ingredients or your needs"],
    cta: "Start with a WhatsApp message",
  },
  ml: {
    eyebrow: "എങ്ങനെ · കൊച്ചിയിലെ മാസ മീൽ പ്ലാനുകൾ",
    title: ["ആദ്യ മെസേജ്", "മുതൽ ലളിതം."],
    lead: "മെസ്സ് പ്ലാൻ എന്താണ്, ALBA MESS-ൽ എങ്ങനെ തുടങ്ങാം, തുടങ്ങും മുമ്പ് എന്തൊക്കെ ചോദിക്കണം.",
    whatTitle: "മെസ്സ് പ്ലാൻ എന്നാൽ?",
    what: [
      "കേരളത്തിൽ മെസ്സ് എന്നാൽ വീട്ടുരുചിയുള്ള ലളിതമായ ഭക്ഷണം പതിവായി നൽകുന്ന ഇടം. ഓരോ നേരത്തിനും പണം നൽകുന്നതിനു പകരം, വേണ്ട നേരങ്ങൾക്ക് ഒരു മാസ പ്ലാൻ എടുക്കാം.",
      `ALBA MESS-ൽ തിങ്കൾ മുതൽ ശനി വരെ ഓരോ ദിവസത്തിനും ഒരു നിശ്ചിത മെനു — കേരള പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം. ഏതെങ്കിലും ഒരു നേരം പ്ലാനായി എടുക്കാം, അല്ലെങ്കിൽ മൂന്നും ചേർന്ന സമ്പൂർണ്ണ പ്ലാൻ മാസം ${rupee(completePlan.price)}.`,
    ],
    stepsTitle: "പ്ലാൻ തുടങ്ങാൻ, ഘട്ടം ഘട്ടമായി",
    steps: [
      { name: "ആഴ്ചയിലെ മെനു നോക്കൂ", text: "ഓരോ ദിവസവും എന്താണെന്ന് കാണാം — ആറ് പ്രഭാതഭക്ഷണം, ആറ് ഉച്ചഭക്ഷണം, ആറ് അത്താഴം." },
      { name: "വേണ്ട നേരങ്ങൾ തിരഞ്ഞെടുക്കൂ", text: `പ്രഭാതഭക്ഷണം ${rupee(PLANS[0].price)}, ഉച്ചഭക്ഷണം ${rupee(PLANS[1].price)}, അത്താഴം ${rupee(PLANS[2].price)} മാസം — അല്ലെങ്കിൽ മൂന്നും ${rupee(completePlan.price)}.` },
      { name: "അന്വേഷണം അയയ്ക്കൂ", text: `WhatsApp-ൽ മെസേജ് ചെയ്യുകയോ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യൂ. പ്ലാൻ, സ്ഥലം, തുടങ്ങേണ്ട ദിവസം എന്നിവ പറയൂ.` },
      { name: "ടീമിന്റെ സ്ഥിരീകരണം", text: "ALBA MESS ടീം മറുപടി നൽകി പ്ലാൻ ഉറപ്പിക്കും. അതുവരെ അന്വേഷണം ബുക്കിംഗ് അല്ല — വെബ്സൈറ്റിൽ പണമടയ്ക്കൽ ഇല്ല." },
    ],
    msgTitle: "മെസേജിൽ എന്തൊക്കെ",
    msg: ["വേണ്ട പ്ലാൻ: പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം അല്ലെങ്കിൽ സമ്പൂർണ്ണ", "നിങ്ങളുടെ സ്ഥലം", "തുടങ്ങേണ്ട ദിവസം", "മെനുവിനെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ"],
    fixedTitle: "വെബ്സൈറ്റിൽ ഉറപ്പായത്",
    fixed: [`വില: ${PLANS.map((p) => `${p.name.ml} ${rupee(p.price)}`).join(", ")} മാസം`, "തിങ്കൾ മുതൽ ശനി വരെയുള്ള ആഴ്ച മെനു", "ഞായറാഴ്ച മെനു ഇല്ല", `സ്ഥലങ്ങൾ: ${areaList("ml")}`],
    askTitle: "ടീമിനോട് ചോദിക്കൂ",
    ask: ["ഭക്ഷണ സമയം", "നിങ്ങളുടെ കൃത്യമായ സ്ഥലത്ത് സേവനമുണ്ടോ", "പണമടയ്ക്കേണ്ട രീതി", "ചേരുവകളെക്കുറിച്ചോ നിങ്ങളുടെ ആവശ്യങ്ങളെക്കുറിച്ചോ"],
    cta: "ഒരു WhatsApp മെസേജിൽ തുടങ്ങൂ",
  },
};

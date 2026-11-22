/* Titles, descriptions, hreflang and JSON-LD for both languages, all derived
   from lib/content.ts so what search and answer engines read matches what
   visitors see. */
import type { Metadata } from "next";
import { HEALTHY, HEALTHY_FAQ, HEALTHY_MEALS, HEALTHY_TEXT } from "./healthy";
import { HOW, planDescription, planFaq, planName, planPath, planTitle } from "./plan-guide";
import { DAY_SLUG, GUIDE, LONG_FAQ, dayDescription, dayPath, daySummary, dayTitle, servedAt } from "./guide";
import { CONTENT_UPDATED, AREAS, DAY_NAME, DISHES, FAQS, MEALS, MEAL_NAME, PLANS, SITE, WEEKLY_MENU, areaList, completePlan, localePath, rupee, type Day, type L, type Locale, type Plan } from "./content";

const minPrice = Math.min(...PLANS.map((p) => p.price));
const byId = (id: string) => PLANS.find((p) => p.id === id)!;

export const DESCRIPTION: L = {
  en: `Kerala breakfast, lunch and dinner from ${rupee(minPrice)} a month, or fully customisable healthy meals — monthly plans in Kochi, Monday to Saturday.`,
  ml: `കേരള പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം മാസം ${rupee(minPrice)} മുതൽ, അല്ലെങ്കിൽ നിങ്ങളുടെ ഇഷ്ടത്തിന് ഹെൽത്തി മീൽസ് — കൊച്ചിയിൽ തിങ്കൾ മുതൽ ശനി വരെ.`,
};

export const KEYWORDS: Record<Locale, string[]> = {
  en: ["ALBA MESS", "monthly meal plan Kochi", "healthy meal plan Kochi", "healthy food Kochi", "customised meals Kochi", "mess in Kochi", "Kerala food Kochi", "tiffin service Kochi", "homely food Ernakulam",
    "mess Edappally", "mess Kalamassery", "mess Aluva", "mess Kaloor", "mess Palarivattom"],
  ml: ["ALBA MESS", "കൊച്ചി മെസ്സ്", "ഹെൽത്തി മീൽസ് കൊച്ചി", "മാസ മീൽ പ്ലാൻ", "കേരള ഭക്ഷണം കൊച്ചി", "വീട്ടുരുചി ഭക്ഷണം", "ഇടപ്പള്ളി മെസ്സ്", "കളമശ്ശേരി മെസ്സ്", "ആലുവ മെസ്സ്", "കലൂർ മെസ്സ്", "പാലാരിവട്ടം മെസ്സ്"],
};

export type PageKey = "home" | "menu" | "meal-plans" | "areas" | "about" | "contact" | "privacy" | "terms" | "poster" | "dishes" | "faq" | "how" | "healthy";

export const PAGES: Record<PageKey, { path: string; title: L; description: L; absolute?: boolean }> = {
  home: {
    path: "/", absolute: true,
    title: { en: "ALBA MESS — Kerala & Healthy Meal Plans in Kochi", ml: "ALBA MESS — കൊച്ചിയിലെ കേരള, ഹെൽത്തി മീൽ പ്ലാനുകൾ" },
    description: DESCRIPTION,
  },
  menu: {
    path: "/menu",
    title: { en: "Weekly Menu — Kerala Breakfast, Lunch & Dinner", ml: "ആഴ്ചയിലെ മെനു — കേരള പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം" },
    description: {
      en: "ALBA MESS weekly menu, Monday to Saturday: appam, puttu and idiyappam for breakfast, Kerala rice meals for lunch, porotta, chapatti, appam and more for dinner.",
      ml: "ALBA MESS ആഴ്ചയിലെ മെനു, തിങ്കൾ–ശനി: അപ്പം, പുട്ട്, ഇടിയപ്പം; ഉച്ചയ്ക്ക് കേരള ഊണ്; അത്താഴത്തിന് നെയ്ച്ചോറ്, പൊറോട്ട എന്നിവയും.",
    },
  },
  "meal-plans": {
    path: "/meal-plans",
    title: { en: `Monthly Meal Plans in Kochi — from ${rupee(minPrice)}/month`, ml: `കൊച്ചിയിലെ മാസ മീൽ പ്ലാനുകൾ — മാസം ${rupee(minPrice)} മുതൽ` },
    description: {
      en: `Breakfast ${rupee(byId("breakfast").price)}, lunch ${rupee(byId("lunch").price)}, dinner ${rupee(byId("dinner").price)}, or all three for ${rupee(completePlan.price)} a month. Kerala meals Monday to Saturday in Kochi. Enquire on WhatsApp.`,
      ml: `പ്രഭാതഭക്ഷണം ${rupee(byId("breakfast").price)}, ഉച്ചഭക്ഷണം ${rupee(byId("lunch").price)}, അത്താഴം ${rupee(byId("dinner").price)}, അല്ലെങ്കിൽ മൂന്നും കൂടി മാസം ${rupee(completePlan.price)}. കൊച്ചിയിൽ തിങ്കൾ മുതൽ ശനി വരെ കേരള ഭക്ഷണം. WhatsApp-ൽ അന്വേഷിക്കൂ.`,
    },
  },
  areas: {
    path: "/areas",
    title: { en: "Service Areas in Kochi — Aluva to Palarivattom", ml: "കൊച്ചിയിലെ സേവന സ്ഥലങ്ങൾ — ആലുവ മുതൽ പാലാരിവട്ടം വരെ" },
    description: {
      en: `Ask ALBA MESS about monthly meal plans in ${areaList("en")}, Kochi. Pick your area to send a WhatsApp enquiry.`,
      ml: `കൊച്ചിയിലെ ${areaList("ml")} എന്നിവിടങ്ങളിൽ ALBA MESS മാസ മീൽ പ്ലാനിനെക്കുറിച്ച് WhatsApp-ൽ അന്വേഷിക്കൂ.`,
    },
  },
  about: {
    path: "/about", absolute: true,
    title: { en: "About ALBA MESS — Everyday Kerala Food in Kochi", ml: "ALBA MESS-നെക്കുറിച്ച് — കൊച്ചിയിലെ ദിവസേനയുള്ള കേരള ഭക്ഷണം" },
    description: {
      en: "ALBA MESS offers a weekly menu of Kerala breakfast, lunch and dinner and simple monthly meal plans in Kochi. Good food, everyday comfort.",
      ml: "കൊച്ചിയിൽ കേരള പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം എന്നിവയുടെ ആഴ്ച മെനുവും ലളിതമായ മാസ മീൽ പ്ലാനുകളും ALBA MESS നൽകുന്നു.",
    },
  },
  contact: {
    path: "/contact",
    title: { en: `Contact — Call or WhatsApp ${SITE.phoneDisplay}`, ml: `ബന്ധപ്പെടുക — വിളിക്കൂ അല്ലെങ്കിൽ WhatsApp ${SITE.phoneDisplay}` },
    description: {
      en: `Call or WhatsApp ALBA MESS on ${SITE.phoneDisplay} to enquire about a monthly meal plan in ${areaList("en")}.`,
      ml: `കൊച്ചിയിലെ മാസ മീൽ പ്ലാനിനെക്കുറിച്ച് അറിയാൻ ALBA MESS-നെ ${SITE.phoneDisplay} എന്ന നമ്പറിൽ വിളിക്കൂ, അല്ലെങ്കിൽ WhatsApp ചെയ്യൂ.`,
    },
  },
  poster: {
    path: "/menu/poster",
    title: { en: "Printable Weekly Menu Poster", ml: "പ്രിന്റ് ചെയ്യാവുന്ന ആഴ്ച മെനു പോസ്റ്റർ" },
    description: {
      en: "The ALBA MESS weekly menu as a printable A4 poster, in English and Malayalam.",
      ml: "ALBA MESS ആഴ്ചയിലെ മെനു, പ്രിന്റ് ചെയ്യാവുന്ന A4 പോസ്റ്ററായി — ഇംഗ്ലീഷിലും മലയാളത്തിലും.",
    },
  },
  dishes: {
    path: "/dishes",
    title: { en: "Kerala Dishes Guide — Appam, Puttu, Idiyappam & More", ml: "കേരള വിഭവങ്ങൾ — അപ്പം, പുട്ട്, ഇടിയപ്പം" },
    description: {
      en: "What idiyappam, puttu, appam, kadala curry, porotta, chicken roast and more are — and which day ALBA MESS serves each one in Kochi.",
      ml: "ഇടിയപ്പം, പുട്ട്, അപ്പം, കടലക്കറി, പൊറോട്ട, ചിക്കൻ റോസ്റ്റ് എന്നിവ എന്താണ്, ALBA MESS ഏത് ദിവസം വിളമ്പുന്നു എന്നും അറിയാം.",
    },
  },
  faq: {
    path: "/faq",
    title: { en: "FAQ — Meal Plans, Prices, Menu & Areas", ml: "ചോദ്യങ്ങൾ — മീൽ പ്ലാൻ, വില, മെനു, സ്ഥലങ്ങൾ" },
    description: {
      en: `Answers about ALBA MESS: plan prices from ${rupee(minPrice)} a month, which days have fish or chicken, the areas served and how to enquire.`,
      ml: `ALBA MESS-നെക്കുറിച്ചുള്ള ഉത്തരങ്ങൾ: മാസം ${rupee(minPrice)} മുതൽ പ്ലാനുകൾ, മീനും ചിക്കനും ബീഫും ഉള്ള ദിവസങ്ങൾ, സ്ഥലങ്ങൾ, അന്വേഷണം.`,
    },
  },
  how: {
    path: "/how-it-works", absolute: true,
    title: { en: "How a Monthly Meal Plan Works — ALBA MESS, Kochi", ml: "മാസ മീൽ പ്ലാൻ എങ്ങനെ — ALBA MESS, കൊച്ചി" },
    description: {
      en: "What a mess plan is, how to start one with ALBA MESS in four steps, what to put in your WhatsApp message and what to ask the team.",
      ml: "മെസ്സ് പ്ലാൻ എന്താണ്, ALBA MESS-ൽ നാല് ഘട്ടങ്ങളിൽ എങ്ങനെ തുടങ്ങാം, WhatsApp മെസേജിൽ എന്തൊക്കെ, ടീമിനോട് എന്ത് ചോദിക്കണം.",
    },
  },
  healthy: {
    path: "/healthy",
    title: { en: "Healthy Meal Plans in Kochi — Fully Customisable", ml: "കൊച്ചിയിലെ ഹെൽത്തി മീൽ പ്ലാനുകൾ — നിങ്ങളുടെ ഇഷ്ടത്തിന്" },
    description: {
      en: "ALBA MESS Healthy Meals: overnight oats, rice with chicken salad and a healthy dinner set, Monday to Saturday — customise calories, protein, carbs and veggies.",
      ml: "ALBA MESS ഹെൽത്തി മീൽസ്: ഓവർനൈറ്റ് ഓട്സ്, റൈസും ചിക്കൻ സാലഡും, ഹെൽത്തി ഡിന്നർ — തിങ്കൾ മുതൽ ശനി വരെ, നിങ്ങളുടെ ഇഷ്ടത്തിന്.",
    },
  },
  privacy: { path: "/privacy", title: { en: "Privacy Policy", ml: "സ്വകാര്യതാ നയം" }, description: { en: "How the ALBA MESS website handles your information.", ml: "ALBA MESS വെബ്സൈറ്റ് നിങ്ങളുടെ വിവരങ്ങൾ എങ്ങനെ കൈകാര്യം ചെയ്യുന്നു." } },
  terms: { path: "/terms", title: { en: "Terms of Use", ml: "ഉപയോഗ നിബന്ധനകൾ" }, description: { en: "Terms for using the ALBA MESS website and sending enquiries.", ml: "ALBA MESS വെബ്സൈറ്റ് ഉപയോഗിക്കുന്നതിനും അന്വേഷണങ്ങൾ അയയ്ക്കുന്നതിനുമുള്ള നിബന്ധനകൾ." } },
};

/* ---------- share images ---------- */
// Per-page 1200×630 share images, built from the real plate photos by scripts/build-og.cjs.
const OG_FOR: Partial<Record<PageKey, string>> = {
  home: "/og/home.jpg", menu: "/og/menu.jpg", "meal-plans": "/og/plan-complete.jpg", healthy: "/og/healthy.jpg",
  dishes: "/og/dishes.jpg", faq: "/og/home.jpg", how: "/og/home.jpg", areas: "/og/home.jpg", about: "/og/home.jpg", contact: "/og/home.jpg", poster: "/og/menu.jpg",
};
const OG_ALT: Partial<Record<PageKey, L>> = {
  home: { en: "ALBA MESS — Kerala and healthy meals in Kochi", ml: "ALBA MESS — കൊച്ചിയിലെ കേരള, ഹെൽത്തി ഭക്ഷണം" },
  menu: { en: "ALBA MESS weekly menu: Kerala breakfast, lunch and dinner plates", ml: "ALBA MESS ആഴ്ച മെനു: കേരള പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം" },
  healthy: { en: "ALBA MESS Healthy Meals: overnight oats, rice with chicken salad and a healthy dinner set", ml: "ALBA MESS ഹെൽത്തി മീൽസ്: ഓവർനൈറ്റ് ഓട്സ്, റൈസും ചിക്കൻ സാലഡും, ഹെൽത്തി ഡിന്നർ സെറ്റ്" },
  dishes: { en: "Kerala dishes on the ALBA MESS menu: puttu, chicken curry and ghee rice", ml: "ALBA MESS മെനുവിലെ കേരള വിഭവങ്ങൾ" },
  "meal-plans": { en: "ALBA MESS monthly meal plans in Kochi", ml: "ALBA MESS മാസ മീൽ പ്ലാനുകൾ, കൊച്ചി" },
};
const ogAlt = (key: PageKey, l: Locale) => OG_ALT[key]?.[l] ?? `${SITE.name} — ${SITE.tagline}`;
const ogImage = (url: string, alt: string) => ({ url, width: 1200, height: 630, alt, type: url.endsWith(".jpg") ? "image/jpeg" : "image/png" });

/** Both language versions of a page, for hreflang. */
export const alternatesFor = (path: string) => ({
  "en-IN": localePath("en", path),
  "ml-IN": localePath("ml", path),
  "x-default": localePath("en", path),
});

export function pageMetadata(key: PageKey, locale: Locale): Metadata {
  const p = PAGES[key];
  const title = p.title[locale], description = p.description[locale];
  const url = localePath(locale, p.path);
  return {
    title: p.absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: alternatesFor(p.path) },
    openGraph: {
      title, description, url, siteName: SITE.name, locale: locale === "ml" ? "ml_IN" : "en_IN", type: "website", alternateLocale: locale === "ml" ? "en_IN" : "ml_IN",
      images: [ogImage(OG_FOR[key] ?? "/og.png", ogAlt(key, locale))],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage(OG_FOR[key] ?? "/og.png", ogAlt(key, locale))] },
  };
}

/* ---------- JSON-LD ---------- */
const abs = (path: string) => new URL(path, SITE.url).toString();
const BUSINESS_ID = abs("/") + "#business";
const WEBSITE_ID = abs("/") + "#website";
const lang = (l: Locale) => (l === "ml" ? "ml-IN" : "en-IN");

const city = (l: Locale) => ({ "@type": "City", name: SITE.city[l], containedInPlace: { "@type": "State", name: SITE.region[l] } });
const areaServed = (l: Locale) => [...AREAS.map((a) => ({ "@type": "Place", name: a[l], alternateName: a[l === "ml" ? "en" : "ml"], containedInPlace: city(l) })), city(l)];

const offers = (l: Locale) =>
  PLANS.map((p) => ({
    "@type": "Offer",
    name: l === "ml" ? `${p.name.ml} പ്ലാൻ` : `${p.name.en} plan`,
    description: p.summary[l],
    price: String(p.price),
    priceCurrency: "INR",
    priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } },
    url: abs(localePath(l, "/meal-plans")) + "#" + p.id,
    seller: { "@id": BUSINESS_ID },
  }));

// A service-area business: no street address is published, only the city and the areas it serves.
const business = (l: Locale) => ({
  "@type": "FoodEstablishment",
  "@id": BUSINESS_ID,
  name: SITE.name,
  alternateName: SITE.shortName,
  slogan: SITE.tagline,
  description: DESCRIPTION[l],
  url: abs("/"),
  logo: abs("/alba-logo-transparent.png"),
  image: [abs("/og/home.jpg"), abs("/og/healthy.jpg"), abs("/og/menu.jpg")],
  telephone: SITE.phoneE164,
  servesCuisine: ["Kerala", "South Indian", "Healthy"],
  priceRange: `${rupee(minPrice)}–${rupee(completePlan.price)} per month`,
  currenciesAccepted: "INR",
  knowsLanguage: ["en", "ml"],
  address: { "@type": "PostalAddress", addressLocality: SITE.city.en, addressRegion: SITE.region.en, addressCountry: SITE.country },
  areaServed: areaServed(l),
  hasMenu: abs(localePath(l, "/menu")),
  makesOffer: offers(l),
  contactPoint: { "@type": "ContactPoint", telephone: SITE.phoneE164, contactType: "customer service", availableLanguage: ["English", "Malayalam"] },
});

const website = () => ({ "@type": "WebSite", "@id": WEBSITE_ID, url: abs("/"), name: SITE.name, inLanguage: ["en-IN", "ml-IN"], publisher: { "@id": BUSINESS_ID } });

const webPage = (key: PageKey, l: Locale, type = "WebPage") => {
  const p = PAGES[key];
  return {
    "@type": type, "@id": abs(localePath(l, p.path)) + "#webpage", url: abs(localePath(l, p.path)),
    name: p.title[l], description: p.description[l], inLanguage: lang(l), isPartOf: { "@id": WEBSITE_ID }, about: { "@id": BUSINESS_ID },
    dateModified: CONTENT_UPDATED, primaryImageOfPage: { "@type": "ImageObject", url: abs("/og.png"), width: 1200, height: 630 },
  };
};
const breadcrumb = (key: PageKey, l: Locale, label: L) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: l === "ml" ? "ഹോം" : "Home", item: abs(localePath(l, "/")) },
    { "@type": "ListItem", position: 2, name: label[l], item: abs(localePath(l, PAGES[key].path)) },
  ],
});
const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const siteGraph = (l: Locale) => graph(business(l), website());

export const menuGraph = (l: Locale) =>
  graph(webPage("menu", l), breadcrumb("menu", l, { en: "Weekly Menu", ml: "ആഴ്ചയിലെ മെനു" }), {
    "@type": "Menu",
    "@id": abs(localePath(l, "/menu")) + "#menu",
    name: l === "ml" ? "ALBA MESS ആഴ്ചയിലെ മെനു" : "ALBA MESS weekly menu",
    inLanguage: lang(l),
    hasMenuSection: WEEKLY_MENU.map((d) => ({
      "@type": "MenuSection",
      name: DAY_NAME[d.day][l],
      hasMenuItem: MEALS.map((m) => ({ "@type": "MenuItem", name: `${DAY_NAME[d.day][l]} — ${MEAL_NAME[m][l]}`, description: d.meals[m].map((id) => DISHES[id][l]).join(", "), image: abs(d.plates[m]), url: abs(localePath(l, dayPath(d.day))) + "#" + m.toLowerCase() })),
    })),
  });

export const plansGraph = (l: Locale) =>
  graph(
    webPage("meal-plans", l), breadcrumb("meal-plans", l, { en: "Monthly Plans", ml: "മാസ പ്ലാനുകൾ" }),
    { "@type": "OfferCatalog", name: l === "ml" ? "മാസ മീൽ പ്ലാനുകൾ" : "Monthly meal plans", itemListElement: offers(l) },
    { "@type": "FAQPage", inLanguage: lang(l), mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q[l], acceptedAnswer: { "@type": "Answer", text: f.a[l] } })) },
  );

export const areasGraph = (l: Locale) => graph(webPage("areas", l), breadcrumb("areas", l, { en: "Service Areas", ml: "സേവന സ്ഥലങ്ങൾ" }));
export const aboutGraph = (l: Locale) => graph(webPage("about", l, "AboutPage"), breadcrumb("about", l, { en: "About", ml: "ഞങ്ങളെക്കുറിച്ച്" }));
export const contactGraph = (l: Locale) => graph(webPage("contact", l, "ContactPage"), breadcrumb("contact", l, { en: "Contact", ml: "ബന്ധപ്പെടുക" }));

/* ---------- dish guide, FAQ and per-day pages ---------- */

const MENU_LABEL: L = { en: "Weekly Menu", ml: "ആഴ്ചയിലെ മെനു" };

export const dishesGraph = (l: Locale) =>
  graph(webPage("dishes", l, "CollectionPage"), breadcrumb("dishes", l, { en: "Dish Guide", ml: "വിഭവങ്ങൾ" }), {
    "@type": "DefinedTermSet",
    "@id": abs(localePath(l, "/dishes")) + "#dishes",
    name: l === "ml" ? "ALBA MESS മെനുവിലെ കേരള വിഭവങ്ങൾ" : "Kerala dishes on the ALBA MESS menu",
    inLanguage: lang(l),
    hasDefinedTerm: GUIDE.map((g) => ({
      "@type": "DefinedTerm",
      "@id": abs(localePath(l, "/dishes")) + "#" + g.slug,
      name: g.name[l],
      alternateName: g.name[l === "ml" ? "en" : "ml"],
      description: g.about[l],
      url: abs(localePath(l, "/dishes")) + "#" + g.slug,
      inDefinedTermSet: abs(localePath(l, "/dishes")) + "#dishes",
      subjectOf: servedAt(g).map((s) => ({ "@id": abs(localePath(l, dayPath(s.day))) + "#webpage" })).filter((v, i, a) => a.findIndex((x) => x["@id"] === v["@id"]) === i),
    })),
  });

// The page itself is the FAQPage and carries the questions as mainEntity — the shape search
// and answer engines read.
export const faqGraph = (l: Locale) =>
  graph(
    { ...webPage("faq", l, "FAQPage"), mainEntity: LONG_FAQ.map((f) => ({ "@type": "Question", name: f.q[l], acceptedAnswer: { "@type": "Answer", text: f.a[l] } })) },
    breadcrumb("faq", l, { en: "FAQ", ml: "ചോദ്യങ്ങൾ" }),
  );


export function dayMetadata(day: Day, l: Locale): Metadata {
  const path = dayPath(day);
  const title = dayTitle(day, l), description = dayDescription(day, l), url = localePath(l, path);
  return {
    title, description,
    alternates: { canonical: url, languages: alternatesFor(path) },
    openGraph: { title, description, url, siteName: SITE.name, locale: l === "ml" ? "ml_IN" : "en_IN", type: "website",
      images: [ogImage(`/og/day-${DAY_SLUG[day]}.jpg`, l === "ml" ? `${DAY_NAME[day].ml} ALBA MESS-ൽ: പ്രഭാതഭക്ഷണം, ഉച്ചഭക്ഷണം, അത്താഴം` : `${day} at ALBA MESS: breakfast, lunch and dinner plates`)] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage(`/og/day-${DAY_SLUG[day]}.jpg`, `${DAY_NAME[day][l]} — ALBA MESS`)] },
  };
}

export const dayGraph = (day: Day, l: Locale) => {
  const w = WEEKLY_MENU.find((x) => x.day === day)!;
  const url = abs(localePath(l, dayPath(day)));
  return graph(
    { "@type": "WebPage", "@id": url + "#webpage", url, name: dayTitle(day, l), description: daySummary(day, l), inLanguage: lang(l),
      isPartOf: { "@id": WEBSITE_ID }, about: { "@id": BUSINESS_ID }, dateModified: CONTENT_UPDATED,
      primaryImageOfPage: { "@type": "ImageObject", url: abs(w.plates.Lunch), width: 900, height: 900 } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: l === "ml" ? "ഹോം" : "Home", item: abs(localePath(l, "/")) },
      { "@type": "ListItem", position: 2, name: MENU_LABEL[l], item: abs(localePath(l, "/menu")) },
      { "@type": "ListItem", position: 3, name: DAY_NAME[day][l], item: url },
    ] },
    { "@type": "MenuSection", "@id": url + "#menu", name: DAY_NAME[day][l], inLanguage: lang(l),
      isPartOf: { "@id": abs(localePath(l, "/menu")) + "#menu" },
      hasMenuItem: MEALS.map((m) => ({ "@type": "MenuItem", name: `${DAY_NAME[day][l]} — ${MEAL_NAME[m][l]}`, description: w.meals[m].map((id) => DISHES[id][l]).join(", "), image: abs(w.plates[m]) })) },
  );
};

export const DAY_SLUGS = Object.values(DAY_SLUG);

/* ---------- per-plan pages and "How it works" ---------- */

export function planMetadata(p: Plan, l: Locale): Metadata {
  const path = planPath(p.id);
  const title = planTitle(p, l), description = planDescription(p, l), url = localePath(l, path);
  return {
    title: { absolute: `${title} | ${SITE.name}`.length <= 70 ? `${title} | ${SITE.name}` : title },
    description,
    alternates: { canonical: url, languages: alternatesFor(path) },
    openGraph: { title, description, url, siteName: SITE.name, locale: l === "ml" ? "ml_IN" : "en_IN", type: "website",
      images: [ogImage(`/og/plan-${p.id}.jpg`, l === "ml" ? `${planName(p, l)} — ALBA MESS` : `ALBA MESS ${planName(p, l).toLowerCase()} — Kerala meals in Kochi`)] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage(`/og/plan-${p.id}.jpg`, `${planName(p, l)} — ALBA MESS`)] },
  };
}

export const planGraph = (p: Plan, l: Locale) => {
  const url = abs(localePath(l, planPath(p.id)));
  return graph(
    { "@type": "WebPage", "@id": url + "#webpage", url, name: planTitle(p, l), description: planDescription(p, l), inLanguage: lang(l),
      isPartOf: { "@id": WEBSITE_ID }, about: { "@id": url + "#service" }, dateModified: CONTENT_UPDATED },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: l === "ml" ? "ഹോം" : "Home", item: abs(localePath(l, "/")) },
      { "@type": "ListItem", position: 2, name: l === "ml" ? "മാസ പ്ലാനുകൾ" : "Monthly Plans", item: abs(localePath(l, "/meal-plans")) },
      { "@type": "ListItem", position: 3, name: planName(p, l), item: url },
    ] },
    { "@type": "Service", "@id": url + "#service", name: `${SITE.name} — ${planName(p, l)}`, serviceType: l === "ml" ? "മാസ മീൽ പ്ലാൻ" : "Monthly meal plan",
      description: p.summary[l], provider: { "@id": BUSINESS_ID }, areaServed: areaServed(l), inLanguage: lang(l),
      offers: { "@type": "Offer", price: String(p.price), priceCurrency: "INR", url,
        priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } },
        seller: { "@id": BUSINESS_ID } } },
    { "@type": "FAQPage", "@id": url + "#faq", inLanguage: lang(l), mainEntity: planFaq(p, l).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  );
};

export const howGraph = (l: Locale) => {
  const h = HOW[l];
  const url = abs(localePath(l, "/how-it-works"));
  return graph(webPage("how", l), breadcrumb("how", l, { en: "How it works", ml: "എങ്ങനെ" }), {
    "@type": "HowTo", "@id": url + "#howto", name: h.stepsTitle, inLanguage: lang(l), description: h.lead,
    step: h.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text, url: `${url}#step-${i + 1}` })),
  });
};

/* ---------- Healthy Meals ---------- */

// A service with no published price: the price depends on the plan each customer
// builds, so no Offer price is given — the team quotes on WhatsApp.
export const healthyGraph = (l: Locale) => {
  const url = abs(localePath(l, "/healthy"));
  return graph(
    webPage("healthy", l),
    breadcrumb("healthy", l, HEALTHY.name),
    { "@type": "Service", "@id": url + "#service", name: `${SITE.name} — ${HEALTHY.name[l]}`, serviceType: l === "ml" ? "കസ്റ്റമൈസ് ചെയ്യാവുന്ന ഹെൽത്തി മീൽ പ്ലാൻ" : "Customisable healthy meal plan",
      description: HEALTHY_TEXT[l].lead, provider: { "@id": BUSINESS_ID }, areaServed: areaServed(l), inLanguage: lang(l),
      hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] } },
    { "@type": "Menu", "@id": url + "#menu", name: `${SITE.name} — ${HEALTHY.name[l]}`, inLanguage: lang(l),
      hasMenuItem: HEALTHY_MEALS.map((m) => ({ "@type": "MenuItem", name: `${m.name[l]} (${MEAL_NAME[m.meal][l]})`, description: m.line[l], image: abs(m.img) })) },
    { "@type": "FAQPage", "@id": url + "#faq", inLanguage: lang(l), mainEntity: HEALTHY_FAQ.map((f) => ({ "@type": "Question", name: f.q[l], acceptedAnswer: { "@type": "Answer", text: f.a[l] } })) },
  );
};

import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, LOCALES, MEALS, PLANS, SITE, WEEKLY_MENU, localePath } from "@/lib/content";
import { DAY_SLUG, dayFromSlug } from "@/lib/guide";
import { HEALTHY_MEALS } from "@/lib/healthy";
import { PLAN_IDS } from "@/lib/plan-guide";
import { PAGES } from "@/lib/seo";

const PRIORITY: Record<string, number> = { home: 1, menu: 0.9, "meal-plans": 0.9, areas: 0.8, dishes: 0.7, faq: 0.7, day: 0.7, plan: 0.8, how: 0.6, healthy: 0.9, contact: 0.7, about: 0.6, poster: 0.4, privacy: 0.2, terms: 0.2 };
const abs = (p: string) => `${SITE.url}${p === "/" ? "" : p}`;

// The food photos that appear on each page — listed so search engines index them with it.
const allPlates = WEEKLY_MENU.flatMap((w) => MEALS.map((m) => w.plates[m]));
const healthyImgs = HEALTHY_MEALS.flatMap((m) => [m.plate, m.img]);
const uniq = (xs: string[]) => [...new Set(xs)];
function imagesFor(key: string, path: string): string[] {
  if (key === "home") return ["/og/home.jpg", ...healthyImgs, ...WEEKLY_MENU.map((w) => w.plates.Lunch)];
  if (key === "menu") return ["/og/menu.jpg", ...allPlates];
  if (key === "healthy") return ["/og/healthy.jpg", ...healthyImgs];
  if (key === "dishes") return ["/og/dishes.jpg", ...allPlates];
  if (key === "meal-plans") return ["/og/plan-complete.jpg", ...HEALTHY_MEALS.map((m) => m.plate)];
  if (key === "day") {
    const day = dayFromSlug(path.split("/").pop()!)!;
    const w = WEEKLY_MENU.find((x) => x.day === day)!;
    return [`/og/day-${DAY_SLUG[day]}.jpg`, ...MEALS.map((m) => w.plates[m])];
  }
  if (key === "plan") {
    const p = PLANS.find((x) => x.id === path.split("/").pop())!;
    return [`/og/plan-${p.id}.jpg`, ...WEEKLY_MENU.flatMap((w) => p.meals.map((m) => w.plates[m]))];
  }
  return [];
}

// Every page in both languages, each entry pointing at its other-language twin and
// listing the images that appear on it.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...Object.entries(PAGES).map(([key, p]) => [key, p.path] as const),
    ...Object.values(DAY_SLUG).map((slug) => ["day", `/menu/${slug}`] as const),
    ...PLAN_IDS.map((id) => ["plan", `/meal-plans/${id}`] as const),
  ];
  return pages.flatMap(([key, path]) =>
    LOCALES.map((l) => {
      const images = uniq(imagesFor(key, path)).map((src) => `${SITE.url}${src}`);
      return {
        url: abs(localePath(l, path)),
        lastModified: new Date(CONTENT_UPDATED),
        changeFrequency: key === "menu" || key === "day" ? ("weekly" as const) : ("monthly" as const),
        priority: PRIORITY[key],
        alternates: { languages: { "en-IN": abs(localePath("en", path)), "ml-IN": abs(localePath("ml", path)) } },
        ...(images.length ? { images } : {}),
      };
    }),
  );
}

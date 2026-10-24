// /llms.txt — a plain-text brief for AI answer engines, generated from the same
// data as the pages so it can never drift out of date. English first, with the
// Malayalam names alongside so engines can answer Malayalam questions too.
import { CONTENT_UPDATED, AREAS, DAY_NAME, DISHES, MEALS, MEAL_NAME, PLANS, SITE, WEEKLY_MENU, completeSaving, rupee } from "@/lib/content";
import { GROUPS, GUIDE, LONG_FAQ, dayPath, servedAt } from "@/lib/guide";
import { HOW, planName, planPath } from "@/lib/plan-guide";
import { CUSTOM, HEALTHY, HEALTHY_MEALS } from "@/lib/healthy";

const dishGuide = GROUPS.map((g) =>
  `### ${g.name.en}\n\n` +
  GUIDE.filter((e) => e.group === g.id)
    .map((e) => `- ${e.name.en} (${e.name.ml}): ${e.about.en} Served at ALBA MESS: ${servedAt(e).map((x) => `${x.day} ${x.meal.toLowerCase()}`).join(", ")}.`)
    .join("\n"),
).join("\n\n");

export const dynamic = "force-static";

export function GET() {
  const day = (d: (typeof WEEKLY_MENU)[number]) =>
    `- ${d.day} (${DAY_NAME[d.day].ml}) — ` +
    MEALS.map((m) => `${m}: ${d.meals[m].map((id) => `${DISHES[id].en} (${DISHES[id].ml})`).join(", ")}`).join("; ");

  const body = `# ${SITE.name}

> ${SITE.name} is a food and monthly meal-plan service in ${SITE.city.en} (${SITE.city.ml}), ${SITE.region.en}, India. It serves a weekly menu of Kerala breakfast, lunch and dinner, Monday to Saturday. Tagline: "${SITE.tagline}". The website is available in English and Malayalam (${SITE.url}/ml).

## Key facts

- Location: ${SITE.city.en} (Ernakulam), ${SITE.region.en}, India
- Areas customers can enquire from: ${AREAS.map((a) => `${a.en} (${a.ml})`).join(", ")}
- Days served: Monday to Saturday (no Sunday menu)
- Enquiries: call or WhatsApp ${SITE.phoneDisplay} — https://wa.me/${SITE.whatsapp} (English or Malayalam)
- Enquiries are not bookings; the team replies to confirm availability.
- Food photos on the website are illustrative; actual meals follow the weekly menu.
- Facts last updated: ${CONTENT_UPDATED}

## Monthly plans (Indian rupees, per month)

${PLANS.map((p) => `- ${p.name.en} (${p.name.ml})${p.complete ? " plan — breakfast, lunch and dinner" : ""}: ${rupee(p.price)}`).join("\n")}
- The complete plan is ${rupee(completeSaving)} less than taking breakfast, lunch and dinner separately.

## Weekly menu (${MEALS.map((m) => `${m} = ${MEAL_NAME[m].ml}`).join(", ")})

${WEEKLY_MENU.map(day).join("\n")}

## Healthy Meals (second line, fully customisable)

- Served ${HEALTHY.days.en}. ${HEALTHY.words.en.join(", ")}.
${HEALTHY_MEALS.map((m) => `- ${m.meal}: ${m.name.en} — ${m.line.en}`).join("\n")}
- Customise: ${CUSTOM.map((c) => c.name.en).join("; ")}.
- Price: no fixed price — it depends on the plan each customer builds; the team quotes on WhatsApp. No calorie, nutrition, vegetarian or allergen claims are made; ask the team.
- Page: ${SITE.url}/healthy · Malayalam: ${SITE.url}/ml/healthy

## How to start a plan

${HOW.en.steps.map((s, i) => `${i + 1}. ${s.name} — ${s.text}`).join("\n")}

Ask the team about: ${HOW.en.ask.join("; ")}.

## Dish guide

What each dish on the menu is, as generally made in Kerala, and when ALBA MESS serves it.

${dishGuide}

## Questions

${LONG_FAQ.map((f) => `- ${f.q.en} ${f.a.en}`).join("\n")}

## Pages

- [Weekly menu](${SITE.url}/menu) · [Malayalam](${SITE.url}/ml/menu)
- [Monthly plans](${SITE.url}/meal-plans) · [Malayalam](${SITE.url}/ml/meal-plans)
- [Service areas](${SITE.url}/areas) · [Malayalam](${SITE.url}/ml/areas)
- Day-by-day menu: ${WEEKLY_MENU.map((w) => `[${w.day}](${SITE.url}${dayPath(w.day)})`).join(" · ")}
- Plan pages: ${PLANS.map((p) => `[${planName(p, "en")} — ${rupee(p.price)}/month](${SITE.url}${planPath(p.id)})`).join(" · ")}
- [How it works](${SITE.url}/how-it-works) · [Malayalam](${SITE.url}/ml/how-it-works)
- [Dish guide](${SITE.url}/dishes) · [Malayalam](${SITE.url}/ml/dishes)
- [Questions (FAQ)](${SITE.url}/faq) · [Malayalam](${SITE.url}/ml/faq)
- [Printable menu poster](${SITE.url}/menu/poster)
- [Contact](${SITE.url}/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

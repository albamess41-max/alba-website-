"use client";
import Image from "next/image";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { MEAL_NAME, wa, type Locale, type Meal } from "@/lib/content";
import { CUSTOM, HEALTHY_MEALS, HEALTHY_TEXT, healthyMessage, type CustomKey } from "@/lib/healthy";

/* Design your own healthy plate. Pick the meals, then set the numbers — grams of
   protein, carbs and veggies, and a calorie target — while a drawn plate reshapes
   live to match. Only what the visitor actually sets goes into the WhatsApp
   message; the team confirms the plan and its price. The calorie figure is the
   visitor's own target: the site never calculates nutrition from the grams. */

type Part = "protein" | "carbs" | "veggies";
const COLOR: Record<Part, string> = { protein: "#B8613B", carbs: "#D9AD55", veggies: "#5F8A52" };
const RANGE: Record<Part, { min: number; max: number; start: number }> = {
  protein: { min: 50, max: 300, start: 150 },
  carbs: { min: 0, max: 300, start: 100 },
  veggies: { min: 50, max: 300, start: 150 },
};
const STEP = 25;
const LABEL: Record<Part, { en: string; ml: string }> = { protein: { en: "Protein", ml: "പ്രോട്ടീൻ" }, carbs: { en: "Carbs", ml: "കാർബ്സ്" }, veggies: { en: "Veggies", ml: "പച്ചക്കറി" } };

// Ideas the visitor can tap — the team confirms what they can prepare.
const IDEAS: Record<"protein" | "carbs", { en: string; ml: string }[]> = {
  protein: [{ en: "Chicken", ml: "ചിക്കൻ" }, { en: "Egg", ml: "മുട്ട" }, { en: "Paneer", ml: "പനീർ" }],
  carbs: [{ en: "Rice", ml: "ചോറ്" }, { en: "Brown rice", ml: "ബ്രൗൺ റൈസ്" }, { en: "Oats", ml: "ഓട്സ്" }, { en: "Chapatti", ml: "ചപ്പാത്തി" }],
};

const T = {
  en: {
    perMeal: "per meal", kcal: "kcal", g: "g", noPref: "No preference", set: "Set it", total: "on the plate",
    ideas: "Ideas — or type your own", other: "Something else…", plate: "Your plate",
    plateNote: "A picture of the balance you asked for — not a nutrition calculation.",
    target: "Calorie target", untouched: "Tap a section to set it — or leave it to the team.",
    remove: "Clear", less: "Less", more: "More",
  },
  ml: {
    perMeal: "ഓരോ നേരത്തിനും", kcal: "കലോറി", g: "ഗ്രാം", noPref: "ഇഷ്ടമില്ല", set: "സെറ്റ് ചെയ്യൂ", total: "പ്ലേറ്റിൽ",
    ideas: "ആശയങ്ങൾ — അല്ലെങ്കിൽ നിങ്ങളുടേത് എഴുതൂ", other: "മറ്റെന്തെങ്കിലും…", plate: "നിങ്ങളുടെ പ്ലേറ്റ്",
    plateNote: "നിങ്ങൾ ചോദിച്ച അനുപാതത്തിന്റെ ചിത്രം — പോഷക കണക്കല്ല.",
    target: "കലോറി ലക്ഷ്യം", untouched: "സെറ്റ് ചെയ്യാൻ ഒരു ഭാഗം തിരഞ്ഞെടുക്കൂ — അല്ലെങ്കിൽ ടീമിന് വിടൂ.",
    remove: "മായ്ക്കൂ", less: "കുറയ്ക്കൂ", more: "കൂട്ടൂ",
  },
};

/* ---------- the live plate ---------- */

const polar = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
function sector(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = polar(cx, cy, r1, a0), [x1, y1] = polar(cx, cy, r1, a1);
  const [x2, y2] = polar(cx, cy, r0, a1), [x3, y3] = polar(cx, cy, r0, a0);
  return `M${x0} ${y0}A${r1} ${r1} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${large} 0 ${x3} ${y3}Z`;
}

function PlateViz({ grams, kcal, locale }: { grams: Partial<Record<Part, number>>; kcal: number | null; locale: Locale }) {
  const x = T[locale];
  const parts = (Object.keys(COLOR) as Part[]).filter((p) => grams[p]);
  const total = parts.reduce((n, p) => n + (grams[p] ?? 0), 0);
  let a = -Math.PI / 2;
  const gap = parts.length > 1 ? 0.04 : 0;
  return (
    <figure className="relative mx-auto w-full max-w-[340px]">
      <svg viewBox="0 0 300 300" className="w-full" role="img" aria-label={`${x.plate}: ${parts.map((p) => `${LABEL[p][locale]} ${grams[p]} ${x.g}`).join(", ") || x.untouched}${kcal ? `; ${x.target} ${kcal} ${x.kcal}` : ""}`}>
        {/* the plate: white with a thin gold rim, like the real ones */}
        <circle cx="150" cy="154" r="128" fill="rgba(16,41,31,.10)" />
        <circle cx="150" cy="150" r="128" fill="#FFFDF8" />
        <circle cx="150" cy="150" r="124" fill="none" stroke="#C9A04E" strokeWidth="1.6" />
        <circle cx="150" cy="150" r="100" fill="none" stroke="#E9E2D3" strokeWidth="1" />
        {/* calorie target: a ring round the rim that fills toward 1,000 kcal */}
        <circle cx="150" cy="150" r="139" fill="none" stroke="rgba(16,41,31,.10)" strokeWidth="5" />
        {kcal && (
          <circle cx="150" cy="150" r="139" fill="none" stroke="#B8613B" strokeWidth="5" strokeLinecap="round"
            strokeDasharray={`${(kcal / 1000) * 2 * Math.PI * 139} ${2 * Math.PI * 139}`} transform="rotate(-90 150 150)"
            style={{ transition: "stroke-dasharray .6s cubic-bezier(.22,1,.36,1)" }} />
        )}
        {/* food sections, each sized by the grams asked for */}
        {total > 0 ? parts.map((p) => {
          const span = ((grams[p] ?? 0) / total) * Math.PI * 2;
          const path = parts.length === 1 ? null : sector(150, 150, 22, 94, a + gap / 2, a + span - gap / 2);
          const mid = a + span / 2;
          a += span;
          const [lx, ly] = polar(150, 150, 60, mid);
          return (
            <g key={p}>
              {path ? <path d={path} fill={COLOR[p]} opacity=".9" style={{ transition: "d .5s cubic-bezier(.22,1,.36,1)" }} />
                : <circle cx="150" cy="150" r="94" fill={COLOR[p]} opacity=".9" />}
              {span > 0.5 && <text x={parts.length === 1 ? 150 : lx} y={(parts.length === 1 ? 150 : ly) + 5} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600">{grams[p]}{x.g}</text>}
            </g>
          );
        }) : (
          <text x="150" y="155" textAnchor="middle" fill="#8A8F84" fontSize="13">{x.plate}</text>
        )}
      </svg>
      <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-ink-soft">
        {(Object.keys(COLOR) as Part[]).map((p) => (
          <span key={p} className={`inline-flex items-center gap-1.5 ${grams[p] ? "text-ink" : "text-ink-soft"}`}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLOR[p] }} />
            {LABEL[p][locale]} {grams[p] ? `${grams[p]}${x.g}` : "—"}
          </span>
        ))}
        {kcal && <span className="inline-flex items-center gap-1.5 text-ink"><span className="h-2.5 w-2.5 rounded-full border-2 border-[#B8613B]" />~{kcal} {x.kcal}</span>}
      </figcaption>
      <p className="mt-2 text-center text-xs text-ink-soft">{x.plateNote}</p>
    </figure>
  );
}

/* ---------- controls ---------- */

function Stepper({ value, onChange, min, max, label, locale }: { value: number; onChange: (n: number) => void; min: number; max: number; label: string; locale: Locale }) {
  const x = T[locale];
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => onChange(Math.max(min, value - STEP))} disabled={value <= min} aria-label={`${x.less} ${label}`}
        className="grid h-11 w-11 place-items-center rounded-full border border-canopy/25 text-xl text-canopy transition hover:border-canopy disabled:opacity-30">−</button>
      <label className="relative">
        <span className="sr-only">{label}</span>
        <input type="number" inputMode="numeric" min={min} max={max} step={STEP} value={value}
          onChange={(e) => { const n = Number(e.target.value); if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, Math.round(n)))); }}
          className="h-11 w-24 rounded-xl border border-canopy/20 bg-ivory pr-7 text-center text-lg font-semibold tabular-nums text-canopy outline-none focus:border-canopy [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-ink-soft">{x.g}</span>
      </label>
      <button type="button" onClick={() => onChange(Math.min(max, value + STEP))} disabled={value >= max} aria-label={`${x.more} ${label}`}
        className="grid h-11 w-11 place-items-center rounded-full border border-canopy/25 text-xl text-canopy transition hover:border-canopy disabled:opacity-30">+</button>
    </div>
  );
}

export default function HealthyBuilder({ locale }: { locale: Locale }) {
  const h = HEALTHY_TEXT[locale];
  const x = T[locale];
  const [meals, setMeals] = useState<Meal[]>(["Lunch"]);
  const [grams, setGrams] = useState<Partial<Record<Part, number>>>({});
  const [kinds, setKinds] = useState<Record<"protein" | "carbs", string[]>>({ protein: [], carbs: [] });
  const [other, setOther] = useState<Record<"protein" | "carbs", string>>({ protein: "", carbs: "" });
  const [kcal, setKcal] = useState<number | null>(null);
  const [yourWay, setYourWay] = useState("");

  const toggleMeal = (m: Meal) => setMeals((v) => (v.includes(m) ? v.filter((y) => y !== m) : [...v, m].sort((a, b) => HEALTHY_MEALS.findIndex((q) => q.meal === a) - HEALTHY_MEALS.findIndex((q) => q.meal === b))));
  const setPart = (p: Part, n: number | undefined) => setGrams((g) => ({ ...g, [p]: n }));
  const toggleKind = (p: "protein" | "carbs", k: string) => setKinds((s) => ({ ...s, [p]: s[p].includes(k) ? s[p].filter((v) => v !== k) : [...s[p], k] }));

  // the message: only what was actually set
  const describe = (p: Part) => {
    const kind = p === "veggies" ? "" : [...kinds[p], other[p].trim()].filter(Boolean).join(", ");
    const g = grams[p] ? `${grams[p]} ${x.g}` : "";
    return [g, kind].filter(Boolean).join(" · ");
  };
  const picks: Partial<Record<CustomKey, string>> = {
    calories: kcal ? `~${kcal} ${x.kcal} ${x.perMeal}` : "",
    protein: describe("protein"),
    carbs: describe("carbs"),
    veggies: describe("veggies"),
    yourWay,
  };
  const ready = meals.length > 0;
  const name = (k: CustomKey) => CUSTOM.find((c) => c.key === k)!.name[locale];

  // a plain render function (not a nested component) so inputs keep focus while typing
  const partControls = (p: Part, i: number) => {
    const on = grams[p] !== undefined;
    return (
      <li key={p} className="rounded-2xl border border-canopy/10 bg-ivory/60 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-baseline gap-3">
            <span className="text-xs tabular-nums text-ink-soft">0{i}</span>
            <span className="flex items-center gap-2 font-serif text-xl text-canopy"><span className="h-3 w-3 rounded-full" style={{ background: COLOR[p] }} />{name(p)}</span>
          </p>
          {on ? (
            <button type="button" onClick={() => setPart(p, undefined)} className="min-h-11 px-2 text-sm text-ink-soft underline underline-offset-4 hover:text-canopy">{x.remove}</button>
          ) : (
            <button type="button" onClick={() => setPart(p, RANGE[p].start)} className="min-h-11 rounded-full border border-canopy/25 px-4 text-sm text-canopy transition hover:border-canopy hover:bg-canopy hover:text-ivory">+ {x.set}</button>
          )}
        </div>
        {on && (
          <div className="mt-4 space-y-4 pl-7">
            <Stepper value={grams[p]!} onChange={(n) => setPart(p, n)} min={RANGE[p].min} max={RANGE[p].max} label={name(p)} locale={locale} />
            {p !== "veggies" && (
              <div>
                <p className="text-xs text-ink-soft">{x.ideas}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {IDEAS[p].map((k) => {
                    const sel = kinds[p].includes(k[locale]);
                    return (
                      <button key={k.en} type="button" aria-pressed={sel} onClick={() => toggleKind(p, k[locale])}
                        className={`min-h-11 rounded-full border px-4 text-sm transition ${sel ? "border-canopy bg-canopy text-ivory" : "border-canopy/20 text-canopy hover:border-canopy/50"}`}>{k[locale]}</button>
                    );
                  })}
                  <input type="text" value={other[p]} onChange={(e) => setOther((o) => ({ ...o, [p]: e.target.value }))} placeholder={x.other} maxLength={60} aria-label={`${name(p)} — ${x.other}`}
                    className="min-h-11 w-40 rounded-full border border-canopy/20 bg-white px-4 text-sm text-ink outline-none placeholder:text-ink-soft/70 focus:border-canopy" />
                </div>
              </div>
            )}
          </div>
        )}
      </li>
    );
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
      {/* left: meals + the live plate */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-terracotta-ink">{h.whichMeals}</h3>
        <ul className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
          {HEALTHY_MEALS.map((m) => {
            const on = meals.includes(m.meal);
            return (
              <li key={m.meal}>
                <button type="button" aria-pressed={on} onClick={() => toggleMeal(m.meal)}
                  className={`group relative flex w-full flex-col items-center gap-2 rounded-2xl border p-3 text-center transition duration-300 ${on ? "border-canopy bg-canopy text-ivory shadow-[0_18px_40px_-26px_rgba(16,41,31,.8)]" : "border-canopy/15 bg-white/70 text-canopy hover:border-canopy/40"}`}>
                  <span className={`absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full border text-xs ${on ? "border-ochre bg-ochre text-canopy-deep" : "border-canopy/30"}`} aria-hidden="true">{on ? "✓" : "+"}</span>
                  <span className="relative block aspect-square w-[72%]"><Image src={m.plate} alt="" fill sizes="96px" className={`object-contain transition duration-500 ${on ? "rotate-6 scale-105" : "opacity-75"}`} /></span>
                  <span className={`text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${on ? "text-ochre" : "text-terracotta-ink"}`}>{MEAL_NAME[m.meal][locale]}</span>
                  <span className="font-serif text-[0.95rem] leading-tight">{m.name[locale]}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 rounded-[28px] bg-sage-soft p-6">
          <PlateViz grams={grams} kcal={kcal} locale={locale} />
        </div>
      </div>

      {/* right: the numbers */}
      <div className="rounded-[28px] border border-canopy/12 bg-white/70 p-5 sm:p-8">
        <ol className="space-y-4">
          {/* calories: a dial-like slider for the visitor's own target */}
          <li className="rounded-2xl border border-canopy/10 bg-ivory/60 p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-baseline gap-3"><span className="text-xs tabular-nums text-ink-soft">01</span><span className="font-serif text-xl text-canopy">{name("calories")}</span></p>
              {kcal ? <button type="button" onClick={() => setKcal(null)} className="min-h-11 px-2 text-sm text-ink-soft underline underline-offset-4 hover:text-canopy">{x.remove}</button>
                : <button type="button" onClick={() => setKcal(500)} className="min-h-11 rounded-full border border-canopy/25 px-4 text-sm text-canopy transition hover:border-canopy hover:bg-canopy hover:text-ivory">+ {x.set}</button>}
            </div>
            {kcal && (
              <div className="mt-4 pl-7">
                <p className="text-4xl font-semibold tabular-nums text-canopy">≈ {kcal} <span className="text-base text-ink-soft">{x.kcal} {x.perMeal}</span></p>
                <input type="range" min={300} max={1000} step={50} value={kcal} onChange={(e) => setKcal(Number(e.target.value))} aria-label={x.target}
                  className="mt-3 h-11 w-full cursor-pointer accent-[#B8613B]" />
                <div className="flex justify-between text-xs text-ink-soft"><span>300</span><span>650</span><span>1000 {x.kcal}</span></div>
              </div>
            )}
          </li>
          {partControls("protein", 2)}
          {partControls("carbs", 3)}
          {partControls("veggies", 4)}
          <li className="rounded-2xl border border-canopy/10 bg-ivory/60 p-5">
            <label htmlFor="custom-yourWay" className="flex items-baseline gap-3"><span className="text-xs tabular-nums text-ink-soft">05</span><span className="font-serif text-xl text-canopy">{name("yourWay")}</span></label>
            <textarea id="custom-yourWay" value={yourWay} onChange={(e) => setYourWay(e.target.value)} maxLength={240} rows={2} placeholder={CUSTOM.find((c) => c.key === "yourWay")!.hint[locale]}
              className="mt-3 w-full rounded-xl border border-canopy/20 bg-white px-4 py-3 text-[0.95rem] text-ink outline-none placeholder:text-ink-soft/70 focus:border-canopy" />
          </li>
        </ol>

        <div className="mt-6 border-t border-canopy/10 pt-6">
          {ready ? (
            <a href={wa(healthyMessage(locale, meals, picks))} target="_blank" rel="noopener" className="btn btn-warm w-full"><WhatsAppIcon width={18} height={18} /> {h.send}</a>
          ) : (
            <p className="btn w-full cursor-not-allowed border border-canopy/20 text-ink-soft" aria-live="polite">{h.pickMeal}</p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{h.notOrder} {h.priceNote}</p>
        </div>
      </div>
    </div>
  );
}

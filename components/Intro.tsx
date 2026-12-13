import Image from "next/image";
import { MEAL_NAME, MEALS, type Locale } from "@/lib/content";

const CAPTION: Record<Locale, string> = {
  en: "Three meals · Monday to Saturday",
  ml: "മൂന്നു നേരം · തിങ്കൾ മുതൽ ശനി വരെ",
};

// Gold dust: [left, top, size] in % of the stage width, then drift seconds and head start.
const DUST = [
  [10, 52, 0.8, 2.6, -0.4], [22, 118, 0.5, 3.4, -2.1], [16, 90, 0.6, 2.2, -1.2], [31, 46, 0.4, 3.9, -0.9],
  [40, 132, 0.9, 2.8, -1.7], [57, 44, 0.5, 2.4, -2.6], [68, 126, 0.7, 3.1, -0.2], [78, 58, 0.9, 3.6, -1.5],
  [88, 96, 0.5, 2.1, -0.7], [84, 140, 0.6, 4.1, -2.9], [7, 134, 0.4, 3.0, -1.9], [92, 70, 0.4, 2.7, -1.1],
];

/* The opening moment: breakfast, lunch and dinner turn on a gold orbit, then the
   screen lifts like a curtain onto the page. CSS-only (see intro.css) so it can
   never hold the page back: the site renders and scrolls underneath. */
export default function Intro({ locale }: { locale: Locale }) {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-spot" />
      <div className="intro-stage">
        <Image src="/alba-lockup.png" alt="" width={200} height={200} priority className="intro-brand" />
        <div className="intro-orbit" />
        <div className="intro-shadow" />
        <div className="intro-halo" />
        <div className="intro-world">
          <div className="intro-turn">
            {MEALS.map((m) => <div key={m} className={`intro-plate intro-plate-${m.toLowerCase()}`} />)}
          </div>
        </div>
        {MEALS.map((m) => <span key={m} className={`intro-meal intro-meal-${m.toLowerCase()}`}>{MEAL_NAME[m][locale]}</span>)}
        <span className="intro-cap">{CAPTION[locale]}</span>
        <span className="intro-bar"><i /></span>
        {DUST.map(([left, top, size, seconds, head], i) => (
          <span key={i} className="intro-dust" style={{ left: `${left}cqw`, top: `${top}cqw`, width: `${size}cqw`, height: `${size}cqw`, animationDuration: `${seconds}s`, animationDelay: `${head}s` }} />
        ))}
      </div>
    </div>
  );
}

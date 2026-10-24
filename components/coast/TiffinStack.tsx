"use client";
import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DISHES, MEAL_NAME, WEEKLY_MENU, type Day, type Locale, type Meal } from "@/lib/content";
import { t } from "@/lib/i18n";
import { useReduce } from "@/lib/useReduce";

/* The Kerala steel tiffin carrier. Four pieces photographed from one angle —
   lid, breakfast, lunch, dinner tiers — stacked closed. As you scroll through
   the pinned section the lid lifts and the tiers part, top to bottom, to show
   the day's three meals. Normal scrolling throughout; reduced motion shows it
   already open. */

// Each piece's height as a fraction of its width (all four are the same width).
const H = { lid: 0.676, Breakfast: 0.851, Lunch: 0.893, Dinner: 0.818 };
// How far down an upper piece's base reaches into the piece below it when closed.
const SEAT = 0.68, LID_SEAT = 0.56;
// When open, each tier lifts this far (in widths) above the one below; the lid a bit more.
const GAP = 0.34, LID_EXTRA = 1.25;
// The whole open stack is this many widths tall — used to fit it to the screen.
const FRAME = (H.Lunch - SEAT) + (H.Breakfast - SEAT) + (H.lid - LID_SEAT) + 3 * GAP * LID_EXTRA + H.Dinner;
// The tier photos show these exact menu items.
const SHOWN: Record<Meal, [Day, Meal]> = { Breakfast: ["Tuesday", "Breakfast"], Lunch: ["Tuesday", "Lunch"], Dinner: ["Thursday", "Dinner"] };

type Piece = { key: "lid" | Meal; src: string; order: number };
const PIECES: Piece[] = [
  { key: "Dinner", src: "/tiffin/dinner.webp", order: 0 },
  { key: "Lunch", src: "/tiffin/lunch.webp", order: 1 },
  { key: "Breakfast", src: "/tiffin/breakfast.webp", order: 2 },
  { key: "lid", src: "/tiffin/lid.webp", order: 3 },
];

function Tier({ piece, w, top, open, label }: { piece: Piece; w: number; top: number; open: MotionValue<number>; label?: { name: string; dishes: string } }) {
  // Each piece lifts by its order; the lid lifts a little further and tilts back.
  const y = useTransform(open, (o) => -o * piece.order * GAP * w * (piece.key === "lid" ? LID_EXTRA : 1));
  const rot = useTransform(open, (o) => (piece.key === "lid" ? -o * 6 : 0));
  const labelOpacity = useTransform(open, [0.55 + piece.order * 0.1, 0.8 + piece.order * 0.06], [0, 1]) // only once the tiers have parted, so labels never stack;
  const labelX = useTransform(labelOpacity, [0, 1], [-12, 0]);
  return (
    <motion.div className="absolute left-0 will-change-transform" style={{ top, width: w, y, rotate: rot, zIndex: 10 + piece.order }}>
      <Image src={piece.src} alt={label ? `${label.name}: ${label.dishes}` : ""} width={1000} height={Math.round(H[piece.key] * 1000)} sizes="420px" className="h-auto w-full" />
      {label && (
        <motion.div style={{ opacity: labelOpacity, x: labelX }}
          className="absolute left-[104%] top-[32%] w-[min(240px,38vw)] max-lg:left-[106%] max-lg:top-[22%] max-lg:w-[calc(50vw-30px)]">
          <span className="block h-px w-10 bg-terracotta max-lg:hidden" />
          <p className="mt-3 font-serif text-2xl text-canopy max-lg:mt-0 max-lg:leading-tight max-sm:text-lg">{label.name}</p>
          <p className="mt-1 text-[0.85rem] leading-snug text-ink-soft max-lg:text-[0.76rem] max-lg:leading-[1.3]">{label.dishes}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function TiffinStack({ locale }: { locale: Locale }) {
  const d = t(locale);
  const c = d.coast.tiffin;
  const reduce = useReduce();
  const ref = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(340);

  useEffect(() => {
    const fit = () => {
      const lg = window.innerWidth >= 1024;
      const avail = window.innerHeight - (lg ? 190 : 380); // header + padding (+ the text above, on phones)
      const max = lg ? 330 : window.innerWidth * 0.5;
      setW(Math.round(Math.max(140, Math.min(max, avail / FRAME))));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = scrollYProgress;
  // closed for the first stretch, opens through the middle, holds open at the end
  const scrolled = useTransform(eased, [0.12, 0.72], [0, 1], { clamp: true });
  // reduced motion: shown already open, nothing moves
  const fullyOpen = useMotionValue(1);
  const open = reduce ? fullyOpen : scrolled;
  const [stage, setStage] = useState(0);
  useMotionValueEvent(scrolled, "change", (v) => setStage(v < 0.08 ? 0 : v < 0.95 ? 1 : 2));

  // Closed stack, measured from the top of the dinner tier.
  const dinnerTop = 0;
  const lunchTop = dinnerTop + SEAT * w - H.Lunch * w;
  const bfTop = lunchTop + SEAT * w - H.Breakfast * w;
  const lidTop = bfTop + LID_SEAT * w - H.lid * w;
  const tops = { Dinner: dinnerTop, Lunch: lunchTop, Breakfast: bfTop, lid: lidTop };
  // Fully open, the lid has risen this far above its closed position.
  const lift = 3 * GAP * LID_EXTRA * w;
  const stackTop = -lidTop + lift; // offset so the open lid stays inside the frame
  const frameH = stackTop + H.Dinner * w;

  const label = (m: Meal) => { const [day, meal] = SHOWN[m]; return { name: MEAL_NAME[m][locale], dishes: WEEKLY_MENU.find((x) => x.day === day)!.meals[meal].map((id) => DISHES[id][locale]).join(", ") }; };

  return (
    <section ref={ref} aria-labelledby="tiffin-title" className="relative bg-paper" style={{ height: reduce ? "auto" : "260vh" }}>
      <div className={`${reduce ? "py-10" : "sticky top-0 h-[100svh]"} overflow-hidden`}>
        <div className="wrap grid h-full content-center items-center gap-6 pb-6 pt-[88px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:pb-8 lg:pt-[110px]">
          <div className="relative z-20 max-lg:text-center">
            <p className="text-[0.7rem] uppercase tracking-[0.3em] text-ink-soft">{c.eyebrow}</p>
            <h2 id="tiffin-title" className="mt-4 text-[clamp(2.2rem,4.6vw,4rem)] lg:mt-5">{c.title[0]}<em>{c.title[1]}</em></h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-soft max-lg:mx-auto lg:mt-8 lg:text-[1.05rem]">{c.lead}</p>
            <p className="mt-4 text-[0.72rem] uppercase tracking-[0.24em] text-terracotta-ink lg:mt-6" aria-hidden="true">{reduce ? "" : c.stages[stage]}</p>
          </div>
          <div className="relative flex justify-center">
            <div ref={box} className="relative max-lg:-translate-x-1/2" style={{ width: w, height: Math.max(0, frameH) }}>
              {/* shadow on the table under the carrier */}
              <div aria-hidden="true" className="absolute left-[2%] right-[2%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.28),transparent)]" style={{ top: stackTop + H.Dinner * w - 0.16 * w, height: 0.12 * w }} />
              {PIECES.map((p) => (
                <Tier key={p.key} piece={p} w={w} top={stackTop + tops[p.key]} open={open}
                  label={p.key === "lid" ? undefined : label(p.key)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

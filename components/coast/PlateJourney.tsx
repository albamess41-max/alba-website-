"use client";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { useReduce } from "@/lib/useReduce";
import Doodles, { type Spot } from "./Doodles";
import { PhotoPlate } from "./Plate";

/* Pier88's plate journey, made ALBA's: a pinned porcelain plate turns as you
   scroll; inside it the day moves from breakfast to lunch to dinner to the
   monthly plans. Polaroids of that part of the day drift past, dish doodles
   float around it. Scrolling stays native — the section is simply tall. */
type Stage = { title: string; script: string; body: string };
const PHOTOS = [
  ["/meals/tuesday-breakfast.webp", "/meals/wednesday-breakfast.webp"],
  ["/meals/fishfry-lunch.webp", "/meals/friday-chicken-lunch.webp"],
  ["/meals/monday-dinner.webp", "/meals/thursday-dinner.webp"],
  ["/meals/wednesday-lunch.webp", "/meals/saturday-breakfast.webp"],
];
const SPOTS: Spot[] = [
  { art: "appam", top: "12%", left: "6%", size: 70, rot: -12, hideOnPhone: true }, // would sit on the eyebrow on phones
  { art: "fish", top: "70%", left: "8%", size: 84, rot: 8, tone: "terracotta" },
  { art: "puttu", top: "18%", left: "86%", size: 64, rot: 10 },
  { art: "curry", top: "76%", left: "84%", size: 78, rot: -6 },
  { art: "dosa", top: "46%", left: "92%", size: 66, rot: 20, tone: "terracotta" },
  { art: "idiyappam", top: "44%", left: "2%", size: 60, rot: -4 },
];

function Polaroid({ src, p, i, side, alt }: { src: string; p: MotionValue<number>; i: number; side: 0 | 1; alt: string }) {
  // each stage owns a quarter of the scroll; its polaroids pass through during it
  const a = i / 4, b = (i + 1) / 4;
  // Keyframe offsets must stay inside 0–1 and never decrease (the browser runs these natively).
  const k = (xs: number[]) => xs.map((x) => Math.min(1, Math.max(0, x))).map((x, i, arr) => (i && x <= arr[i - 1] ? arr[i - 1] + 0.0001 : x));
  const y = useTransform(p, k([a - 0.06, a + 0.06, b - 0.06, b + 0.04]), ["70vh", "0vh", "0vh", "-80vh"]);
  const op = useTransform(p, k([a - 0.07, a + 0.02, b - 0.02, b + 0.05]), [0, 1, 1, 0]);
  const rot = side ? 6 - i : -7 + i;
  return (
    <motion.div style={{ y, opacity: op, rotate: rot }}
      className={`polaroid absolute w-[30vw] will-change-transform max-w-[230px] sm:w-[18vw] ${side ? "right-[4%] top-[58%] sm:right-[9%] sm:top-[52%]" : "left-[4%] top-[18%] sm:left-[9%] sm:top-[12%]"}`}>
      <div className="relative aspect-square overflow-hidden bg-paper">
        <Image src={src} alt={alt} fill sizes="230px" className="scale-[.9] object-contain" />
      </div>
    </motion.div>
  );
}

export default function PlateJourney({ stages, eyebrow, note, photoAlt }: { stages: Stage[]; eyebrow: string; note: string; photoAlt: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduce();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rotate = useTransform(p, [0, 1], [-30, 250]);
  const scale = useTransform(p, [0, 0.08, 0.92, 1], [0.86, 1, 1, 0.9]);
  const [stage, setStage] = useState(0);
  const progress = useTransform(p, [0, 1], [0, 1]);
  useMotionValueEvent(p, "change", (v) => {
    const s = Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length)));
    setStage((prev) => (prev === s ? prev : s));
  });

  if (reduce) {
    // No pinning or rotation: the four parts of the day, one after another.
    return (
      <section className="py-20">
        <div className="wrap grid gap-16">
          {stages.map((s) => (
            <div key={s.title} className="relative mx-auto aspect-square w-[min(560px,92vw)]">
              <PhotoPlate className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-[24%] grid place-items-center text-center">
                <div><h2 className="text-4xl sm:text-5xl">{s.title}<em>{s.script}</em></h2><p className="mt-4 text-sm text-ink-soft">{s.body}</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative" style={{ height: `${stages.length * 100 + 60}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Doodles spots={SPOTS} target={ref} />
        <p className="absolute left-5 top-24 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ink-soft sm:left-10">{eyebrow}</p>

        {PHOTOS.map((pair, i) => pair.map((src, side) => <Polaroid key={`${i}-${side}`} src={src} p={p} i={i} side={side as 0 | 1} alt={photoAlt} />))}

        <div className="absolute left-1/2 top-1/2 aspect-square w-[min(80vh,94vw)] -translate-x-1/2 -translate-y-1/2">
          <div aria-hidden="true" className="absolute inset-[-4%] translate-y-[5%] rounded-full bg-[radial-gradient(closest-side,rgba(41,44,38,.28),rgba(41,44,38,.1)_70%,transparent)]" />
          <motion.div className="absolute inset-0 will-change-transform" style={{ rotate, scale }}>
            <PhotoPlate className="h-full w-full" />
          </motion.div>
          <div className="absolute inset-[21%] grid place-items-center text-center">
            <AnimatePresence mode="wait">
              <motion.div key={stage} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4, ease: [0.22, 0.8, 0.24, 1] }}>
                <h2 className="text-[clamp(1.3rem,min(6vh,7.4vw),3.8rem)] text-canopy">{stages[stage].title}<em>{stages[stage].script}</em></h2>
                <p className="mx-auto mt-3 line-clamp-4 max-w-[30ch] text-[clamp(.75rem,min(1.8vh,3.1vw),.95rem)] leading-snug text-ink-soft sm:mt-4 sm:leading-relaxed">{stages[stage].body}</p>
              </motion.div>
            </AnimatePresence>
            {/* progress, as on the reference plate: 01 ——— / 04 */}
            <div className="absolute bottom-[6%] left-1/2 w-[46%] -translate-x-1/2 sm:bottom-[12%]" aria-hidden="true">
              <div className="flex justify-between text-[0.72rem] tracking-[0.2em] text-ink-soft">
                <span>0{stage + 1}</span><span>/ 0{stages.length}</span>
              </div>
              <div className="mt-1.5 h-px w-full bg-canopy/15">
                <motion.div className="h-px origin-left bg-canopy" style={{ scaleX: progress }} />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-5 max-w-[260px] sm:left-10">
          <span className="mb-3 block h-px w-24 bg-canopy/30" />
          <p className="text-[0.95rem] leading-relaxed text-ink-soft">{note}</p>
        </div>
      </div>
    </section>
  );
}

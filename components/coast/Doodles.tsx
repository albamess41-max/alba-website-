"use client";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import DishArt from "@/components/DishArt";
import { useReduce } from "@/lib/useReduce";
import type { Art } from "@/lib/content";

/* Hand-drawn dish doodles scattered around a scene (Pier88's green line art,
   ALBA's own dishes). Each drifts and turns gently with the scroll. */
export type Spot = { art: Art; top: string; left: string; size: number; rot: number; tone?: "sage" | "terracotta" | "ivory"; hideOnPhone?: boolean };

function Doodle({ s, p, i }: { s: Spot; p: MotionValue<number>; i: number }) {
  const reduce = useReduce();
  const y = useTransform(p, [0, 1], [40 * ((i % 3) - 1) + 30, -40 * ((i % 3) - 1) - 30]);
  const r = useTransform(p, [0, 1], [s.rot - 8, s.rot + 8]);
  const color = s.tone === "terracotta" ? "text-terracotta" : s.tone === "ivory" ? "text-ivory/40" : "text-[#7C9A6E]";
  return (
    <motion.div className={`pointer-events-none absolute will-change-transform ${color} ${s.hideOnPhone ? "max-sm:hidden" : ""}`} style={{ top: s.top, left: s.left, width: s.size, height: s.size, ...(reduce ? { rotate: s.rot } : { y, rotate: r }) }}>
      <DishArt art={s.art} accent="currentColor" strokeWidth={1.3} className="h-full w-full" />
    </motion.div>
  );
}

export default function Doodles({ spots, target }: { spots: Spot[]; target: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  return <>{spots.map((s, i) => <Doodle key={i} s={s} p={scrollYProgress} i={i} />)}</>;
}

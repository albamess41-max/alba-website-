"use client";
import { useReduce } from "@/lib/useReduce";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/* The chapter's time of day in huge outlined serif, drifting sideways as the
   chapter scrolls past — an editorial motion graphic, purely decorative. */
export default function DriftWord({ word, dark = false, direction = 1 }: { word: string; dark?: boolean; direction?: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], direction === 1 ? ["6%", "-24%"] : ["-24%", "6%"]);
  // Outlined type: only the stroke carries colour, so it stays a whisper on light and dark chapters.
  const stroke = `1px ${dark ? "rgba(245,240,230,.11)" : "rgba(24,61,50,.10)"}`;

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-8 select-none overflow-hidden">
      <motion.p style={{ x: reduce ? 0 : x, WebkitTextStroke: stroke }}
        className="whitespace-nowrap font-serif text-[9rem] italic leading-[1.1] text-transparent sm:text-[15rem] lg:text-[19rem]">
        {word} · {word}
      </motion.p>
    </div>
  );
}

"use client";
import { useReduce } from "@/lib/useReduce";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/* The closing image of the day: sun-rings rising over a horizon line as the
   final section enters — the bookend to the sun-line drawn in the opening. */
const RINGS = [26, 44, 62, 80, 98, 116, 134];

export default function RisingSun({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const rise = useTransform(p, [0, 1], ["58%", "0%"]);
  const glow = useTransform(p, [0.3, 1], [0, 1]);
  const draw = useTransform(p, [0, 0.9], [0.15, 1]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <motion.svg viewBox="0 0 300 150" fill="none" className="block w-full" style={reduce ? { y: 0 } : { y: rise }}>
        {RINGS.map((r, i) => (
          <motion.circle key={r} cx="150" cy="150" r={r} stroke="rgba(245,240,230,.2)" strokeWidth={i === 3 ? 0.9 : 0.5}
            style={reduce ? { pathLength: 1 } : { pathLength: draw, rotate: 180, transformOrigin: "150px 150px" }} />
        ))}
        <motion.circle cx="150" cy="150" r="16" fill="#D9AD55" style={reduce ? { opacity: 0.85 } : { opacity: glow }} />
      </motion.svg>
      <div className="h-px w-full bg-ivory/20" />
    </div>
  );
}

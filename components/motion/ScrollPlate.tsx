"use client";
import { useReduce } from "@/lib/useReduce";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

/* A plate being set down: as the chapter scrolls through, the plate turns a
   few degrees and settles, and rings ripple outward around it. */
const RINGS = [34, 40, 46, 52, 58];

export default function ScrollPlate({ src, alt, dark = false, caption }: { src: string; alt: string; dark?: boolean; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(raw, { stiffness: 90, damping: 24, restDelta: 0.0005 });

  const rotate = useTransform(p, [0, 0.5, 1], [-14, 0, 8]);
  const y = useTransform(p, [0, 0.5, 1], [60, 0, -40]);
  const scale = useTransform(p, [0, 0.45, 1], [0.88, 1, 0.97]);
  const ringScale = useTransform(p, [0.1, 0.55], [0.72, 1]);
  const ringOpacity = useTransform(p, [0.1, 0.4, 0.9, 1], [0, 1, 1, 0.4]);
  const draw = useTransform(p, [0.12, 0.6], [0, 1]);

  const ringColor = dark ? "rgba(245,240,230,.16)" : "rgba(200,117,82,.32)";

  return (
    <figure ref={ref} className="relative mx-auto w-full max-w-[460px]">
      <motion.svg viewBox="0 0 120 120" aria-hidden="true" fill="none" className="absolute -inset-[24%] w-[148%] max-w-none"
        style={reduce ? { scale: 1, opacity: 1 } : { scale: ringScale, opacity: ringOpacity }}>
        {RINGS.map((r, i) => (
          <motion.circle key={r} cx="60" cy="60" r={r} stroke={ringColor} strokeWidth={i === 2 ? 0.45 : 0.25}
            style={reduce ? { pathLength: 1 } : { pathLength: draw, rotate: -90, transformOrigin: "60px 60px" }} />
        ))}
      </motion.svg>
      <motion.div style={reduce ? { rotate: 0, y: 0, scale: 1 } : { rotate, y, scale }} className="relative">
        <Image src={src} alt={alt} width={214} height={214} sizes="(min-width: 1024px) 460px, 80vw"
          className="h-auto w-full drop-shadow-[0_40px_50px_rgba(16,41,31,.28)]" />
      </motion.div>
      <figcaption className={`relative mt-8 text-center text-[0.78rem] uppercase tracking-[0.24em] ${dark ? "text-ivory/60" : "text-ink-soft"}`}>{caption}</figcaption>
    </figure>
  );
}

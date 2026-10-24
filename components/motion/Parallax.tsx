"use client";
import { useReduce } from "@/lib/useReduce";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/* Moves its children against the scroll by `distance` px over the time the
   element crosses the viewport. Optional fade/scale for leaving the hero. */
export default function Parallax({
  children, distance = 80, scaleTo, fadeOut = false, className = "", offset = ["start end", "end start"],
}: {
  children: ReactNode; distance?: number; scaleTo?: number; fadeOut?: boolean; className?: string;
  offset?: ["start end" | "start start", "end start"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], offset[0] === "start start" ? [0, distance] : [distance / 2, -distance / 2]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, scaleTo ?? 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, fadeOut ? 0 : 1]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? { y: 0, scale: 1, opacity: 1 } : { y, scale, opacity }}>
      {children}
    </motion.div>
  );
}

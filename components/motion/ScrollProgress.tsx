"use client";
import { motion, useScroll } from "motion/react";

/* A hairline of ochre along the bottom of the header that fills as you read. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ochre"
      style={{ scaleX: scrollYProgress }} />
  );
}

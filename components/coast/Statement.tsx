"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useReduce } from "@/lib/useReduce";

/* A full-bleed photograph with one line in thin capitals and a script phrase
   laid across it — "COME FOR THE FOOD / stay for the comfort". */
export default function Statement({ lines, src, alt = "" }: { lines: string[]; src: string; alt?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduce();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(p, [0, 1], [1.18, 1]);
  const y = useTransform(p, [0, 1], ["-8%", "8%"]);
  const textY = useTransform(p, [0, 1], [80, -80]);
  return (
    <section ref={ref} className="on-dark relative h-[92svh] min-h-[520px] overflow-hidden bg-canopy-deep">
      <motion.div className="absolute inset-0 will-change-transform" style={reduce ? undefined : { scale, y }}>
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,41,31,.35),rgba(16,41,31,.7))]" />
      <motion.h2 className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-5 text-center text-[clamp(2.6rem,7.5vw,7rem)] text-ivory"
        style={reduce ? undefined : { y: textY }}>
        {lines[0]}<em className="!mx-auto !ml-[35%] !text-ochre">{lines[1]}</em>
      </motion.h2>
    </section>
  );
}

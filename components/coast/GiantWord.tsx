"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useReduce } from "@/lib/useReduce";

/* Pier88's APERITIVO moment: one giant word with an object breaking through it.
   Here: EVERYDAY over real banana leaves, with a plate rising through the letters. */
export default function GiantWord({ word, body }: { word: string; body: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduce();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const plateY = useTransform(p, [0, 1], ["10%", "-10%"]);
  const plateR = useTransform(p, [0, 1], [-25, 25]);
  const leafL = useTransform(p, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="on-dark relative overflow-hidden bg-canopy-deep py-24 sm:py-32">
      <motion.div className="absolute inset-[-8%_0]" style={reduce ? undefined : { y: leafL }}>
        <Image src="/scenery/leaves.webp" alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,41,31,.45),rgba(16,41,31,.78))]" />

      <div className="relative mx-auto grid max-w-[1400px] place-items-center px-4">
        <p aria-hidden="true" className="caps whitespace-nowrap text-center text-[19vw] leading-[0.85] text-ivory tracking-[0.01em] [text-shadow:0_6px_30px_rgba(0,0,0,.35)] lg:text-[17vw]">
          {word}
        </p>
        <motion.div className="absolute left-1/2 top-[64%] w-[min(38vw,360px)] -translate-x-1/2 will-change-transform" style={reduce ? undefined : { y: plateY, rotate: plateR }}>
          <div aria-hidden="true" className="absolute inset-[-6%] translate-y-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,.15)_70%,transparent)]" />
          <Image src="/meals/wednesday-lunch.webp" alt="" width={900} height={900} sizes="420px" className="relative h-auto w-full" />
        </motion.div>
      </div>
      <p data-reveal className="relative mx-auto mt-[min(46vw,23rem)] max-w-sm px-5 text-center text-[1.05rem] leading-relaxed text-ivory/90 sm:mt-[min(30vw,22rem)]">{body}</p>
      <h2 className="sr-only">{word}</h2>
    </section>
  );
}

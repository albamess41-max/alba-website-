"use client";
import { useReduce } from "@/lib/useReduce";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

/* The signature motion graphic: while the visitor is inside the three
   chapters, a small horizon appears and a sun travels across it from
   morning to evening, following the scroll. Tap a label to jump. */
const STOPS = ["morning", "midday", "evening"];
const CX = 60, CY = 46, R = 38; // the sun's arc in the 120×56 widget
const LINE = 0.55;               // the "reading line": 55% down the viewport

export default function DayJourney({ children, labels, navLabel }: { children: ReactNode; labels: string[]; navLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { scrollY } = useScroll();

  // Progress through the day, measured per chapter: each chapter owns one third
  // of the arc whatever its height, so the sun reaches noon exactly as Midday begins.
  const day = useMotionValue(0);
  const [stop, setStop] = useState(0);
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", () => {
    const line = window.innerHeight * LINE;
    const rects = STOPS.map((id) => document.getElementById(id)?.getBoundingClientRect());
    if (rects.some((r) => !r)) return;
    const first = rects[0]!, last = rects[2]!;
    setVisible(first.top < line && last.bottom > window.innerHeight * 0.85);
    let i = rects.findLastIndex((r) => r!.top <= line);
    if (i < 0) i = 0;
    const r = rects[i]!;
    const within = Math.min(1, Math.max(0, (line - r.top) / r.height));
    day.set((i + within) / STOPS.length);
    setStop(i);
  });

  const p = useSpring(day, { stiffness: 120, damping: 26, restDelta: 0.0005 });
  // Sun along a half circle: angle π (east horizon) → 0 (west horizon).
  const angle = useTransform(p, [0, 1], [Math.PI * 0.94, Math.PI * 0.06]);
  const sx = useTransform(angle, (a) => CX + R * Math.cos(a));
  const sy = useTransform(angle, (a) => CY - R * Math.sin(a));
  const trail = useTransform(p, [0, 1], [0.04, 0.96]);
  // Warm at dawn, bright at noon, deep terracotta at dusk.
  const sunFill = useTransform(p, [0, 0.5, 1], ["#E8B977", "#D9AD55", "#C87552"]);

  return (
    <div ref={ref} className="relative">
      {children}
      {!reduce && (
        <AnimatePresence>
          {visible && (
            <motion.nav aria-label={navLabel}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 0.8, 0.24, 1] }}
              className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-40 flex print:hidden items-center gap-3 rounded-full border border-canopy/10 bg-ivory/90 py-2 pl-3 pr-4 shadow-[0_14px_40px_-18px_rgba(16,41,31,.6)] backdrop-blur-md">
              <svg viewBox="0 0 120 56" className="h-9 w-[78px]" aria-hidden="true" fill="none">
                <path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}`} stroke="rgba(24,61,50,.18)" strokeWidth="1.2" strokeDasharray="2 3" />
                <motion.path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}`} stroke="#C87552" strokeWidth="1.4" style={{ pathLength: trail }} />
                <line x1="6" y1={CY} x2="114" y2={CY} stroke="#183D32" strokeWidth="1.2" />
                <motion.circle r="6.5" style={{ cx: sx, cy: sy, fill: sunFill }} />
              </svg>
              <ol className="flex items-center gap-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em]">
                {STOPS.map((id, i) => (
                  <li key={id} className={i === stop ? "" : "hidden sm:block"}>
                    <a href={`#${id}`} aria-current={i === stop ? "step" : undefined}
                      className={`block rounded-full px-2 py-1.5 transition-colors ${i === stop ? "bg-canopy text-ivory" : "text-ink-soft hover:text-canopy"}`}>
                      {labels[i]}
                    </a>
                  </li>
                ))}
              </ol>
            </motion.nav>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

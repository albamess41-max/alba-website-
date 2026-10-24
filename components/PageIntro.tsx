import type { ReactNode } from "react";
import Rings from "./Rings";

/* Inner-page opening: editorial and asymmetric, on ivory — the sun-ring
   rising off the right edge ties every page back to the home page. */
export default function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="grain relative overflow-hidden border-b border-canopy/10">
      <Rings variant="sun" className="pointer-events-none absolute -right-40 bottom-0 w-[640px] max-w-none text-terracotta/25 sm:-right-24" />
      <div className="wrap relative pb-16 pt-16 sm:pb-24 sm:pt-24">
        <div className="hero-in max-w-3xl">
          {/* The H1 carries the page's subject (the eyebrow line) and its display title together. */}
          <h1 style={{ ["--d" as string]: 0 }}>
            <span className="eyebrow block">{eyebrow}</span>
            <span className="mt-5 block text-[2.75rem] leading-[1.02] sm:text-7xl">{title}</span>
          </h1>
          {children && <div className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft" style={{ ["--d" as string]: 2 }}>{children}</div>}
        </div>
      </div>
    </section>
  );
}

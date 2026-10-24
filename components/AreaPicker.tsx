"use client";
import { useReduce } from "@/lib/useReduce";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AREAS, MSG, wa, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { ArrowIcon, WhatsAppIcon } from "./icons";

/* Five areas as an editorial index. Choosing one prepares a WhatsApp
   enquiry that names it — the enquiry is the honest next step, not a promise. */
export default function AreaPicker({ locale }: { locale: Locale }) {
  const d = t(locale).areas;
  const [area, setArea] = useState<string | null>(null);
  const reduce = useReduce();

  return (
    <ul className="border-t border-canopy/15">
      {AREAS.map((a, i) => {
        const on = area === a.en;
        return (
          <li key={a.en} data-reveal style={{ ["--d" as string]: i }} className="border-b border-canopy/15">
            <button type="button" onClick={() => setArea(on ? null : a.en)} aria-expanded={on}
              className="group flex w-full items-center gap-5 py-5 text-left text-canopy sm:py-6">
              <span className="w-8 text-sm tabular-nums text-ink-soft">0{i + 1}</span>
              <span className="transition-transform duration-300 ease-(--ease-alba) group-hover:translate-x-1.5">
                <span className="block font-serif text-3xl sm:text-[2.6rem]">{a[locale]}</span>
                {locale === "ml" && <span className="alt-name" lang="en-IN">{a.en}</span>}
              </span>
              <span className={`ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${on ? "border-terracotta bg-terracotta text-white" : "border-canopy/20"}`}>
                <ArrowIcon className={`transition-transform ${on ? "rotate-90" : ""}`} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 0.8, 0.24, 1] }} className="overflow-hidden">
                  <div className="flex flex-wrap items-center gap-4 pb-7 pl-[52px]">
                    <p className="max-w-md text-[0.95rem] text-ink-soft">{d.ask(a[locale])}</p>
                    <a href={wa(MSG.area(a, locale))} target="_blank" rel="noopener" className="btn btn-warm">
                      <WhatsAppIcon width={18} height={18} /> {d.askBtn(a[locale])}
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

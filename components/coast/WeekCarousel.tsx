"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, WEEKLY_MENU, plateAlt, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";

/* "Days by the sea" → "A week at ALBA": Monday to Saturday as cards in a
   horizontal strip — drag, swipe, trackpad, the arrow buttons or the keyboard.
   A vertical mouse wheel always scrolls the page (never hijacked), so moving
   down and up past this section stays smooth. The progress line is written
   straight to the DOM; React only re-renders when the day number changes. */
export default function WeekCarousel({ locale }: { locale: Locale }) {
  const d = t(locale);
  const c = d.coast;
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [view, setView] = useState({ index: 0, start: true, end: false });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  useEffect(() => {
    const el = track.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.08, p)})`;
      const next = { index: Math.round(p * (WEEKLY_MENU.length - 1)), start: el.scrollLeft <= 1, end: el.scrollLeft >= max - 1 };
      setView((v) => (v.index === next.index && v.start === next.start && v.end === next.end ? v : next));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    // Sideways trackpad / Shift+wheel gestures belong to the strip: keep them away from the
    // page's smooth-scroll layer so they move the cards natively. Vertical wheel passes through.
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) e.stopPropagation(); };
    update();
    el.addEventListener("scroll", on, { passive: true });
    el.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("scroll", on); el.removeEventListener("wheel", wheel); window.removeEventListener("resize", on); };
  }, []);

  // Mouse drag. Snapping is switched off while dragging (it would pull the strip back
  // under the cursor) and restored on release so it settles on the nearest card.
  const down = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current!.scrollLeft, moved: false };
    track.current!.style.scrollSnapType = "none";
    track.current!.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    track.current!.scrollLeft = drag.current.left - dx;
  };
  const up = (e: PointerEvent) => {
    if (!drag.current) return;
    drag.current = null;
    const el = track.current!;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    el.style.scrollSnapType = "";
  };
  const step = (dir: 1 | -1) => {
    const el = track.current!;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 340) + 20), behavior: "smooth" });
  };
  const current = view.index + 1;

  return (
    <section aria-labelledby="week-title" className="overflow-hidden py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[minmax(380px,calc((100vw-1200px)/2+440px))_1fr] lg:gap-10">
        <div className="wrap lg:mr-0 lg:max-w-none lg:pl-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:pr-0">
          <h2 id="week-title" data-reveal className="text-[clamp(2.2rem,3.4vw,3.2rem)]">{c.weekTitle[0]}<em>{c.weekTitle[1]}</em></h2>
          <p data-reveal className="mt-8 max-w-sm text-[1.05rem] leading-relaxed text-ink-soft">{c.weekLead}</p>
          <p className="mt-4 max-w-sm text-[0.85rem] text-ink-soft">{c.photosNote}</p>
          <p className="mt-10 hidden font-serif text-4xl text-canopy lg:block" aria-live="polite">
            {String(current).padStart(2, "0")}<span className="ml-2 align-middle text-sm text-ink-soft">/ 0{WEEKLY_MENU.length}</span>
          </p>
        </div>

        {/* min-w-0: without it the grid column grows to fit every card and nothing can scroll */}
        <div className="min-w-0">
          <div ref={track} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            tabIndex={0} role="region" aria-label={c.weekTitle[0]}
            onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } }}
            className="no-scrollbar flex cursor-grab select-none snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-4 active:cursor-grabbing lg:scroll-px-0 lg:px-0 lg:pr-[10vw]">
            {WEEKLY_MENU.map((w, i) => (
              <article key={w.day} className="group flex w-[78vw] max-w-[360px] shrink-0 snap-start flex-col border border-canopy/12 bg-white/70 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-35px_rgba(16,41,31,.5)] sm:w-[340px]">
                <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                  {/* breakfast and dinner tucked behind the day's lunch */}
                  <Image src={w.plates.Breakfast} alt={plateAlt(w.day, "Breakfast", locale)} width={900} height={900} sizes="160px" draggable={false}
                    className="absolute left-[-4%] top-[12%] w-[46%] transition-transform duration-700 group-hover:-translate-x-2 group-hover:-rotate-6" />
                  <Image src={w.plates.Dinner} alt={plateAlt(w.day, "Dinner", locale)} width={900} height={900} sizes="160px" draggable={false}
                    className="absolute right-[-4%] top-[12%] w-[46%] transition-transform duration-700 group-hover:translate-x-2 group-hover:rotate-6" />
                  <Image src={w.plates.Lunch} alt={d.home.plateAlt(DAY_NAME[w.day][locale])} width={900} height={900} sizes="240px" draggable={false}
                    className="absolute left-1/2 top-[6%] w-[64%] -translate-x-1/2 transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 bg-ivory/90 px-2.5 py-1 text-[0.72rem] tracking-[0.2em] text-canopy">0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="caps text-3xl text-canopy">{DAY_NAME[w.day][locale]}</h3>
                  <dl className="mt-5 space-y-3 text-[0.9rem]">
                    {MEALS.map((m) => (
                      <div key={m} className="grid grid-cols-[88px_1fr] gap-3">
                        <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-terracotta-ink">{d.times[m]}</dt>
                        <dd className="leading-snug text-ink">{w.meals[m].map((id) => DISHES[id][locale]).join(", ")}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-auto border-t border-canopy/10 pt-4 text-[0.72rem] uppercase tracking-[0.2em] text-ink-soft">
                    {MEALS.map((m) => MEAL_NAME[m][locale]).join(" / ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="wrap mt-6 flex items-center gap-4 lg:mx-0 lg:px-0 lg:pr-[10vw]">
            <span className="text-xs tracking-[0.2em] text-ink-soft lg:hidden">{String(current).padStart(2, "0")} / 0{WEEKLY_MENU.length}</span>
            <span className="relative h-px flex-1 bg-canopy/15"><span ref={bar} className="absolute inset-0 origin-left bg-canopy will-change-transform" style={{ transform: "scaleX(0.08)" }} /></span>
            <span className="hidden text-[0.72rem] uppercase tracking-[0.25em] text-ink-soft sm:inline">{c.weekDrag}</span>
            <span className="flex gap-2">
              {([-1, 1] as const).map((dir) => (
                <button key={dir} type="button" onClick={() => step(dir)} aria-label={dir === 1 ? "Next day" : "Previous day"}
                  disabled={dir === 1 ? view.end : view.start}
                  className="grid h-11 w-11 place-items-center rounded-full border border-canopy/25 text-canopy transition hover:border-canopy hover:bg-canopy hover:text-ivory disabled:pointer-events-none disabled:opacity-30">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={dir === -1 ? { transform: "scaleX(-1)" } : undefined}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

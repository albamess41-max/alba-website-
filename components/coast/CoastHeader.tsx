"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { localePath, stripLocale, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { useReduce } from "@/lib/useReduce";
import MenuIndex from "./MenuIndex";

/* After pier88coast: two quiet links on the left, the logo centred, a menu
   button on the right that opens a full-screen index.
   The header is transparent everywhere. It reads what is underneath it and
   switches ink: ivory over dark sections, canopy green (and the ink logo) over
   cream. It always stays in place; once content scrolls under it a soft
   gradient — not a blur, which is costly to scroll — keeps the links crisp. */

/** Is the page dark at this point? Walks up from the element under it. */
function darkAt(x: number, y: number, skip: HTMLElement | null) {
  const el = document.elementsFromPoint(x, y).find((e) => !skip?.contains(e) && !(e as HTMLElement).closest("[data-floating]"));
  for (let n = el as HTMLElement | null; n && n !== document.body; n = n.parentElement) {
    if (n.classList.contains("on-dark")) return true;
    const bg = getComputedStyle(n).backgroundColor;
    // computed colours arrive as rgb()/rgba(), or color(srgb …) for translucent Tailwind colours
    const m = bg.match(/rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/);
    const s = bg.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/);
    const [r, g, b, a] = m ? [+m[1], +m[2], +m[3], m[4] ?? "1"] : s ? [+s[1] * 255, +s[2] * 255, +s[3] * 255, s[4] ?? "1"] : [0, 0, 0, "0"];
    if (+a > 0.5) return 0.2126 * r + 0.7152 * g + 0.0722 * b < 120;
  }
  return false;
}
export default function CoastHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const path = stripLocale(pathname);
  const d = t(locale);
  const reduce = useReduce();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const other: Locale = locale === "en" ? "ml" : "en";
  const overHero = path === "/" && !scrolled && !open;

  useEffect(() => setOpen(false), [pathname]);
  // One rAF-throttled pass per scroll: is the page under the header dark or light?
  // State only changes when an answer changes, so React rarely re-renders.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 40);
      setDark(darkAt(window.innerWidth / 2, 40, headerRef.current));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const ink = open || dark; // ivory ink over dark ground
  const small = `text-[0.78rem] uppercase tracking-[0.18em] transition-colors duration-500 ${ink ? "hover:text-ochre" : "hover:text-terracotta-ink"}`;

  return (
    <>
      <header ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${ink ? "text-ivory" : "text-canopy"}`}>
        {/* a soft fade behind the bar once it sits over content — cream over light, deep green over dark */}
        <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-[150%] transition-opacity duration-500 ${scrolled && !open ? "opacity-100" : "opacity-0"} ${ink ? "bg-[linear-gradient(180deg,rgba(16,41,31,.72),rgba(16,41,31,.38)_55%,rgba(16,41,31,0))]" : "bg-[linear-gradient(180deg,rgba(245,240,230,.96),rgba(245,240,230,.7)_55%,rgba(245,240,230,0))]"}`} />
        <div className={`relative mx-auto flex max-w-[1600px] items-center justify-between px-5 transition-[height] duration-500 sm:px-10 ${overHero ? "h-24" : "h-[72px]"}`}>
          <nav aria-label="Quick links" className="hidden gap-7 md:flex">
            <Link href={localePath(locale, "/menu")} className={small}>{d.nav.menu}</Link>
            <Link href={localePath(locale, "/healthy")} className={small}>{d.nav.healthy}</Link>
            <Link href={localePath(locale, "/meal-plans")} className={small}>{d.nav.plans}</Link>
          </nav>
          <Link href={localePath(locale, "/")} aria-label="ALBA MESS — home" className="absolute left-1/2 -translate-x-1/2">
            <span className={`relative block transition-[width] duration-500 ${overHero ? "w-[84px]" : "w-[58px]"}`}>
              <Image src="/alba-lockup.png" alt="ALBA MESS" width={140} height={140} priority className={`h-auto w-full transition-opacity duration-500 ${ink ? "opacity-100" : "opacity-0"}`} />
              <Image src="/alba-lockup-ink.png" alt="" aria-hidden="true" width={140} height={140} className={`absolute inset-0 h-auto w-full transition-opacity duration-500 ${ink ? "opacity-0" : "opacity-100"}`} />
            </span>
          </Link>
          <div className="ml-auto flex items-center gap-5">
            <Link href={localePath(other, path)} hrefLang={other === "ml" ? "ml-IN" : "en-IN"} lang={other === "ml" ? "ml-IN" : "en-IN"} aria-label={d.otherLangLabel}
              className={`hidden sm:inline ${small}`}>{d.otherLang}</Link>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="index" aria-label={open ? d.closeMenu : d.openMenu}
              className="group flex h-11 min-w-11 items-center justify-end gap-3">
              <span className={`hidden sm:inline ${small}`}>{open ? d.coast.closeBtn : d.coast.menuBtn}</span>
              <span className="relative block h-3 w-9">
                <span className={`absolute right-0 h-px bg-current transition-all duration-300 ${open ? "top-1.5 w-9 rotate-[20deg]" : "top-0 w-9"}`} />
                <span className={`absolute right-0 h-px bg-current transition-all duration-300 ${open ? "top-1.5 w-9 -rotate-[20deg]" : "top-3 w-6 group-hover:w-9"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="index" role="dialog" aria-modal="true" aria-label={d.coast.menuBtn}
            initial={reduce ? false : { clipPath: "circle(0% at 95% 4%)" }} animate={{ clipPath: "circle(150% at 95% 4%)" }} exit={reduce ? undefined : { clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent className="on-dark fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-canopy-deep pt-28 text-ivory">
            <MenuIndex locale={locale} path={path} other={other} reduce={reduce} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

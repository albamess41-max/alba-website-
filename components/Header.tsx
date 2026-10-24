"use client";
import { useReduce } from "@/lib/useReduce";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { MSG, localePath, stripLocale, wa, type Locale } from "@/lib/content";
import { NAV_ITEMS, t } from "@/lib/i18n";
import { WhatsAppIcon } from "./icons";
import ScrollProgress from "./motion/ScrollProgress";

/* The other language's version of the page you're on. */
function LangSwitch({ locale, path, className = "" }: { locale: Locale; path: string; className?: string }) {
  const other: Locale = locale === "en" ? "ml" : "en";
  const d = t(locale);
  return (
    <Link href={localePath(other, path)} hrefLang={other === "ml" ? "ml-IN" : "en-IN"} lang={other === "ml" ? "ml-IN" : "en-IN"}
      aria-label={d.otherLangLabel} className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/25 px-4 text-[0.88rem] text-ivory transition hover:border-ochre hover:text-ochre ${className}`}>
      <span aria-hidden="true" className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ivory/50">{locale === "en" ? "EN" : "ML"}</span>
      <span aria-hidden="true" className="h-3 w-px bg-ivory/25" />
      {d.otherLang}
    </Link>
  );
}

export default function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const path = stripLocale(pathname);
  const d = t(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReduce();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const wide = locale === "ml" ? "2xl:block" : "xl:block";
  const narrow = locale === "ml" ? "2xl:hidden" : "xl:hidden";
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 bg-canopy text-ivory transition-shadow duration-300 ${scrolled ? "shadow-[0_10px_30px_-12px_rgba(16,41,31,.6)]" : ""}`}>
      <div className={`wrap flex items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? "h-[68px]" : "h-[84px]"}`}>
        <Link href={localePath(locale, "/")} aria-label="ALBA MESS — home" className="shrink-0">
          <Image src="/alba-lockup.png" alt="ALBA MESS" width={120} height={120} priority
            className={`h-auto transition-[width] duration-300 ${scrolled ? "w-[58px]" : "w-[70px]"}`} />
        </Link>

        <nav aria-label="Main" className={`hidden ${wide}`}>
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((n) => (
              <li key={n.href}>
                <Link href={localePath(locale, n.href)} aria-current={current(n.href) ? "page" : undefined}
                  className={`relative whitespace-nowrap py-2 text-[0.9rem] transition-colors hover:text-ochre ${current(n.href) ? "text-ochre after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-ochre" : "text-ivory/85"}`}>
                  {d.nav[n.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch locale={locale} path={path} className="hidden sm:inline-flex" />
          <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="btn hidden bg-ochre px-5 text-canopy-deep hover:bg-[#e6bf6c] md:inline-flex">
            <WhatsAppIcon /> <span className="whitespace-nowrap">{d.enquireWa}</span>
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav"
            className={`grid h-11 w-11 place-items-center rounded-full border border-ivory/30 ${narrow}`} aria-label={open ? d.closeMenu : d.openMenu}>
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-ivory transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-5 bg-ivory transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <ScrollProgress />

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Main"
            initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 0.8, 0.24, 1] }}
            className={`fixed inset-x-0 bottom-0 ${scrolled ? "top-[68px]" : "top-[84px]"} overflow-y-auto bg-canopy px-5 pb-10 pt-6 ${narrow}`}>
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {NAV_ITEMS.map((n, i) => (
                <motion.li key={n.href} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link href={localePath(locale, n.href)} aria-current={current(n.href) ? "page" : undefined}
                    className={`flex min-h-14 items-center font-serif text-2xl ${current(n.href) ? "text-ochre" : "text-ivory"}`}>
                    {d.nav[n.key]}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" className="btn w-full bg-ochre text-canopy-deep">
                <WhatsAppIcon /> {d.enquireWa}
              </a>
              <LangSwitch locale={locale} path={path} className="justify-center sm:hidden" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

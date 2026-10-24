import Link from "next/link";
import { headers } from "next/headers";
import Rings from "@/components/Rings";
import { localePath, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";

export const metadata = { title: "Page not found", robots: { index: false } };

export default async function NotFound() {
  // not-found receives no params; middleware passes the language in a request header.
  const locale: Locale = (await headers()).get("x-alba-locale") === "ml" ? "ml" : "en";
  const d = t(locale).notFound;
  return (
    <section className="grain relative grid min-h-[70vh] place-items-center overflow-hidden py-24 text-center">
      <Rings className="pointer-events-none absolute w-[560px] max-w-none text-terracotta/25" />
      <div className="relative px-5">
        <p className="eyebrow">404</p>
        <h1 className="mt-5 text-5xl sm:text-6xl">{d.title}</h1>
        <p className="mx-auto mt-5 max-w-md text-ink-soft">{d.lead}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href={localePath(locale, "/menu")} className="btn btn-primary">{d.menu}</Link>
          <Link href={localePath(locale, "/meal-plans")} className="btn btn-outline">{d.plans}</Link>
        </div>
      </div>
    </section>
  );
}

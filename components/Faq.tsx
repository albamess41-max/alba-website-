import { FAQS, type Locale } from "@/lib/content";

export default function Faq({ locale }: { locale: Locale }) {
  return (
    <div className="divide-y divide-canopy/12 border-y border-canopy/12">
      {FAQS.map((f) => (
        <details key={f.q.en} className="group py-2">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-xl text-canopy sm:text-2xl [&::-webkit-details-marker]:hidden">
            {f.q[locale]}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-canopy/20 text-terracotta transition group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="max-w-2xl pb-5 text-ink-soft">{f.a[locale]}</p>
        </details>
      ))}
    </div>
  );
}

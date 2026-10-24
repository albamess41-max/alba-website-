import type { ReactNode } from "react";
import PageIntro from "./PageIntro";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageIntro eyebrow="ALBA MESS" title={title} />
      <section className="py-16 sm:py-24">
        <div className="wrap max-w-3xl space-y-5 text-ink-soft [&_h2]:mt-10 [&_h2]:text-2xl [&_a]:underline">
          {children}
        </div>
      </section>
    </>
  );
}

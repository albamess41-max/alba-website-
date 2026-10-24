import Image from "next/image";
import { SITE } from "@/lib/content";

/* The opening moment: wordmark on canopy green, a sun-line draws beneath it,
   the tagline settles, and the curtain lifts onto the ivory page. CSS-only
   (see .intro in globals.css) so it can never delay or hide content. */
export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="flex flex-col items-center text-center">
        <Image src="/alba-lockup.png" alt="" width={200} height={200} priority className="mark h-auto w-[180px]" />
        <svg viewBox="0 0 220 40" className="mt-2 w-[220px] text-ochre" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path className="sun" d="M0 36h70a40 40 0 0 1 80 0h70" />
        </svg>
        <p lang="en" className="tag mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-ivory/80">{SITE.tagline}</p>
      </div>
    </div>
  );
}

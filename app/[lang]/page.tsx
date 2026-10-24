import AreaPicker from "@/components/AreaPicker";
import PlanBuilder from "@/components/coast/PlanBuilder";
import GiantWord from "@/components/coast/GiantWord";
import OpeningStatement from "@/components/coast/OpeningStatement";
import TwoWays from "@/components/coast/TwoWays";
import HealthyShowcase from "@/components/coast/HealthyShowcase";
import Image from "next/image";
import HeroTable from "@/components/coast/HeroTable";
import PlateJourney from "@/components/coast/PlateJourney";
import RippleCta from "@/components/coast/RippleCta";
import Statement from "@/components/coast/Statement";
import TiffinStack from "@/components/coast/TiffinStack";
import TodayTomorrow from "@/components/coast/TodayTomorrow";
import WeekCarousel from "@/components/coast/WeekCarousel";
import WeekList from "@/components/coast/WeekList";
import { type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("home", (await params).lang as Locale);
}

/* The home page as a sequence of scenes, after pier88coast — but every scene
   is ALBA's: the cloche lifts, the plate turns through the day, the week is
   real, and it ends on ripples spreading from the centre of a plate. */
export default async function Home({ params }: Props) {
  const locale = (await params).lang as Locale;
  const d = t(locale);
  const c = d.coast;

  return (
    <div className="-mt-[72px]">
      <HeroTable locale={locale} ring={c.heroRing} scrollLabel={c.scroll} title={c.h1} />

      <TwoWays locale={locale} />

      <OpeningStatement locale={locale} />

      <PlateJourney stages={c.stages} eyebrow={c.journeyEyebrow} note={c.journeyNote} photoAlt={d.home.heroAlt} />
      <HealthyShowcase locale={locale} />


      <Statement lines={c.statement} src="/scenery/kitchen.webp" />

      <TiffinStack locale={locale} />

      <WeekCarousel locale={locale} />

      <GiantWord word={c.everyday} body={c.everydayBody} />

      <PlanBuilder locale={locale} />

      <TodayTomorrow locale={locale} />

      <WeekList locale={locale} />

      <section aria-labelledby="areas-title" className="relative overflow-hidden bg-sage-soft">
        {/* Kochi's backwaters at dawn — the place these meals are for */}
        <div className="on-dark relative h-[46vh] min-h-[320px]">
          <Image src="/scenery/sky.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_62%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,33,25,.15),rgba(12,33,25,.55))]" />
          <h2 id="areas-title" className="wrap absolute inset-x-0 bottom-10 text-[clamp(2.4rem,5vw,4.6rem)] text-ivory">{c.areasTitle[0]}<em>{c.areasTitle[1]}</em></h2>
        </div>
        <div className="wrap py-16 sm:py-20">
          <div className="mx-auto max-w-3xl"><AreaPicker locale={locale} /></div>
        </div>
      </section>

      <RippleCta locale={locale} />
    </div>
  );
}

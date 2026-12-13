import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Italiana, Manrope, Noto_Sans_Malayalam, Noto_Serif_Malayalam, Playfair_Display, Sacramento } from "next/font/google";
import "../globals.css";
import "../intro.css";
import CoastFooter from "@/components/coast/CoastFooter";
import CoastHeader from "@/components/coast/CoastHeader";
import SmoothScroll from "@/components/coast/SmoothScroll";
import Intro from "@/components/Intro";
import JsonLd from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import LiveStrip from "@/components/coast/LiveStrip";
import { LOCALES, SITE, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { DESCRIPTION, KEYWORDS, siteGraph } from "@/lib/seo";

const serif = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });
// Display capitals and the handwritten script laid over them (the pier88coast voice).
const display = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-italiana", display: "swap" });
const script = Sacramento({ subsets: ["latin"], weight: "400", variable: "--font-sacramento", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
// Malayalam faces: listed after the Latin ones in the font stacks, so the browser only fetches
// them for Malayalam glyphs (unicode-range) — English pages never download them.
const mlSerif = Noto_Serif_Malayalam({ subsets: ["malayalam"], weight: ["500", "600"], variable: "--font-ml-serif", display: "swap", preload: false });
const mlSans = Noto_Sans_Malayalam({ subsets: ["malayalam"], weight: ["400", "500", "600"], variable: "--font-ml-sans", display: "swap", preload: false });

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const l = lang as Locale;
  return {
    metadataBase: new URL(SITE.url),
    title: { default: "ALBA MESS — Kerala & Healthy Meal Plans in Kochi", template: "%s | ALBA MESS" },
    description: DESCRIPTION[l],
    applicationName: SITE.name,
    keywords: KEYWORDS[l],
    category: "food",
    formatDetection: { telephone: true },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { siteName: SITE.name, locale: l === "ml" ? "ml_IN" : "en_IN", alternateLocale: l === "ml" ? "en_IN" : "ml_IN", type: "website", images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "ALBA MESS — Kerala and healthy meals in Kochi" }] },
    twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
    other: { "geo.region": SITE.regionCode, "geo.placename": `${SITE.city.en}, ${SITE.region.en}` },
    // Search Console / Bing verification: paste the codes here once the domain is live.
    // verification: { google: "", other: { "msvalidate.01": "" } },
  };
}

export const viewport: Viewport = { themeColor: "#183D32", width: "device-width", initialScale: 1 };

// Runs before paint: enables motion only when JS works, and plays the opening once per session —
// on the home page only. Someone arriving on /menu from a search result sees the page at once.
const boot = `try{var d=document.documentElement,p=location.pathname;d.classList.add('js');if(sessionStorage.getItem('alba-intro')||(p!=='/'&&p!=='/ml'))d.classList.add('intro-seen');else sessionStorage.setItem('alba-intro','1')}catch(e){document.documentElement.classList.add('intro-seen')}`;

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  return (
    <html lang={locale === "ml" ? "ml-IN" : "en-IN"} className={`${serif.variable} ${display.variable} ${script.variable} ${sans.variable} ${mlSerif.variable} ${mlSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <JsonLd data={siteGraph(locale)} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ivory focus:px-5 focus:py-3 focus:text-canopy">{t(locale).skip}</a>
        <Intro locale={locale} />
        <CoastHeader locale={locale} />
        <main id="main" className="pt-[72px]">{children}</main>
        <CoastFooter locale={locale} />
        <SmoothScroll />
        <WhatsAppFloat locale={locale} />
        <LiveStrip locale={locale} />
        <RevealObserver />
      </body>
    </html>
  );
}

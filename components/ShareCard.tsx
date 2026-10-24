"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { DAY_NAME, DISHES, MEALS, MEAL_NAME, SITE, WEEKLY_MENU, leadArt, type Art, type DayMenu, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { todayInKochi } from "@/lib/today";
import DishArt from "./DishArt";
import { WhatsAppIcon } from "./icons";

/* A 1080×1920 menu card for WhatsApp Status / Instagram Stories, drawn on a
   canvas in the browser. Using the browser's own text engine (not a
   server-side renderer) is what makes Malayalam conjuncts render correctly. */
const W = 1080, H = 1920, PAD = 96;
const C = { canopy: "#183D32", deep: "#10291F", ivory: "#F5F0E6", ochre: "#D9AD55", terracotta: "#C87552" };
type Variant = "today" | "week";

function fontStacks() {
  const r = getComputedStyle(document.documentElement);
  const v = (n: string) => r.getPropertyValue(n).trim();
  return {
    serif: [v("--font-playfair"), v("--font-ml-serif"), "Georgia", "serif"].filter(Boolean).join(", "),
    sans: [v("--font-manrope"), v("--font-ml-sans"), "system-ui", "sans-serif"].filter(Boolean).join(", "),
  };
}

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const words = text.split(" "), lines: string[] = [];
  let line = "";
  for (const w of words) {
    const next = line ? line + " " + w : w;
    if (ctx.measureText(next).width > max && line) { lines.push(line); line = w; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

const loadImg = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

export default function ShareCard({ locale }: { locale: Locale }) {
  const d = t(locale);
  const canvas = useRef<HTMLCanvasElement>(null);
  const artBox = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<Variant>("today");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const draw = useCallback(async () => {
    const cv = canvas.current, box = artBox.current;
    if (!cv || !box) return;
    const ctx = cv.getContext("2d")!;
    const { serif, sans } = fontStacks();
    const sample = locale === "ml" ? "അപ്പം ഇടിയപ്പം ച്ച ന്റെ" : "Appam";
    await Promise.all([`600 64px ${serif}`, `500 30px ${serif}`, `600 28px ${sans}`, `400 26px ${sans}`].map((f) => document.fonts.load(f, sample)));

    const { menu: todayMenu, isSunday, date } = todayInKochi();
    const dateText = new Intl.DateTimeFormat(locale === "ml" ? "ml-IN" : "en-IN", { day: "numeric", month: "long" }).format(date);

    // --- background: canopy, a soft vignette, plate/sun rings rising from the bottom
    ctx.fillStyle = C.canopy; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, 380, 60, W / 2, 380, 900);
    g.addColorStop(0, "rgba(255,255,255,0.05)"); g.addColorStop(1, "rgba(0,0,0,0.18)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(245,240,230,0.06)"; ctx.lineWidth = 2;
    for (let r = 120; r < 900; r += 70) { ctx.beginPath(); ctx.arc(W / 2, H + 40, r, Math.PI, 2 * Math.PI); ctx.stroke(); }

    // --- logo + title
    const logo = await loadImg("/alba-lockup-card.png"); // a 300px copy — the 872px original is ~680 KB
    ctx.drawImage(logo, W / 2 - 115, 96, 230, 230);
    ctx.textAlign = "center"; ctx.fillStyle = C.ivory;
    ctx.font = `600 70px ${serif}`;
    ctx.fillText(variant === "week" ? d.share.cardWeekTitle : d.share.cardTodayTitle, W / 2, 420);
    // the sun-line ornament from the opening animation
    ctx.strokeStyle = C.ochre; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(W / 2 - 170, 488); ctx.lineTo(W / 2 - 40, 488); ctx.arc(W / 2, 488, 40, Math.PI, 0); ctx.lineTo(W / 2 + 170, 488); ctx.stroke();

    const footerTop = H - 250;

    // DishArt drawings come from hidden, real <DishArt> SVGs in the DOM, recoloured for a dark card.
    const artImg = async (art: Art) => {
      const svg = box.querySelector(`[data-art="${art}"] svg`);
      const xml = new XMLSerializer().serializeToString(svg!).replace(/currentColor/g, C.ivory);
      return loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml));
    };

    if (variant === "today") {
      ctx.font = `500 32px ${sans}`; ctx.fillStyle = C.ochre;
      const sub = isSunday ? `${d.share.sundayLine} ${DAY_NAME[todayMenu.day][locale]}` : `${DAY_NAME[todayMenu.day][locale]} · ${dateText}`;
      ctx.fillText(sub, W / 2, 570);
      let y = 660;
      ctx.textAlign = "left";
      for (const m of MEALS) {
        const ids = todayMenu.meals[m];
        const img = await artImg(leadArt(ids));
        // card
        ctx.fillStyle = "rgba(245,240,230,0.06)";
        const textX = PAD + 210, maxW = W - PAD - textX - 40;
        ctx.font = `500 46px ${serif}`;
        const lines = wrap(ctx, ids.map((id) => DISHES[id][locale]).join(", "), maxW);
        const h = Math.max(220, 110 + lines.length * 60);
        ctx.beginPath(); ctx.roundRect(PAD, y, W - 2 * PAD, h, 36); ctx.fill();
        ctx.drawImage(img, PAD + 40, y + h / 2 - 70, 140, 140);
        ctx.fillStyle = C.ochre; ctx.font = `600 28px ${sans}`;
        ctx.fillText(`${d.times[m]} · ${MEAL_NAME[m][locale]}`, textX, y + 70);
        ctx.fillStyle = C.ivory; ctx.font = `500 46px ${serif}`;
        lines.forEach((ln, i) => ctx.fillText(ln, textX, y + 130 + i * 60));
        y += h + 34;
      }
    } else {
      // Week: fit six days into the body by shrinking the type until it fits.
      ctx.font = `500 30px ${sans}`; ctx.fillStyle = C.ochre;
      ctx.fillText(locale === "ml" ? "തിങ്കൾ മുതൽ ശനി വരെ" : "Monday to Saturday", W / 2, 570);
      ctx.textAlign = "left";
      const labelW = 190, textX = PAD + labelW, maxW = W - PAD - textX;
      const layout = (fs: number) => {
        const lh = fs * 1.28, rows: { day: DayMenu; lines: Record<string, string[]> }[] = [];
        let total = 0;
        ctx.font = `500 ${fs}px ${serif}`;
        for (const day of WEEKLY_MENU) {
          const lines: Record<string, string[]> = {};
          let h = fs * 1.5;
          for (const m of MEALS) { lines[m] = wrap(ctx, day.meals[m].map((id) => DISHES[id][locale]).join(", "), maxW); h += lines[m].length * lh + 6; }
          total += h + 26;
          rows.push({ day, lines });
        }
        return { rows, total, lh };
      };
      let fs = 32, L = layout(fs);
      while (L.total > footerTop - 40 - 640 && fs > 18) { fs -= 1; L = layout(fs); }
      let y = 640;
      for (const { day, lines } of L.rows) {
        ctx.fillStyle = C.ochre; ctx.font = `600 ${Math.round(fs * 0.95)}px ${sans}`;
        ctx.fillText(DAY_NAME[day.day][locale], PAD, y);
        ctx.fillStyle = "rgba(245,240,230,0.14)"; ctx.fillRect(PAD, y + fs * 0.45, W - 2 * PAD, 1.5);
        y += fs * 1.5;
        for (const m of MEALS) {
          ctx.fillStyle = "rgba(245,240,230,0.55)"; ctx.font = `500 ${Math.round(fs * 0.72)}px ${sans}`;
          ctx.fillText(d.times[m], PAD, y);
          ctx.fillStyle = C.ivory; ctx.font = `500 ${fs}px ${serif}`;
          lines[m].forEach((ln, i) => ctx.fillText(ln, textX, y + i * L.lh));
          y += lines[m].length * L.lh + 6;
        }
        y += 26;
      }
    }

    // --- footer
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(245,240,230,0.18)"; ctx.fillRect(PAD, footerTop, W - 2 * PAD, 2);
    ctx.fillStyle = C.ivory; ctx.font = `600 34px ${sans}`;
    ctx.fillText(`${d.share.cardFooter} ${SITE.phoneDisplay}`, W / 2, footerTop + 80);
    ctx.fillStyle = "rgba(245,240,230,0.55)"; ctx.font = `500 24px ${sans}`;
    if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "8px";
    ctx.fillText(SITE.tagline.toUpperCase(), W / 2, footerTop + 140);
    if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
  }, [d, locale, variant]);

  // Draw only when the card is near the screen, so it never competes with the top of the page.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = artBox.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  useEffect(() => { if (near) draw().catch(() => setStatus("")); }, [draw, near]);

  const toFile = () => new Promise<File>((res, rej) => canvas.current!.toBlob((b) => (b ? res(new File([b], `alba-mess-${variant}-menu.png`, { type: "image/png" })) : rej()), "image/png"));

  async function share() {
    setBusy(true); setStatus(d.share.preparing);
    try {
      const file = await toFile();
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "ALBA MESS", text: `ALBA MESS — ${SITE.phoneDisplay}` });
        setStatus(d.share.shared);
      } else { save(file); }
    } catch { setStatus(""); } finally { setBusy(false); }
  }
  function save(file?: File) {
    const go = (f: File) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(f); a.download = f.name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      setStatus(d.share.downloaded);
    };
    if (file) go(file); else toFile().then(go);
  }

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
      <div>
        <p className="eyebrow on-dark">{d.share.eyebrow}</p>
        <h2 className="mt-5 text-4xl text-ivory sm:text-5xl">{d.share.title}</h2>
        <p className="mt-5 max-w-md text-lg text-ivory/75">{d.share.lead}</p>
        <div role="radiogroup" aria-label={d.share.eyebrow} className="mt-8 inline-flex rounded-full border border-ivory/20 p-1">
          {(["today", "week"] as Variant[]).map((v) => (
            <button key={v} type="button" role="radio" aria-checked={variant === v} onClick={() => setVariant(v)}
              className={`min-h-11 rounded-full px-5 py-2 text-sm font-semibold transition ${variant === v ? "bg-ivory text-canopy" : "text-ivory/80 hover:text-ivory"}`}>
              {v === "today" ? d.share.todayCard : d.share.weekCard}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={share} disabled={busy} className="btn btn-warm disabled:opacity-60"><WhatsAppIcon /> {d.share.shareBtn}</button>
          <button type="button" onClick={() => save()} className="btn btn-outline-light">{d.share.downloadBtn}</button>
        </div>
        <p role="status" className="mt-4 min-h-6 text-sm text-ivory/70">{status}</p>
      </div>

      <canvas ref={canvas} width={W} height={H} aria-label={variant === "week" ? d.share.cardWeekTitle : d.share.cardTodayTitle} role="img"
        className="mx-auto w-[260px] rounded-[22px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] ring-1 ring-ivory/10 sm:w-[300px]" />

      {/* hidden source drawings for the canvas */}
      <div ref={artBox} hidden aria-hidden="true">
        {(Object.keys(ART_SET) as Art[]).map((a) => <span key={a} data-art={a}><DishArt art={a} accent={C.ochre} width={140} height={140} /></span>)}
      </div>
    </div>
  );
}

const ART_SET: Record<Art, true> = {
  idiyappam: true, appam: true, puttu: true, idli: true, dosa: true, poori: true, curry: true, rice: true, sides: true, egg: true,
  pickle: true, gheeRice: true, chicken: true, fish: true, chapatti: true, porotta: true, salad: true, friedRice: true, chammanthi: true,
};

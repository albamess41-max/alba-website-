"use client";
import { useState, type FormEvent } from "react";
import { AREAS, PLANS, rupee, wa, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { WhatsAppIcon } from "./icons";

/* There is no backend: this form only writes a WhatsApp message for the
   visitor to send themselves. It says so, and never claims anything was sent. */
export default function ContactForm({ locale }: { locale: Locale }) {
  const d = t(locale).contact;
  const [opened, setOpened] = useState<string | null>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      d.msgIntro,
      `${d.msgName}: ${f.get("name")}`,
      `${d.msgArea}: ${f.get("area")}`,
      `${d.msgPlan}: ${f.get("plan")}`,
      f.get("note") ? `${d.msgNote}: ${f.get("note")}` : "",
    ].filter(Boolean);
    const href = wa(lines.join("\n"));
    window.open(href, "_blank", "noopener");
    setOpened(href);
  }

  const field = "mt-2 w-full rounded-2xl border border-canopy/20 bg-white/70 px-4 py-3.5 text-ink outline-none transition focus:border-canopy focus:ring-2 focus:ring-canopy/15";

  return (
    <form onSubmit={submit} className="grid gap-5">
      <label className="text-sm font-semibold text-canopy">{d.name}<input name="name" required autoComplete="name" className={field} /></label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-canopy">{d.area}
          <select name="area" required className={field} defaultValue="">
            <option value="" disabled>{d.chooseArea}</option>
            {AREAS.map((a) => <option key={a.en} value={a[locale]}>{a[locale]}</option>)}
            <option>{d.otherArea}</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-canopy">{d.plan}
          <select name="plan" className={field} defaultValue={PLANS.find((p) => p.complete)!.name[locale]}>
            {PLANS.map((p) => <option key={p.id} value={p.name[locale]}>{p.name[locale]} — {rupee(p.price)}</option>)}
            <option>{d.notSure}</option>
          </select>
        </label>
      </div>
      <label className="text-sm font-semibold text-canopy">{d.note} <span className="font-normal text-ink-soft">{d.optional}</span>
        <textarea name="note" rows={3} className={field} />
      </label>
      <button className="btn btn-primary justify-self-start" type="submit"><WhatsAppIcon /> {d.submit}</button>
      <p className="text-sm text-ink-soft" role="status">
        {opened ? <>{d.opened} <a className="underline" href={opened} target="_blank" rel="noopener">{d.openAgain}</a>.</> : d.hint}
      </p>
    </form>
  );
}

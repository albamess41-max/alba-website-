import { MSG, wa, type Locale } from "@/lib/content";
import { t } from "@/lib/i18n";
import { WhatsAppIcon } from "./icons";

/* Small and quiet: a 52px disc, kept clear of the iOS home indicator. */
export default function WhatsAppFloat({ locale }: { locale: Locale }) {
  return (
    <a href={wa(MSG.general[locale])} target="_blank" rel="noopener" aria-label={t(locale).enquireWa}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-10px_rgba(18,140,126,.75)] transition hover:-translate-y-0.5 hover:bg-[#1EBE5A]">
      <WhatsAppIcon width={24} height={24} />
    </a>
  );
}

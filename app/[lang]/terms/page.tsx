import LegalPage from "@/components/LegalPage";
import { SITE, tel, type Locale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("terms", (await params).lang as Locale);
}

// TODO (owner): have these reviewed before launch, and add plan terms (payment, pausing, cancellation) once decided.
export default async function TermsPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const phone = <a href={tel}>{SITE.phoneDisplay}</a>;
  return locale === "ml" ? (
    <LegalPage title="ഉപയോഗ നിബന്ധനകൾ">
      <p>{SITE.name} വെബ്സൈറ്റ് ഉപയോഗിക്കുന്നതിലൂടെ നിങ്ങൾ ഈ നിബന്ധനകൾ അംഗീകരിക്കുന്നു.</p>
      <h2>ഈ വെബ്സൈറ്റിലെ വിവരങ്ങൾ</h2>
      <p>അന്വേഷിക്കാൻ സഹായിക്കാനാണ് ആഴ്ചയിലെ മെനുവും പ്ലാൻ വിലകളും സേവന സ്ഥലങ്ങളും കാണിക്കുന്നത്. പ്ലാൻ തുടങ്ങുന്നതിന് മുമ്പ് ലഭ്യതയും മെനുവും വിലയും {SITE.name}-നോട് ഉറപ്പിക്കുക.</p>
      <h2>അന്വേഷണം ബുക്കിംഗ് അല്ല</h2>
      <p>WhatsApp വഴിയോ ഫോൺ വഴിയോ അന്വേഷണം അയയ്ക്കുന്നത് ബുക്കിംഗോ പണമടയ്ക്കലോ ഉറപ്പിക്കുന്നില്ല. {SITE.name} ടീം നിങ്ങളോട് നേരിട്ട് ഉറപ്പിച്ചതിന് ശേഷം മാത്രമേ പ്ലാൻ തുടങ്ങൂ.</p>
      <h2>ചിത്രങ്ങൾ</h2>
      <p>ചിത്രങ്ങൾ മാതൃകയ്ക്ക് മാത്രം. യഥാർത്ഥ ഭക്ഷണം ആഴ്ചയിലെ മെനു അനുസരിച്ചായിരിക്കും.</p>
      <h2>ബന്ധപ്പെടുക</h2>
      <p>{phone} എന്ന നമ്പറിൽ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യൂ.</p>
    </LegalPage>
  ) : (
    <LegalPage title="Terms of use">
      <p>By using the {SITE.name} website you agree to these terms.</p>
      <h2>Information on this website</h2>
      <p>The weekly menu, plan prices and service areas are shown to help you enquire. Please confirm availability, the menu and prices with {SITE.name} before starting a plan.</p>
      <h2>Enquiries are not bookings</h2>
      <p>Sending an enquiry by WhatsApp or phone does not confirm a booking or a payment. A plan starts only when the {SITE.name} team has confirmed it with you directly.</p>
      <h2>Photographs</h2>
      <p>Photographs are illustrative. Actual meals follow the weekly menu.</p>
      <h2>Contact</h2>
      <p>Call or WhatsApp {phone}.</p>
    </LegalPage>
  );
}

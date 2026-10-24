import LegalPage from "@/components/LegalPage";
import { SITE, tel, type Locale } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props) {
  return pageMetadata("privacy", (await params).lang as Locale);
}

// Plain-language summary of what this site actually does. TODO (owner): have it reviewed before launch,
// and update it if analytics, cookies or a form backend are ever added.
export default async function PrivacyPage({ params }: Props) {
  const locale = (await params).lang as Locale;
  const phone = <a href={tel}>{SITE.phoneDisplay}</a>;
  return locale === "ml" ? (
    <LegalPage title="സ്വകാര്യതാ നയം">
      <p>{SITE.name} വെബ്സൈറ്റ് ഉപയോഗിക്കുമ്പോൾ നിങ്ങളുടെ വിവരങ്ങൾക്ക് എന്ത് സംഭവിക്കുന്നു എന്ന് ഈ പേജ് വിശദീകരിക്കുന്നു.</p>
      <h2>ഈ വെബ്സൈറ്റ് ശേഖരിക്കുന്നത്</h2>
      <p>ഈ വെബ്സൈറ്റ് അക്കൗണ്ട് ഉണ്ടാക്കാൻ ആവശ്യപ്പെടുന്നില്ല, അന്വേഷണ ഫോമിൽ നിങ്ങൾ എഴുതുന്ന വിവരങ്ങൾ സൂക്ഷിക്കുന്നില്ല, പരസ്യത്തിനോ അനലിറ്റിക്സിനോ ഉള്ള കുക്കികൾ ഉപയോഗിക്കുന്നില്ല.</p>
      <h2>WhatsApp വഴിയുള്ള അന്വേഷണങ്ങൾ</h2>
      <p>അന്വേഷണ ഫോമും WhatsApp ബട്ടണുകളും WhatsApp-ൽ ഒരു സന്ദേശം തയ്യാറാക്കുക മാത്രമാണ് ചെയ്യുന്നത്. നിങ്ങൾ അവിടെ സെൻഡ് അമർത്തുന്നതുവരെ ഒന്നും അയയ്ക്കില്ല. നിങ്ങൾ അയയ്ക്കുന്ന സന്ദേശങ്ങൾ WhatsApp-ന്റെ സ്വകാര്യതാ നയത്തിന് വിധേയമാണ്; നിങ്ങളുടെ അന്വേഷണത്തിന് മറുപടി നൽകാൻ {SITE.name} ടീം അവ വായിക്കും.</p>
      <h2>ഫോൺ വിളികൾ</h2>
      <p>നിങ്ങൾ വിളിച്ചാൽ, നിങ്ങളുടെ നമ്പർ നിങ്ങൾക്ക് മറുപടി നൽകാൻ മാത്രം ഉപയോഗിക്കും.</p>
      <h2>ചോദ്യങ്ങൾ</h2>
      <p>{phone} എന്ന നമ്പറിൽ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യൂ.</p>
    </LegalPage>
  ) : (
    <LegalPage title="Privacy policy">
      <p>This page explains what happens to your information when you use the {SITE.name} website.</p>
      <h2>What this website collects</h2>
      <p>The website does not ask you to create an account, does not store the details you type into the enquiry form, and does not use advertising or analytics cookies.</p>
      <h2>Enquiries on WhatsApp</h2>
      <p>The enquiry form and the WhatsApp buttons only prepare a message in WhatsApp. Nothing is sent until you press send there. Messages you send are handled by WhatsApp under its own privacy policy and are read by the {SITE.name} team to answer your enquiry.</p>
      <h2>Phone calls</h2>
      <p>If you call us, we use your number only to respond to you.</p>
      <h2>Questions</h2>
      <p>Call or WhatsApp {phone}.</p>
    </LegalPage>
  );
}

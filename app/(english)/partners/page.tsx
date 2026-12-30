import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Handshake, LockKeyhole, Mail, Scale } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { createPageMetadata, emailAddress } from "@/components/seo";

export const metadata: Metadata = createPageMetadata({
  title: "International Referral Partnerships",
  description: "ZYS works with overseas accounting, law and advisory firms on China market entry, ongoing compliance and appropriate two-way referrals.",
  keywords: ["China referral partner", "China accounting firm partner", "China company registration referral", "international professional services cooperation"],
  path: "/partners"
});

const scope = [
  {
    title: "Your clients entering China",
    text: "Coordinate China company registration and market-entry planning, business address assessment, bookkeeping and tax filings, business licenses and work permit planning according to the client's actual activity.",
    icon: Building2
  },
  {
    title: "Clients expanding overseas",
    text: "When clients need local support outside China, discuss an appropriate introduction to an overseas partner with the relevant jurisdiction, service scope and credentials.",
    icon: Handshake
  },
  {
    title: "Specialist coordination",
    text: "Where legal advice, regulated audits, licensing or banking approval requires a qualified professional or authority, establish the appropriate role and refer or coordinate as permitted.",
    icon: Scale
  }
];

const steps = [
  { title: "Introduce the opportunity", text: "Share only the minimum non-sensitive facts: jurisdiction, client type, business activity, required service and timing." },
  { title: "Agree the scope", text: "Confirm the client's consent, conflict checks, eligibility, deliverables, respective responsibilities and the proposed fee before engagement." },
  { title: "Coordinate delivery", text: "Agree a named contact point for the case and a secure route for documents. Each firm keeps its own professional and compliance responsibilities." },
  { title: "Maintain the relationship", text: "Set a follow-up cadence and confirm ongoing support needs. Discuss referral arrangements separately in writing, if appropriate and permitted." }
];

export default function PartnersPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Partnerships", href: "/partners" }]} />
      <section className="bg-ink text-white">
        <div className="container-shell grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase text-gold">For accounting, law and advisory firms</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">A practical partner for your clients’ China business needs.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">ZYS Advisory is based in Nanjing, China. We welcome conversations with overseas professional firms supporting international founders and businesses, including potential two-way client referrals.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#inquiry-form" className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md bg-gold px-5 py-3 font-bold text-ink">Discuss a partnership <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
              <a href={`mailto:${emailAddress}?subject=International%20referral%20partnership`} className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md border border-white/60 px-5 py-3 font-bold"><Mail aria-hidden="true" className="h-4 w-4" /> Email our team</a>
            </div>
          </div>
          <div className="rounded-md border border-white/20 bg-white/10 p-7">
            <h2 className="text-lg font-bold text-gold">Who we would like to hear from</h2>
            {["Accounting and tax advisory practices", "Law firms and corporate secretarial advisers", "Business consulting and market-entry firms", "Professional associations and trade networks"].map((text) => (
              <p key={text} className="mt-4 flex items-start gap-3 text-sm leading-7"><CheckCircle2 className="mt-1 h-4 w-4 flex-none text-gold" aria-hidden="true" />{text}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-20">
        <div className="container-shell">
          <h2 className="text-3xl font-bold">Where collaboration may fit</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {scope.map(({ title, text, icon: Icon }) => (
              <article key={title} className="rounded-md border border-line p-7 shadow-sm">
                <Icon className="h-8 w-8 text-evergreen" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-graphite">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase text-evergreen">Referral process</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight">Start with one well-defined case.</h2>
            <p className="mt-5 text-base leading-8 text-graphite">The initial conversation is a chance to establish the right jurisdiction, client needs, professional boundaries and an accountable handover process. No commitment is implied by an introduction.</p>
          </div>
          <ol className="grid gap-4">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="flex gap-4 rounded-md border border-line bg-white p-5 shadow-sm">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-md bg-evergreen font-bold text-white">{index + 1}</span>
                <div><h3 className="font-bold text-ink">{title}</h3><p className="mt-2 text-sm leading-7 text-graphite">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-white py-16 md:py-20">
        <div className="container-shell grid gap-6 md:grid-cols-2">
          <article className="rounded-md border border-line p-7">
            <LockKeyhole className="h-7 w-7 text-evergreen" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">Confidentiality and data handling</h2>
            <p className="mt-3 text-sm leading-7 text-graphite">Do not send passports, bank details, client lists or confidential documents with an initial referral. Before any sensitive handover, confirm applicable privacy requirements, client authorization, purpose and an appropriate transfer method. Review our <Link className="font-semibold text-evergreen underline" href="/privacy-policy">privacy policy</Link>.</p>
          </article>
          <article className="rounded-md border border-line p-7">
            <Handshake className="h-7 w-7 text-evergreen" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">Commercial and professional boundaries</h2>
            <p className="mt-3 text-sm leading-7 text-graphite">No exclusivity, commission rate, guaranteed approval or referral obligation is offered by this page. Any arrangement depends on due diligence, applicable professional rules, client choice and a separately agreed written scope.</p>
          </article>
        </div>
      </section>
      <section className="bg-evergreen py-14 text-white">
        <div className="container-shell flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold">Tell us about your firm and a potential collaboration.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85">Please mention your country, practice areas and the types of China-related or overseas cases you encounter.</p>
          </div>
          <Link href="/contact#inquiry-form" className="focus-ring inline-flex min-h-11 flex-none items-center justify-center rounded-md bg-white px-5 py-3 font-bold text-evergreen">Contact ZYS</Link>
        </div>
      </section>
    </>
  );
}

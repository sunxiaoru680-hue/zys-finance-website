import type { Metadata } from "next";
import { VerifiedWorkPermitCase } from "@/components/VerifiedWorkPermitCase";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LeadCapture } from "@/components/LeadCapture";
import { createPageMetadata } from "@/components/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Client Cases and Scenarios",
  description: "Read an actual redacted China work permit notice case and illustrative business registration, accounting, tax and cross-border advisory scenarios.",
  keywords: ["China Company Registration", "China Accounting", "China Tax Consultant", "Foreign Investment China"],
  path: "/case-studies"
});

const scenarios = [
  {
    profile: "Foreign founder preparing a China consulting company",
    challenge: "A founder may need to align business scope, registered address, tax setup, and future work permit planning before filing.",
    scope: "Company registration planning, document checklist, business scope review, post-registration accounting and tax handover.",
    approach: "A proposed approach would review the commercial plan, confirm likely document requirements, map implementation stages, and identify post-approval compliance tasks.",
    considerations: "Timing depends on document readiness, local filing practice, address suitability, and whether the founder would later need work authorization.",
    outcome: "An agreed filing sequence and practical first-year compliance plan.",
    support: "Monthly bookkeeping, tax filing coordination, and work permit planning can be discussed as follow-up services."
  },
  {
    profile: "International SME improving China accounting records",
    challenge: "Management may need cleaner records before annual reporting and want better visibility around invoices, vouchers, and tax filing status.",
    scope: "Bookkeeping review, missing-document list, accounting workflow recommendations, and audit preparation support.",
    approach: "An approach would review available records, organize follow-up items, clarify reporting needs, and prepare an accounting cleanup plan.",
    considerations: "The scope depends on transaction volume, record quality, invoice availability, bank statement completeness, and prior filing history.",
    outcome: "A proposed roadmap for improving monthly records and preparing for future review.",
    support: "Ongoing bookkeeping, tax filing support, and annual audit coordination can be discussed as appropriate next steps."
  },
  {
    profile: "Chinese entrepreneur comparing overseas company options",
    challenge: "A business owner may want to compare Hong Kong, Singapore, US, and Dubai company structures for trading and cross-border contracting.",
    scope: "Jurisdiction comparison, document planning, maintenance considerations, banking readiness, and China-related tax touchpoints.",
    approach: "An advisory discussion would address commercial purpose, ownership, customer and supplier locations, reporting needs, and operating costs.",
    considerations: "Final choice depends on business purpose, banking pathway, tax advice, maintenance duties, and required documents.",
    outcome: "A comparison of operating and compliance criteria rather than registration cost alone.",
    support: "Entity setup coordination and annual maintenance planning can be discussed once the jurisdiction is selected."
  }
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Cases and Scenarios", href: "/case-studies" }]} />
      <section className="bg-white py-16 md:py-24">
        <div className="container-shell max-w-4xl">
          <p className="text-sm font-bold uppercase text-evergreen">Cases and Scenarios</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">Actual client cases and advisory scenarios</h1>
          <p className="mt-6 text-lg leading-8 text-graphite">
            We share a redacted record of a real client case below, followed by clearly labelled illustrative scenarios for common business and compliance situations.
          </p>
        </div>
      </section>
      <VerifiedWorkPermitCase />
      <section className="py-16 md:py-24">
        <div className="container-shell grid gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase text-evergreen">Illustrative scenarios</p>
            <h2 className="mt-3 text-3xl font-bold text-ink">Representative advisory situations</h2>
            <p className="mt-3 text-base leading-7 text-graphite">The examples below are hypothetical, not verified client engagements, client testimonials, or promised outcomes.</p>
          </div>
          {scenarios.map((scenario) => (
            <article key={scenario.profile} className="rounded-md border border-line bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-ink">{scenario.profile}</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {[
                  ["Illustrative profile", scenario.profile],
                  ["Challenge", scenario.challenge],
                  ["Scope", scenario.scope],
                  ["Possible approach", scenario.approach],
                  ["Key considerations", scenario.considerations],
                  ["Possible deliverable", scenario.outcome],
                  ["Ongoing support", scenario.support],
                  ["Confidentiality note", "This is an illustrative scenario, not a verified client engagement or an approval or outcome claim."]
                ].map(([label, text]) => (
                  <div key={label} className="rounded-md bg-paper p-5">
                    <h3 className="text-sm font-bold uppercase text-evergreen">{label}</h3>
                    <p className="mt-3 text-sm leading-7 text-graphite">{text}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-white py-16 md:py-20">
        <div className="container-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase text-evergreen">Related Services</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight">Discuss a scenario similar to your business.</h2>
          </div>
          <Link href="/services" className="focus-ring inline-flex min-h-11 items-center justify-center rounded-md border border-line px-5 py-3 text-sm font-bold text-ink">
            View Services
          </Link>
        </div>
      </section>
      <LeadCapture />
    </>
  );
}

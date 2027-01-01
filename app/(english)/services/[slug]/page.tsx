import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LeadCapture } from "@/components/LeadCapture";
import { companyName, createPageMetadata, emailAddress, faqSchema, phoneNumber, serviceSchema, StructuredData } from "@/components/seo";
import { breadcrumbSchema, getServiceBySlug, serviceFaqs, servicePages } from "@/lib/content";
import { relatedBlogLinksForService, relatedCityLinksForService, relatedServiceLinksForService } from "@/lib/internalLinks";

function serviceBrief(slug: string) {
  if (slug === "bookkeeping") return {
    title: "China Bookkeeping & Tax Filing Services",
    summary: "Compare monthly bookkeeping for foreign-owned companies in China. See which invoices, bank records and opening balances to prepare for your first close.",
    sections: [
      { title: "What should we send for the first month?", body: "Tell us your city, first reporting month, approximate invoice count, bank accounts and employee count. For a handover, agree on the last period covered by the previous accountant. Request a closing trial balance, open invoices, fixed asset register and filing receipts so both teams can reconcile opening balances." },
      { title: "What happens to a payment without an invoice?", body: "Match each bank entry to a contract, invoice (fapiao) or expense claim and proof of payment. If a deposit covers several deliveries, identify the orders and amounts it covers. Flag missing evidence for review before deciding how to record the payment or treat it for tax." },
      { title: "What can head office expect each month?", body: "Agree on a document cutoff and who approves the figures. A monthly scope can cover vouchers, reconciled ledgers, a balance sheet, an income statement and a list of unresolved items. Specify applicable tax returns, submission receipts and payment responsibilities separately. For group reporting, supply your account mapping, currency and closing calendar." }
    ],
    faqs: [
      { question: "Do we file if we have no sales?", answer: "Required returns still apply when no tax is payable. Check the filing schedule and record rent, bank charges and other activity before deciding which figures belong on each return." },
      { question: "Can we change accountants mid-year?", answer: "First reconcile the last filed period with the ledger. Agree in writing who handles the next return, prior corrections and year-end work to avoid a missed or duplicate filing." },
      { question: "Does monthly bookkeeping include payroll and group consolidation?", answer: "Confirm these separately. Share headcount and a blank reporting template so the proposal can distinguish local bookkeeping, payroll filings and group reporting." }
    ],
    source: "https://fgk.chinatax.gov.cn/zcfgk/c100010/c5195082/content.html",
    reference: "State Taxation Administration · Tax Collection and Administration Law Implementing Rules, Article 32"
  };
  if (slug === "china-company-formation") return {
    title: "China Company Formation for Foreign Investors",
    summary: "Plan a foreign-owned company in China. Check shareholder documents, business scope, address evidence and the separate steps for tax setup and banking.",
    sections: [
      { title: "Can our company carry out the proposed activity?", body: "Describe one transaction from purchase to payment. Who signs the contract, imports the goods and invoices the buyer? A trading business that also stores regulated products may need a different premises and licensing review. Check foreign investment restrictions and sector approvals before choosing a wholly foreign-owned structure (WFOE)." },
      { title: "Which documents should we prepare before signing a lease?", body: "Start with the proposed city, Chinese name options, shareholder structure, capital plan and proposed officers. Individuals should identify their passport jurisdiction. Corporate investors should identify the registration jurisdiction and signing authority. We can then prepare a checklist for identity evidence, articles, translations and any authentication required by the receiving office." },
      { title: "Where does registration end?", body: "Agree who prepares the application, tracks registry questions and receives the business licence and seals. Separately assign tax information confirmation, invoicing access and the first bookkeeping period. Bank support can include a document checklist and appointment coordination. The bank decides whether to open the account." }
    ],
    faqs: [
      { question: "Can we use the office we already rent?", answer: "Check the lease, permitted use, landlord authority and address evidence with the local registry. Confirm whether the planned activity also requires an inspection before committing to the premises." },
      { question: "Can the overseas director complete everything remotely?", answer: "Confirm signature and identity checks with the registry and bank separately. Ask the chosen branch who must attend before arranging travel." },
      { question: "What should we include in a request for an estimate?", answer: "Send the city, activity, shareholder type and whether you already have premises. Ask for registration work, rent, third-party charges and ongoing accounting to be itemised separately. Leave identity documents out of the initial enquiry." }
    ],
    source: "https://www.samr.gov.cn/xyjgs/flfg/art/2024/art_d4e84936a8a744f8928ac7aec7594345.html",
    reference: "State Administration for Market Regulation · PRC Company Law, Articles 29–33"
  };
}

function detailService(slug: string) {
  const entry = getServiceBySlug(slug);
  const brief = serviceBrief(slug);
  return entry && brief ? { ...entry, title: brief.title, summary: brief.summary } : entry;
}

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = detailService(slug);

  if (!service) {
    return {};
  }

  return createPageMetadata({
    title: service.title,
    description: serviceBrief(slug)?.summary ?? `${service.summary} ZYS provides ${service.keyword} support for foreign investors, international SMEs, and Chinese companies expanding overseas.`,
    keywords: [service.keyword, service.title, "China Company Registration", "China WFOE Registration", "China Business License", "China Corporate Legal Advisory", "China Legal Consulting", "China Accounting Service", "China Bookkeeping", "China Tax Filing", "China VAT", "China Payroll Service", "China Work Permit", "China Tax Advisory", "China Audit", "Foreign Investment China"],
    path: `/services/${service.slug}`
  });
}

function serviceParagraphs(service: NonNullable<ReturnType<typeof getServiceBySlug>>) {
  return [
    {
      title: "Clear introduction",
      body: `${service.title} helps ${service.audience} plan and execute a specific China or cross-border business requirement with attention to commercial purpose, document readiness, timeline, and ongoing obligations.`
    },
    {
      title: "Who this service is for",
      body: `This service is typically relevant when founders, shareholders, finance teams, HR teams, or overseas management need a practical implementation path and want to avoid treating registration, tax, accounting, licensing, visa, or maintenance issues in isolation.`
    },
    {
      title: "Scope of service",
      body: `ZYS may assist with initial consultation, requirement mapping, document checklist preparation, filing or advisory coordination, authority communication support where applicable, and post-project handover for related accounting, tax, visa, license, or reporting tasks.`
    },
    {
      title: "Required information or documents",
      body: `Typical information includes business activity, target city or jurisdiction, shareholder and director details, ownership chain, registered address or operating location, contract model, expected invoices, staffing plan, and any existing registration, tax, license, or visa documents.`
    },
    {
      title: "Process",
      body: `The usual process is consultation, scope confirmation, document preparation, implementation, authority or provider follow-up, and compliance handover. Timing depends on the city, jurisdiction, document completeness, and whether additional licenses or reviews are required.`
    },
    {
      title: "Typical considerations",
      body: `Decision makers should consider business scope, tax category, invoice requirements, payroll obligations, banking readiness, document translations, annual maintenance, and the internal person responsible for future filings and records.`
    },
    {
      title: "Compliance risks",
      body: `Risks may include incomplete shareholder documents, business scope mismatch, late filings, inconsistent accounting records, unsupported invoices, missed renewals, unclear employment arrangements, or assumptions that differ from local authority practice.`
    },
    {
      title: "Deliverables",
      body: `Deliverables usually include a service plan, document checklist, filing or advisory status updates, practical next steps, and handover notes for related registration, tax, accounting, license, visa, or maintenance work.`
    }
  ];
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = detailService(slug);

  if (!service) {
    notFound();
  }

  const brief = serviceBrief(slug);
  const faqs = brief?.faqs ?? serviceFaqs(service);
  const relatedArticles = relatedBlogLinksForService(service, 5);
  const relatedCities = relatedCityLinksForService(service, 3);
  const relatedServices = relatedServiceLinksForService(service, 4);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` }
  ];

  return (
    <>
      <StructuredData data={serviceSchema(service.title, service.summary, [service.keyword, "China Company Registration", "China WFOE Registration", "China Business License", "China Corporate Legal Advisory", "China Legal Consulting", "China Accounting Service", "China Bookkeeping", "China Tax Filing", "China VAT", "China Payroll Service", "China Work Permit", "China Tax Advisory", "China Audit", "Hong Kong Company Registration", "Singapore Company Registration", "US Company Registration", "Dubai Company Registration", "Cross-border Tax", "Foreign Investment China"])} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs.map((item) => ({ name: item.name, href: item.path }))} />
      <section className="border-b border-line bg-white py-16 md:py-24">
        <div className="container-shell max-w-4xl">
          <p className="text-sm font-bold uppercase text-evergreen">{service.keyword}</p>
          <h1 className={brief ? "mt-4 break-words text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl" : "mt-4 text-4xl font-bold leading-tight text-ink md:text-6xl"}>{service.title}</h1>
          <p className="mt-6 text-lg leading-8 text-graphite">{service.summary}</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-graphite">
            <span>By {companyName}</span>
            <span>Last updated 2026-07-03</span>
            <span>{phoneNumber}</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="focus-ring rounded-md bg-evergreen px-5 py-3 text-sm font-bold text-white" href="/contact">Request Consultation</Link>
            <Link className="focus-ring rounded-md border border-line px-5 py-3 text-sm font-bold text-ink" href="/blog">Read Insights</Link>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.72fr_0.28fr]">
          <article className="space-y-10">
            {(brief?.sections ?? serviceParagraphs(service)).map((section) => (
              <section key={section.title} className="rounded-md border border-line bg-white p-7 shadow-sm">
                <h2 className="text-2xl font-bold text-ink">{section.title}</h2>
                <p className="mt-4 text-base leading-8 text-graphite">{section.body}</p>
                {!brief && <>
                <h3 className="mt-5 text-lg font-bold text-ink">Related planning points</h3>
                <p className="mt-3 text-base leading-8 text-graphite">For {service.keyword}, ZYS documents the responsible parties, likely timeline, expected evidence, authority touchpoints where applicable, tax and accounting impact, and follow-up obligations so overseas management can approve the work with fewer surprises.</p>
                <p className="mt-4 text-base leading-8 text-graphite">A strong engagement may connect <Link className="font-semibold text-evergreen" href="/china-company-registration">China company registration</Link>, <Link className="font-semibold text-evergreen" href="/tax-accounting">tax and accounting</Link>, <Link className="font-semibold text-evergreen" href="/business-licenses">business licenses</Link>, <Link className="font-semibold text-evergreen" href="/visa-services">visa services</Link>, and <Link className="font-semibold text-evergreen" href="/contact">consultation booking</Link>, depending on the client&apos;s circumstances.</p>
                </>}
              </section>
            ))}
            {brief && (
              <section className="min-w-0 break-words rounded-md border border-line bg-white p-6">
                <h2 className="text-xl font-bold">Guides and official references</h2>
                <ul className="mt-4 space-y-3 text-evergreen underline">
                  <li><Link href="/blog/nanjing-wfoe-company-registration-guide-2027">Setting up in Nanjing</Link></li>
                  <li><Link href="/blog/anhui-wfoe-company-registration-guide-2027">Choosing a location in Anhui</Link></li>
                  <li><Link href="/blog/china-accounting-bookkeeping-requirements-2026">China accounting and bookkeeping requirements</Link></li>
                  <li><a href={brief.source}>{brief.reference}</a></li>
                  <li><Link href="/our-team#professional-credentials">Professional credentials</Link></li>
                  <li><Link href="/case-studies#syria-work-permit-notice">Case study · Work permit notification</Link></li>
                </ul>
              </section>
            )}
          </article>
          <aside className="h-fit rounded-md border border-line bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Why choose ZYS</h2>
            <div className="mt-5 grid gap-3 text-sm leading-7 text-graphite">
              {["English and Chinese communication", "China tax and accounting context", "Company registration and license coordination", "Payroll, visa, and annual compliance links", "Clear timelines and document lists", "Long-term advisory support"].map((item) => (
                <p key={item} className="flex gap-3"><CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-evergreen" />{item}</p>
              ))}
            </div>
            <div className="mt-7 rounded-md bg-paper p-4 text-sm leading-7 text-graphite">
              <p className="font-bold text-ink">Company contact information</p>
              <p>{companyName}</p>
              <p>{phoneNumber}</p>
              <p>{emailAddress}</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="container-shell">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase text-evergreen">Related Services and Resources</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight">Related resources for {service.title}</h2>
            <p className="mt-4 text-base leading-8 text-graphite">
              These internal resources connect {service.keyword} with practical registration, tax, accounting, city selection, licensing, and long-term compliance decisions.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <section className="rounded-md border border-line bg-paper p-6">
              <h3 className="text-xl font-bold text-ink">Related Articles</h3>
              <div className="mt-5 grid gap-4">
                {relatedArticles.map((item) => (
                  <Link key={item.href} href={item.href} className="text-sm font-semibold leading-6 text-evergreen hover:text-ink">
                    {item.label}
                    <span className="mt-1 block text-xs font-normal uppercase text-graphite">{item.context}</span>
                  </Link>
                ))}
              </div>
            </section>
            <section className="rounded-md border border-line bg-paper p-6">
              <h3 className="text-xl font-bold text-ink">Related Services</h3>
              <div className="mt-5 grid gap-4">
                {relatedServices.map((item) => (
                  <Link key={item.href} href={item.href} className="text-sm font-semibold leading-6 text-evergreen hover:text-ink">
                    {item.label}
                    <span className="mt-1 block text-xs font-normal text-graphite">{item.context}</span>
                  </Link>
                ))}
              </div>
            </section>
            <section className="rounded-md border border-line bg-paper p-6">
              <h3 className="text-xl font-bold text-ink">City Landing Pages</h3>
              <div className="mt-5 grid gap-4">
                {relatedCities.map((item) => (
                  <Link key={item.href} href={item.href} className="text-sm font-semibold leading-6 text-evergreen hover:text-ink">
                    {item.label}
                    <span className="mt-1 block text-xs font-normal text-graphite">{item.context}</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
      <section className="bg-white py-16 md:py-24">
        <div className="container-shell">
          <h2 className="text-3xl font-bold">Frequently asked questions</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-md border border-line bg-paper p-6">
                <summary className="cursor-pointer text-lg font-bold text-ink">{faq.question}</summary>
                <p className="mt-3 text-sm leading-7 text-graphite">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <LeadCapture title={`Request ${service.title} support`} />
    </>
  );
}

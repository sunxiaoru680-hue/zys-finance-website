import Image from "next/image";
import { BadgeCheck, ExternalLink } from "lucide-react";
import accountingCertificate from "@/public/images/credentials/amy-sun-accounting-qualification.webp";
import taxCertificate from "@/public/images/credentials/amy-sun-tax-advisor-qualification.webp";

const certificates = [
  {
    image: accountingCertificate,
    href: "/images/credentials/amy-sun-accounting-qualification.webp",
    en: { title: "Intermediate Accounting Professional Qualification", subtitle: "Approved by the Ministry of Human Resources and Social Security and the Ministry of Finance of China", date: "9 September 2019" },
    zh: { title: "会计专业技术资格（中级）", subtitle: "中华人民共和国人力资源和社会保障部、财政部批准颁发", date: "2019年9月9日" }
  },
  {
    image: taxCertificate,
    href: "/images/credentials/amy-sun-tax-advisor-qualification.webp",
    en: { title: "Tax Advisor Qualification", subtitle: "Issued by the China Certified Tax Agents Association under the supervision of the Ministry of Human Resources and Social Security and the State Taxation Administration", date: "14 November 2021" },
    zh: { title: "税务师职业资格", subtitle: "人力资源和社会保障部、国家税务总局监制，中国注册税务师协会颁发", date: "2021年11月14日" }
  }
] as const;

export function ProfessionalCredentials({ language = "en" }: { language?: "en" | "zh" }) {
  const zh = language === "zh";
  return (
    <section id="professional-credentials" className="border-y border-line bg-paper py-14 md:py-20">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-evergreen"><BadgeCheck aria-hidden="true" className="h-5 w-5" />{zh ? "专业资质" : "Professional credentials"}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-ink md:text-4xl">{zh ? "孙小茹（Amy Sun）" : "Amy Sun (Xiaoru Sun)"}</h2>
          <p className="mt-4 text-base leading-7 text-graphite">{zh ? "中级会计专业技术资格与税务师职业资格。以下为孙小茹个人专业资格证明。" : "Intermediate accounting and tax advisor qualifications in China. The following certificates document Amy Sun’s individual professional qualifications."}</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certificates.map((certificate) => {
            const detail = zh ? certificate.zh : certificate.en;
            return (
              <article key={certificate.href} className="flex flex-col overflow-hidden rounded-md border border-line bg-white shadow-sm">
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold leading-snug text-ink">{detail.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-graphite">{detail.subtitle}</p>
                  <p className="mt-2 text-sm font-semibold text-evergreen">{zh ? "批准日期：" : "Approval date: "}{detail.date}</p>
                </div>
                <a href={certificate.href} target="_blank" rel="noopener noreferrer" aria-label={`${detail.title} — ${zh ? "查看脱敏证书大图" : "view larger redacted certificate"}`} className="group focus-ring flex flex-1 flex-col justify-center border-t border-line bg-paper p-3 sm:p-5">
                  <Image src={certificate.image} alt={`${detail.title} — ${zh ? "个人信息已遮盖" : "personal identifiers redacted"}`} className="mx-auto h-auto w-full max-w-full rounded border border-line object-contain" sizes="(max-width: 767px) 96vw, 48vw" />
                  <span className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-evergreen group-hover:underline">{zh ? "查看脱敏证书大图" : "View larger redacted certificate"}<ExternalLink aria-hidden="true" className="h-4 w-4" /></span>
                </a>
              </article>
            );
          })}
        </div>
        <p className="mt-5 max-w-4xl text-sm leading-6 text-graphite">{zh ? "为保护个人隐私，身份证号码、出生日期、证书管理编号及二维码已遮盖。上述为个人专业资格，不代表公司的经营许可或特定业务执业许可。" : "Personal identification numbers, dates of birth, certificate management numbers and QR codes are redacted for privacy. These are individual professional qualifications, not a company operating licence or a licence to perform all regulated services."}</p>
      </div>
    </section>
  );
}

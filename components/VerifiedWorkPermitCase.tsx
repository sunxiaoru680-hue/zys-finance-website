import Image from "next/image";
import { BadgeCheck, ExternalLink } from "lucide-react";
import englishNotice from "@/public/images/cases/syria-short-term-work-permit-notice-en.webp";
import chineseNotice from "@/public/images/cases/syria-short-term-work-permit-notice-zh.webp";

const evidence = [
  { image: englishNotice, language: "English", zh: "英文版（节选）", href: "/images/cases/syria-short-term-work-permit-notice-en.webp" },
  { image: chineseNotice, language: "Chinese", zh: "中文版（节选）", href: "/images/cases/syria-short-term-work-permit-notice-zh.webp" }
] as const;

export function VerifiedWorkPermitCase({ language = "en" }: { language?: "en" | "zh" }) {
  const zh = language === "zh";
  return (
    <section id="syria-work-permit-notice" className="border-y border-line bg-paper py-14 md:py-20">
      <div className="container-shell">
        <article className="rounded-md border border-line bg-white shadow-sm">
          <div className="p-6 sm:p-8">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-evergreen"><BadgeCheck aria-hidden="true" className="h-5 w-5" />{zh ? "真实客户案例 · 脱敏文件" : "Actual client case · Redacted evidence"}</p>
            <h2 className="mt-3 max-w-4xl text-3xl font-bold leading-tight text-ink md:text-4xl">{zh ? "叙利亚客户：来华短期工作许可通知已下发" : "Syrian client: China short-term work permit notice issued"}</h2>
            <div className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-3">
              {[
                [zh ? "客户国家" : "Client country", zh ? "叙利亚" : "Syria"],
                [zh ? "签发月份" : "Issued", zh ? "2026年12月" : "December 2026"],
                [zh ? "通知类型" : "Notice type", zh ? "来华短期工作（90日及以下）" : "Short-term work (up to 90 days)"]
              ].map(([label, value]) => <div className="rounded bg-paper p-4" key={label}><p className="font-semibold text-graphite">{label}</p><p className="mt-1 font-bold text-ink">{value}</p></div>)}
            </div>
            <p className="mt-5 max-w-4xl text-base leading-7 text-graphite">{zh ? "客户的《外国人工作许可通知》已经下发，可在通知有效期内按相关规定申请Z签证。以下中英文文件节选为同一个实际案例的脱敏凭证。" : "The client's Notification Letter of Foreigner's Work Permit has been issued. The client may use the notice to apply for a Z visa, subject to the notice’s validity and relevant requirements. The redacted English and Chinese document excerpts below relate to the same actual case."}</p>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-graphite">{zh ? "工作许可通知并不等于Z签证已经签发，也不代表入境或居留已经获批；后续结果以使领馆及相关主管部门审批为准。" : "A work permit notification is not proof that the Z visa, entry permission or residence permit has been granted. Any subsequent approval remains subject to the relevant consular and other competent authorities."}</p>
          </div>
          <div className="grid gap-5 border-t border-line bg-paper p-4 sm:p-6 md:grid-cols-2">
            {evidence.map((item) => <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="group focus-ring flex flex-col items-center rounded-md border border-line bg-white p-3 sm:p-4" aria-label={zh ? `查看${item.zh}脱敏通知大图` : `View larger redacted ${item.language} notice`}>
              <p className="mb-3 text-base font-bold text-ink">{zh ? item.zh : `${item.language} notice (excerpt)`}</p>
              <Image src={item.image} alt={zh ? `${item.zh}外国人工作许可通知（客户信息已遮盖）` : `${item.language} Notification Letter of Foreigner's Work Permit (client details redacted)`} className="h-auto w-full rounded border border-line object-contain" sizes="(max-width: 767px) 96vw, 48vw" />
              <span className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-evergreen group-hover:underline">{zh ? "查看脱敏通知大图" : "View larger redacted notice"}<ExternalLink aria-hidden="true" className="h-4 w-4" /></span>
            </a>)}
          </div>
          <p className="px-6 py-4 text-sm leading-6 text-graphite sm:px-8">{zh ? "客户身份、雇主、证件及其他可识别信息已遮盖。" : "Client identity, employer, document numbers and other identifying details have been redacted."}</p>
        </article>
      </div>
    </section>
  );
}

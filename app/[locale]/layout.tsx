import type { Metadata } from "next";
import Script from "next/script";
import { googleAdsId } from "@/components/seo";
import "../globals.css";
import { SiteContent, siteMetadata } from "@/components/SiteDocument";
import { isInternationalLocale, localizedLandingContent } from "@/lib/localizedLanding";

export const metadata: Metadata = siteMetadata;

export default async function InternationalRootLayout({
  children, params
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  const lang = isInternationalLocale(locale) ? localizedLandingContent[locale].htmlLang : "en";
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={lang} dir={direction}>
      <head>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`} strategy="beforeInteractive" />
        <Script id="google-ads-tag" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${googleAdsId}');`}
        </Script>
      </head>
      <body><SiteContent>{children}</SiteContent></body>
    </html>
  );
}

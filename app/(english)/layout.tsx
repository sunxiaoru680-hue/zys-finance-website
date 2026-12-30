import type { Metadata } from "next";
import Script from "next/script";
import { googleAdsId } from "@/components/seo";
import "../globals.css";
import { SiteContent, siteMetadata } from "@/components/SiteDocument";

export const metadata: Metadata = siteMetadata;

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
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

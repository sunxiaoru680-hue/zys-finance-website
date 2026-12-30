import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { StickyCTA } from "@/components/StickyCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguagePrompt } from "@/components/LanguagePrompt";
import { MetaPixel } from "@/components/MetaPixel";
import {
  companyName,
  brandSubtitle,
  coreKeywords,
  ogImage,
  socialSharingDescription,
  socialSharingTitle,
  localBusinessSchema,
  organizationSchema,
  siteUrl,
  StructuredData
} from "@/components/seo";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "China Business & Tax Advisory | ZYS Advisory",
    template: "%s | ZYS Advisory"
  },
  description:
    "China company registration, accounting, tax, work permits and cross-border business support for international founders and companies.",
  icons: {
    icon: [
      { url: "/branding/favicon.ico" },
      { url: "/branding/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/branding/favicon-16.png", sizes: "16x16", type: "image/png" }
    ],
    apple: [{ url: "/branding/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  keywords: [
    ...coreKeywords,
    "Nanjing ZYS Advisory",
    "China WFOE registration",
    "foreign investor company registration China",
    "China work permit services",
    "audit services China",
    "foreign investment consulting China"
  ],
  alternates: {
    canonical: siteUrl,
    types: {
      "application/rss+xml": `${siteUrl}/rss.xml`
    }
  },
  openGraph: {
    title: socialSharingTitle,
    description: socialSharingDescription,
    url: siteUrl,
    siteName: "ZYS Advisory",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `${companyName} ${brandSubtitle}`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: socialSharingTitle,
    description: socialSharingDescription,
    images: [ogImage]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export function SiteContent({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <StructuredData data={organizationSchema()} />
      <StructuredData data={localBusinessSchema()} />
      <MetaPixel />
      <Header />
      <LanguagePrompt />
      <main>{children}</main>
      <Footer />
      <FloatingWhatsApp />
      <StickyCTA />
    </>
  );
}

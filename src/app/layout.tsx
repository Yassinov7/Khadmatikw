import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { ContactAnalytics } from "@/components/ContactAnalytics";
import { JsonLd } from "@/components/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_ROBOTS,
  SITE_NAME,
  SITE_URL,
  organizationJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ستلايت الرجاء | خدمات الإنترنت والWi‑Fi في الكويت",
    template: "%s | ستلايت الرجاء",
  },
  description: "خدمات الإنترنت المنزلية والمكاتب في الكويت: مقوي Wi‑Fi، تركيب احترافي، اختيار أفضل باقات الإنترنت، ودعم فني مباشر.",
  keywords: ["خدمات الإنترنت الكويت", "مقوي Wi‑Fi", "أفضل باقات الإنترنت", "تركيب شبكات", "ستلايت الرجاء"],
  robots: DEFAULT_ROBOTS,
  openGraph: {
    title: "ستلايت الرجاء | خدمات الإنترنت والWi‑Fi في الكويت",
    description: "حلول إنترنت احترافية للمنازل والمكاتب مع مقوي Wi‑Fi وتركيب فني وخدمة دعم مستمرة.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "ar_KW",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ستلايت الرجاء | خدمات الإنترنت والWi‑Fi في الكويت",
    description: "خدمات الإنترنت الاحترافية في الكويت: تركيب، تحسين التغطية، واختيار الباقة المناسبة.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <script
          id="google-tag-manager"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TLS3DCFL" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700&display=swap" rel="stylesheet" />
        <meta name="viewport"
         content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1D4ED8" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="google-site-verification" content="oXCqPOZS_04y_vmGu_bEcjt98R74gt7-8EREK_Wr-Ic" />
        <meta name="google-site-verification" content="psU3BfZ9sgstoeZ9fPeZoAhFIzHZyxSxcAoR0zHyhKo" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/icon-512x512.png" sizes="512x512" />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-[#f7f8f7] antialiased"
        style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}>
        <JsonLd data={[organizationJsonLd(), webSiteJsonLd()]} />
        <ContactAnalytics />
        <a href="#main-content" className="skip-link">انتقل إلى المحتوى</a>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" className="min-w-0 flex-1 overflow-visible" tabIndex={-1}>{children}</main>
          <Footer />
        </div>
        <FloatingContact />
      </body>
    </html>
  );
}

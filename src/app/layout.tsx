import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { StaticBreadcrumbSchema } from "@/components/breadcrumb-schema";
import { siteConfig } from "@/lib/site";
import { defaultSocialImage } from "@/lib/seo/page-metadata";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { SitePopups } from "@/components/site-popups";
import { JsonLd } from "@/components/JsonLd";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

const GA_TRACKING_ID =
  process.env.NEXT_PUBLIC_GA_TRACKING_ID ||
  process.env.NEXT_PUBLIC_GA_ID ||
  "G-FL45WCJF8L";
const GOOGLE_TAG_MANAGER_ID =
  process.env.NEXT_PUBLIC_GTM_ID || "GTM-KTZ7XWNS";
const FACEBOOK_PIXEL_ID =
  process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || "1993102121396051";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Pakistan tours",
    "domestic travel",
    "Hunza tours",
    "Skardu tours",
    "travel agency Pakistan",
  ],
  icons: {
    apple: "/images/package-cards/logo.webp",
  },
  openGraph: {
    type: "website",
    title: siteConfig.name,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    images: [defaultSocialImage],
  },
  twitter: {
    // Title, description and image follow each page's openGraph values.
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="site-theme site-page-gradient min-h-full flex flex-col font-[var(--font-body)] text-[var(--text-primary)]">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_MANAGER_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[200] rounded-md bg-[#FCC000] px-4 py-3 font-semibold text-black focus:not-sr-only"
        >
          Skip to main content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: siteConfig.name,
            url: siteConfig.siteUrl,
            telephone: siteConfig.phone,
            email: siteConfig.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: "PECHS, Block 2, Tariq Road",
              addressLocality: "Karachi",
              addressCountry: "PK",
            },
          }}
        />
        <AnalyticsScripts
          gaTrackingId={GA_TRACKING_ID}
          googleTagManagerId={GOOGLE_TAG_MANAGER_ID}
          facebookPixelId={FACEBOOK_PIXEL_ID}
        />
        {FACEBOOK_PIXEL_ID ? (
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${FACEBOOK_PIXEL_ID}&ev=PageView&noscript=1`}
              alt="Facebook Pixel"
            />
          </noscript>
        ) : null}
        <StaticBreadcrumbSchema />
        <SitePopups />
        {children}
      </body>
    </html>
  );
}

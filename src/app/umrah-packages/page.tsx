import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { MiqatLanding } from "@/components/miqat";
import { PageShell } from "@/components/page-shell";
import { getUmrahPackageSummaries } from "@/lib/data/umrah-packages";

const miqatSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://hodophile.pk";

export const metadata: Metadata = {
  title: brandedTitle("MIQAT by Hodophile | Luxury Umrah Packages"),
  description:
    "MIQAT by Hodophile offers premium Umrah packages with curated hospitality, quote-on-request rates, and spiritually focused support.",
  alternates: {
    canonical: `${miqatSiteUrl}/umrah-packages`,
  },
  openGraph: {
    title: "MIQAT by Hodophile | Luxury Umrah Packages",
    description:
      "Begin your sacred journey with MIQAT by Hodophile through premium Umrah planning, trusted guidance, and elegant travel execution.",
    url: `${miqatSiteUrl}/umrah-packages`,
    images: [defaultSocialImage],
  },
};

export default function UmrahPackagesPage() {
  return (
    <PageShell wide noTopPadding>
      <MiqatLanding packages={getUmrahPackageSummaries()} />
    </PageShell>
  );
}

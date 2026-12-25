import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { PageShell } from "@/components/page-shell";
import { CompareTripsClient } from "@/components/travel-discovery";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: brandedTitle("Compare Pakistan Tour Routes"),
  description: "Compare domestic Pakistan tour packages by listed price, duration, route, and optional fit to your explicit preferences.",
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: "Compare Pakistan Tour Routes",
    description: "Review objective route details and see how selected journeys fit the preferences you choose.",
    url: absoluteUrl("/compare"),
    images: [defaultSocialImage],
  },
};

export default function ComparePage() {
  return (
    <PageShell wide>
      <div className="pt-8 md:pt-10">
        <h1 className="mb-6 text-3xl font-semibold text-stone-950 sm:text-4xl">Compare Pakistan tour routes</h1>
        <CompareTripsClient />
      </div>
    </PageShell>
  );
}

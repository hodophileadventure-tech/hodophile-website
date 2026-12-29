import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { AdventureToursContent } from "@/components/adventure-tours-content";
import { PageShell } from "@/components/page-shell";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: brandedTitle("Adventure Tours in Pakistan"),
  description:
    "Explore Karakoram climbing expeditions and mountain trekking itineraries to K2 Base Camp, Nanga Parbat Base Camp and Haramosh Valley.",
  alternates: {
    canonical: "/tours/adventure",
  },
  openGraph: {
    title: "Adventure Tours in Pakistan",
    description:
      "Explore Karakoram climbing expeditions and mountain trekking itineraries to K2 Base Camp, Nanga Parbat Base Camp and Haramosh Valley.",
    url: absoluteUrl("/tours/adventure"),
    images: [defaultSocialImage],
  },
};

export default function AdventureToursPage() {
  return (
    <PageShell wide noTopPadding>
      <AdventureToursContent />
    </PageShell>
  );
}

import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { JourneyCard } from "@/components/journey-card";
import { PageHeroImage } from "@/components/page-hero-image";
import { PageShell } from "@/components/page-shell";
import { absoluteUrl, destinations } from "@/lib/site";
import { getTourIdeaPrice, getTourIdeasForDestination } from "@/lib/data/tour-discovery-ideas";
import { getTourPackagesForDestination } from "@/lib/data/tour-packages";

export const metadata: Metadata = {
  title: brandedTitle("Pakistan Travel Destinations"),
  description:
    "Explore destinations in Pakistan including Hunza, Skardu, Swat, Naran, Kashmir, Nathia Gali, Chitral and Kumrat.",
  alternates: {
    canonical: "/destinations",
  },
  openGraph: {
    title: "Pakistan Travel Destinations",
    description:
      "Explore Hunza, Skardu, Swat, Naran and more, and plan a family or custom tour across Pakistan.",
    url: absoluteUrl("/destinations"),
    images: [defaultSocialImage],
  },
};

export default function DestinationsPage() {
  return (
    <PageShell wide noTopPadding>
      <PageHeroImage
        image="/images/package-cards/images__editorial__editorial-4.webp?v=2"
        imageAlt="Mountain valley with river"
        videoSrc="/videos/destinations-hero-upload.mp4?v=2"
        videoOverlay="subtle"
        eyebrow="Destinations"
        title="Find your next destination in Pakistan."
        description="Explore Pakistan's finest places, compare routes, and find the right season for your trip."
      />

      <section className="site-section-gap mx-auto grid max-w-[96rem] gap-6 md:grid-cols-2 xl:grid-cols-3">
        {destinations.map((destination) => {
          const packages = getTourPackagesForDestination(destination.slug);
          const lowest = packages
            .map((item) => item.pricePerPerson)
            .filter((price): price is number => typeof price === "number")
            .sort((a, b) => a - b)[0];
          const lowestIdea = getTourIdeasForDestination(destination.slug)
            .filter((idea) => idea.packagePrice)
            .sort((a, b) => (a.packagePrice?.amount ?? 0) - (b.packagePrice?.amount ?? 0))[0];
          const ideaPrice = packages.length === 0 && lowestIdea ? getTourIdeaPrice(lowestIdea) : undefined;
          return (
            <JourneyCard
              key={destination.name}
              href={`/destinations/${destination.slug}`}
              image={destination.image}
              imageAlt={destination.imageNote ?? destination.name}
              imageCaption={destination.imageNote}
              imageSizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              imageHeight="aspect-[16/10]"
              eyebrow={`Best time to visit · ${destination.season}`}
              title={destination.name}
              bodyClassName="p-6"
            >
              <p className="text-sm leading-7 text-stone-600">{destination.description}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-stone-300 pt-4 text-sm text-stone-600">
                {destination.duration ? <span>Ideal duration: {destination.duration}</span> : null}
                <span className="font-semibold text-[#806000]">{lowest ? `From PKR ${lowest.toLocaleString()} per person` : ideaPrice ?? "Quote on request"}</span>
              </div>
              <span className="site-button-primary mt-5">
                Explore destination
              </span>
            </JourneyCard>
          );
        })}
      </section>
    </PageShell>
  );
}

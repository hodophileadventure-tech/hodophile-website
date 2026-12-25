import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { JsonLd } from "@/components/JsonLd";
import { PageHeroImage } from "@/components/page-hero-image";
import { PageShell } from "@/components/page-shell";
import { JourneyCard } from "@/components/journey-card";
import { absoluteUrl } from "@/lib/site";
import { additionalHoneymoonPackages } from "@/lib/data/additional-honeymoon-packages";

export const metadata: Metadata = {
  title: brandedTitle("Best Tour Company for Couples in Pakistan: Plans and Prices"),
  description:
    "Find the best tour company for couples in Pakistan. Explore romantic itineraries, price factors, best places, safety tips and how to book a private trip.",
  alternates: {
    canonical: "/honeymoon-packages",
  },
  openGraph: {
    title: "Best Tour Company for Couples in Pakistan: Plans and Prices",
    description:
      "Explore romantic Pakistan itineraries, honeymoon destinations, price factors and private couples trips with Hodophile Adventures.",
    url: absoluteUrl("/honeymoon-packages"),
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Tour Company for Couples in Pakistan",
    description: "Explore romantic Pakistan itineraries and private couples trips.",
  },
};

const honeymoonPackages = Object.values(additionalHoneymoonPackages);

export default function HoneymoonPackagesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is the best tour company for couples in Pakistan?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The best company for couples has a verifiable tourism licence, offers private transport, uses verified hotels, shares a clear written quote and provides support during the trip.",
              },
            },
            {
              "@type": "Question",
              name: "Which places in Pakistan are best for a couples trip?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Hunza, Skardu, Swat, Naran Kaghan and Neelum Valley are popular choices. Hunza and Skardu suit dramatic scenery, Swat offers easy access and Naran is ideal in summer.",
              },
            },
            {
              "@type": "Question",
              name: "How much does a couples tour in Pakistan cost?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Cost depends on the destination, hotel category, vehicle, season and whether flights are included. Confirm whether the quote is per person or per couple and request a complete inclusion and exclusion list.",
              },
            },
            {
              "@type": "Question",
              name: "What is the best time for a honeymoon in Pakistan?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "May to October suits most northern routes. Spring and September to October offer fewer crowds, June to August is busiest and winter suits snow trips with flexible plans.",
              },
            },
            {
              "@type": "Question",
              name: "Can I customize a couples tour in Pakistan?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Hodophile Adventures offers customized destinations, dates, hotels, transport and pace, with an itinerary and quote shared before booking.",
              },
            },
          ],
        }}
      />
      <PageShell wide noTopPadding>
      <PageHeroImage
        image="/images/package-cards/images__honeymoon__hero.webp"
        imageAlt="Honeymoon header"
        videoSrc="/videos/honeymoon-hero.mp4?v=2"
        eyebrow="Couples and honeymoon travel"
        title="Best Tour Company for Couples in Pakistan"
        description="Choose licensed, private and thoughtfully paced honeymoon journeys across Hunza, Skardu, Swat, Naran and Kashmir."
      />

      <section className="site-section-gap grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {honeymoonPackages.map((item) => (
          <JourneyCard
            key={item.slug}
            href={`/honeymoon-packages/${item.slug}`}
            image={item.image}
            imageAlt={item.name}
            imageHeight="aspect-[16/10]"
            badge={item.duration}
            title={item.name}
            bodyClassName="p-5 sm:p-6"
          >
            <p className="line-clamp-2 flex-1 text-sm leading-6 text-stone-600">{item.detail}</p>
            {item.includes?.length ? (
              <p className="mt-3 text-xs leading-5 text-stone-500">
                {item.includes.slice(0, 3).join(" · ")}
              </p>
            ) : null}
            <div className="mt-5 flex items-end justify-between gap-4 border-t border-stone-300 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-stone-500">From</p>
                <p className="mt-1 text-xl font-semibold text-[#806000]">{item.price ?? "Contact us"}</p>
              </div>
              <span className="text-sm font-bold uppercase tracking-[0.12em] text-stone-900 transition group-hover:text-[#806000]">
                View journey ↗
              </span>
            </div>
          </JourneyCard>
        ))}
      </section>
      </PageShell>
    </>
  );
}

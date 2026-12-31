import type { Metadata } from "next";
import Link from "next/link";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { PageHeroImage } from "@/components/page-hero-image";
import { PageShell } from "@/components/page-shell";
import { TeamDirectory } from "@/components/team-directory";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: brandedTitle("Our Team"),
  description:
    "Meet the leadership, travel specialists, operations team, and creative professionals behind Hodophile Adventures.",
  alternates: {
    canonical: "/our-team",
  },
  openGraph: {
    title: "Our Team",
    description:
      "Meet the people behind Hodophile Adventures and the domestic Pakistan travel experiences we plan and deliver.",
    url: absoluteUrl("/our-team"),
    images: [defaultSocialImage],
  },
};

export default function OurTeamPage() {
  return (
    <PageShell wide noTopPadding>
      <PageHeroImage
        image="/images/editorial/about-us-hero.webp?v=2"
        imageAlt="Autumn trees around a lake in Skardu"
        imageClassName="object-cover object-[center_25%]"
        eyebrow="Our Team"
        title="Meet the people who plan your trip."
        description="From your first message to your last day on the road, this is the team looking after you."
      />

      <div className="site-section-gap">
        <TeamDirectory />
      </div>

      <section className="site-full-bleed site-section-gap bg-[#f7f3ea] px-6 py-10 lg:px-16 lg:py-14">
        <div className="mx-auto flex max-w-[96rem] flex-wrap items-center justify-between gap-6">
          <div>
            <h2>Planning a trip?</h2>
            <p className="mt-3 max-w-xl text-base text-stone-700">Tell us where you want to go, and our team will send you a day-by-day plan with a written quote.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/make-my-trip" className="site-button-primary">Plan my trip</Link>
            <Link href="/contact-us" className="site-button-secondary">Contact us</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

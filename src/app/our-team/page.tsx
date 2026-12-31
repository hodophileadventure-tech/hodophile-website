import type { Metadata } from "next";
import Image from "next/image";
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

      <TeamDirectory />

      <section className="site-full-bleed site-section-gap theme-preserve-dark isolate overflow-hidden bg-[#101010] text-white">
        <Image src="/images/gallery/gallery-031.webp" alt="A Hodophile group together on a mountain road" fill sizes="100vw" className="absolute inset-0 -z-20 object-cover object-[70%_22%] lg:object-[center_22%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/45 to-black/10 lg:bg-linear-to-r lg:from-black/95 lg:via-black/60 lg:to-transparent" />
        <div className="mx-auto flex min-h-[34rem] max-w-[96rem] items-end px-6 py-12 lg:min-h-[38rem] lg:items-center lg:px-16">
          <div className="max-w-lg">
            <h2 className="text-white">Travel with us</h2>
            <p className="mt-4 text-base text-white/85">Tell us where you want to go, and our team will send you a day-by-day plan with a written quote.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/make-my-trip" className="site-button-primary">Plan my trip</Link>
              <Link href="/contact-us" className="site-button-secondary">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

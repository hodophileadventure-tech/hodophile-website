import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { PageHeroImage } from "@/components/page-hero-image";
import { PageShell } from "@/components/page-shell";
import { UmrahBookingForm } from "@/components/umrah-booking-form";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: brandedTitle("MIQAT by Hodophile | Book Your Umrah Package"),
  description:
    "Book your MIQAT by Hodophile package with a dedicated form for hotel distance, transportation, and airline preferences.",
  alternates: {
    canonical: "/umrah-packages/book",
  },
  openGraph: {
    title: "MIQAT by Hodophile | Book Your Umrah Package",
    description:
      "Submit your Umrah travel details for MIQAT by Hodophile with hotel distance selection, transfer preferences, and airline choice.",
    url: absoluteUrl("/umrah-packages/book"),
    images: [defaultSocialImage],
  },
};

export default function UmrahBookingPage() {
  return (
    <PageShell wide noTopPadding>
      <PageHeroImage
        image="/images/package-cards/images__miqat__miqat-booking-header.webp?v=2"
        imageAlt="MIQAT by Hodophile Umrah booking form"
        imageClassName="object-contain object-center"
        eyebrow="MIQAT Booking"
        title="Reserve your Umrah details with a dedicated MIQAT package form."
        description="Choose hotel distances, transportation preferences, airline routing, and passenger details in one elegant booking experience."
      />

      <UmrahBookingForm />
    </PageShell>
  );
}

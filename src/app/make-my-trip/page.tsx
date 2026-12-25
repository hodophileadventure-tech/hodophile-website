import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { absoluteUrl } from "@/lib/site";
import { MakeMyTripForm } from "@/components/make-my-trip-form";

export const metadata: Metadata = {
  title: brandedTitle("Custom Trip Planner for Pakistan"),
  description:
    "A trip request page for domestic Pakistan itineraries, route selection, and travel planning.",
  alternates: {
    canonical: "/make-my-trip",
  },
  openGraph: {
    title: "Custom Trip Planner for Pakistan",
    description: "Submit your travel details and request a custom domestic Pakistan plan.",
    url: absoluteUrl("/make-my-trip"),
    images: [defaultSocialImage],
  },
};

export default function MakeMyTripPage() {
  return (
    <main className="site-page-gradient min-h-screen overflow-x-clip">
      <MakeMyTripForm />
    </main>
  );
}
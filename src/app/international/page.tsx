import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { InternationalInquiryForm } from "@/components/international-inquiry-form";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/page-shell";
import { bahasaPageApproved, internationalLanguages, internationalPages, internationalPaths, visaOperatorList } from "@/lib/data/international";
import { breadcrumbData } from "@/lib/seo/breadcrumbs";
import { defaultSocialImage, pageTitle } from "@/lib/seo/page-metadata";
import { absoluteUrl } from "@/lib/site";

const title = "Pakistan Tours for International Visitors";
const description = "Private Pakistan tours for visitors from Malaysia, Indonesia and beyond. Blossom season, visa steps, safety, halal family travel and quotes in US dollars.";

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: internationalPaths.en, languages: internationalLanguages },
  openGraph: { title, description, url: absoluteUrl(internationalPaths.en), images: [defaultSocialImage] },
};

const steps = [
  ["Send your dates", "Tell us your country, travel month, group size and what you want to see."],
  ["Read the written quote", "It gives a USD price, the hotels, and what is and is not included."],
  ["Apply for your visa", "Use the official website. We provide the booking details you need."],
  ["Arrive", "You have your guide and driver contacts before you board."],
];

export default function InternationalPage() {
  const tours = internationalPages.filter((page) => page.isTour);
  const guides = internationalPages.filter((page) => !page.isTour);

  return (
    <PageShell wide>
      <JsonLd data={breadcrumbData([["Visiting Pakistan from abroad", internationalPaths.en]])} />
      <div className="mx-auto max-w-6xl pt-6">
        <section className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100">
              <Image src="/images/destinations/hunza-home-lake.webp" alt="Boats on Attabad Lake in Hunza" fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div>
            <h1>Visiting Pakistan from abroad</h1>
            <p className="mt-4 text-base text-stone-700">
              Hodophile Adventures Pakistan is a licensed tour operator in Karachi. We plan private trips to Hunza, Skardu, Swat and the historic cities, with prices in US dollars and one team to answer your questions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#inquiry" className="site-button-primary">Ask for a USD quote</a>
              <Link href="/international/pakistan-visa-guide" className="site-button-secondary">Visa guide</Link>
            </div>
            {bahasaPageApproved ? <Link href={internationalPaths.id} hrefLang="id" lang="id" className="site-text-link mt-5 inline-block">Baca dalam Bahasa Indonesia</Link> : null}
          </div>
        </section>

        <section className="site-section-gap">
          <h2>Where to start</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {tours.map((page) => (
              <Link key={page.slug} href={`/international/${page.slug}`} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100">
                  <Image src={page.image} alt={page.imageAlt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </span>
                <span className="mt-3 block text-xl font-bold text-stone-950 group-hover:underline">{page.title}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="site-section-gap max-w-4xl">
          <h2>Before you book</h2>
          <ul className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
            {guides.map((page) => (
              <li key={page.slug} className="py-4">
                <Link href={`/international/${page.slug}`} className="text-base font-bold text-stone-950 hover:underline">{page.title}</Link>
                <p className="mt-1 text-base text-stone-700">{page.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="site-section-gap">
          <h2>How booking works</h2>
          <ol className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([heading, text], index) => (
              <li key={heading}>
                <span className="block text-base font-bold text-stone-950">{index + 1}. {heading}</span>
                <span className="mt-1 block text-base text-stone-700">{text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="site-section-gap max-w-4xl">
          <h2>Check who you are dealing with</h2>
          <p className="mt-3 text-base text-stone-700">
            Our full name is Hodophile Adventures Pakistan. We hold Tourism License No. 5436, and we appear on the list of tour operators published by Pakistan&apos;s online visa system. Companies with similar names are not connected to us, so check that messages come from the phone number and email address on this website.
          </p>
          <a href={visaOperatorList} target="_blank" rel="noopener noreferrer" className="site-text-link mt-4 inline-block">See the official list of tour operators</a>
        </section>

        <div className="site-section-gap max-w-4xl"><InternationalInquiryForm tour="Pakistan trip from abroad" /></div>
      </div>
    </PageShell>
  );
}

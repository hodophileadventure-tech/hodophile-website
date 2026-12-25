import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import { UmrahDurationTabs } from "@/components/miqat/umrah-duration-tabs";
import { PageShell } from "@/components/page-shell";
import { umrahQuoteUrl } from "@/lib/data/umrah-options";
import { getUmrahTier, umrahTiers, type UmrahTier } from "@/lib/data/umrah-packages";
import { breadcrumbData, tripSchema } from "@/lib/seo/breadcrumbs";
import { defaultSocialImage, metaDescription, pageTitle } from "@/lib/seo/page-metadata";
import { absoluteUrl, whatsappUrl } from "@/lib/site";

type PageProps = { params: Promise<{ tier: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return umrahTiers.map((tier) => ({ tier: tier.slug }));
}

function summary(tier: UmrahTier) {
  const { makkah, madinah } = tier.stays[15];
  return `${tier.name} Umrah package for 10, 15 or 20 days with ${makkah.hotel} in Makkah and ${madinah.hotel} in Madinah. Request a quote for your dates.`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const tier = getUmrahTier((await params).tier);
  if (!tier) return {};

  const title = `${tier.name} Umrah Package | 10, 15 & 20 Days`;
  const description = metaDescription(summary(tier));
  const path = `/umrah-packages/${tier.slug}`;
  return {
    title: pageTitle(title),
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: absoluteUrl(path), type: "website", images: [defaultSocialImage] },
  };
}

function hotelNote(tier: UmrahTier) {
  const { makkah, madinah } = tier.stays[15];
  const shuttle = (distance: string) => distance === "Shuttle transfer";
  if (shuttle(makkah.distance) && shuttle(madinah.distance)) {
    return "Both hotels use a shuttle, so allow extra time before each prayer. If anyone in your group cannot manage repeated transfers, look at a package with a listed walking distance instead.";
  }
  if (shuttle(makkah.distance)) {
    return `The Makkah hotel uses a shuttle, while the Madinah hotel is listed at ${madinah.distance}. Ask us for the shuttle timings before you choose, especially with elderly travellers.`;
  }
  return `The hotels are listed at ${makkah.distance} in Makkah and ${madinah.distance} in Madinah. Ask us about slopes, steps and the gate you will use if someone in your group needs a wheelchair or walks slowly.`;
}

export default async function UmrahTierPage({ params }: PageProps) {
  const tier = getUmrahTier((await params).tier);
  if (!tier) notFound();

  const path = `/umrah-packages/${tier.slug}`;
  const packageName = `${tier.name} Umrah Package`;
  const { makkah, madinah } = tier.stays[15];

  const planning = [
    {
      title: "Flights",
      text: "You can ask for a direct or a connecting flight. The airline, timings and baggage depend on your travel dates, so they are named in the written quote. Tell us your departure city.",
    },
    {
      title: "Visa",
      text: "We guide you through the documents and the application. Saudi authorities make the decision and set the rules, so check your passport validity early and wait for approval before making other fixed plans.",
    },
    {
      title: "Ziyarat",
      text: "Ziyarat in Makkah and Madinah can be private or shared. Choose either one for each city on the booking form, and tell us if there is a place you particularly want to visit.",
    },
    {
      title: "Transport",
      text: "Airport transfers are private. Travel between Makkah and Madinah can be private or shared. You can start in either city, depending on your flight.",
    },
  ];

  const faqs = [
    {
      question: `Which hotels are in the ${tier.name} package?`,
      answer: `${makkah.hotel} in Makkah (${makkah.distance.toLowerCase()}) and ${madinah.hotel} in Madinah (${madinah.distance.toLowerCase()}). Hotels depend on availability, and your written quote names the ones confirmed for your dates.`,
    },
    {
      question: `How much does the ${tier.name} Umrah package cost?`,
      answer: "The price depends on your dates, flight, room size and number of days, so we quote each request. Choose a room above and we will send you a written quote.",
    },
    {
      question: "How are the days divided between Makkah and Madinah?",
      answer: "We agree the split with you before booking. Tell us if you would like more nights in one city.",
    },
    {
      question: "Can we travel as a family in one room?",
      answer: "Yes. Rooms for two, three, four and five people are available on request. Tell us the ages of any children, because fares and visa needs can be different for them.",
    },
  ];

  const inquiry = whatsappUrl(`Hi Hodophile, I'm interested in the ${packageName}. Please share availability and booking details.`);

  return (
    <PageShell wide>
      <JsonLd
        data={[
          breadcrumbData([["Umrah Packages", "/umrah-packages"], [`${tier.name}`, path]]),
          tripSchema({ name: packageName, description: summary(tier), path, image: tier.images[0] }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
          },
        ]}
      />
      <div className="mx-auto max-w-6xl pt-6">
        <Link href="/umrah-packages" className="site-text-link text-sm">All Umrah packages</Link>

        <section className="mt-5 grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100">
            <Image src={tier.images[0]} alt={`${tier.name} Umrah package by MIQAT`} fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow">MIQAT · {tier.originalTier}</p>
            <h1>{tier.name} Umrah package</h1>
            <p className="mt-4 text-base text-stone-700">
              Stay at {makkah.hotel} in Makkah and {madinah.hotel} in Madinah for 10, 15 or 20 days. Pick your days and room size, and we will send a written quote.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={umrahQuoteUrl(packageName)} className="site-button-primary">Quote on request</Link>
              <a href={inquiry} target="_blank" rel="noopener noreferrer" className="site-button-secondary">WhatsApp MIQAT</a>
            </div>
          </div>
        </section>

        <section className="site-section-gap">
          <h2>Days, hotels and rooms</h2>
          <div className="mt-5">
            <UmrahDurationTabs tier={{ name: tier.name, stays: tier.stays }} />
          </div>
          <p className="mt-5 max-w-3xl text-base text-stone-700">{hotelNote(tier)}</p>
        </section>

        <section className="site-section-gap">
          <h2>Flights, visa and ziyarat</h2>
          <div className="mt-5 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {planning.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p className="mt-2 text-base text-stone-700">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="site-section-gap grid gap-8 sm:grid-cols-2 sm:gap-12">
          <div>
            <h2>What we arrange</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-stone-700">
              <li>Hotel stays in Makkah and Madinah</li>
              <li>Flight options for your dates</li>
              <li>Guidance with Umrah visa documents</li>
              <li>Airport and intercity transfers</li>
              <li>Ziyarat, private or shared</li>
            </ul>
          </div>
          <div>
            <h2>Check in your quote</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-stone-700">
              <li>Whether meals are included, and which ones</li>
              <li>Airline, baggage allowance and flight times</li>
              <li>Visa and insurance fees</li>
              <li>Payment dates and cancellation terms</li>
              <li>Anything you will pay for in Saudi Arabia</li>
            </ul>
          </div>
        </section>

        <section className="site-section-gap" aria-label="Photos of Makkah and Madinah">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {[
              { src: "/images/umrah/kabah-shareef.webp", alt: "The Kaaba in Makkah" },
              { src: "/images/umrah/masjid-nabvi.webp", alt: "The Prophet's Mosque in Madinah" },
            ].map((photo) => (
              <div key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100">
                <Image src={photo.src} alt={photo.alt} fill sizes="50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>

        <section className="site-section-gap max-w-4xl">
          <h2>Questions about {tier.name}</h2>
          <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary className="cursor-pointer py-4 text-base font-semibold text-stone-950">{faq.question}</summary>
                <p className="pb-5 text-base text-stone-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="site-section-gap">
          <h2>Other packages</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {umrahTiers.filter((other) => other.slug !== tier.slug).map((other) => (
              <li key={other.slug}><Link href={`/umrah-packages/${other.slug}`} className="site-text-link">{other.name}</Link></li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}

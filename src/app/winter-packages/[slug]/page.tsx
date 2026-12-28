import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/page-shell";
import { WinterScene } from "@/components/winter-scene";
import { formatPkr, getWinterPackage, getWinterPackagePath, winterJeepPerPerson, winterPackages } from "@/lib/data/winter-packages";
import { breadcrumbData, tripSchema } from "@/lib/seo/breadcrumbs";
import { defaultSocialImage, metaDescription, pageTitle } from "@/lib/seo/page-metadata";
import { absoluteUrl, whatsappUrl } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return winterPackages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const item = getWinterPackage((await params).slug);
  if (!item) return {};
  const title = `${item.days} Days ${item.name} Winter Package`;
  const path = getWinterPackagePath(item.slug);
  const description = metaDescription(item.description);
  return {
    title: pageTitle(title),
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: absoluteUrl(path), images: [defaultSocialImage] },
  };
}

const included = ["Hotel stays on the route", "Breakfast and dinner", "Transport from Islamabad and back"];
const notIncluded = ["Hotel stay in Islamabad", "Jeep rides", "Lunch, snacks and drinks", "Chairlift, boating, entry tickets and other activities"];
const packing = ["A warm jacket, gloves, cap and thermal layers", "Waterproof shoes with good grip", "Your own medicines and a power bank", "Cash, as card machines are rare in the mountains"];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-stone-700">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default async function WinterPackagePage({ params }: PageProps) {
  const item = getWinterPackage((await params).slug);
  if (!item) notFound();

  const path = getWinterPackagePath(item.slug);
  const title = `${item.days} days ${item.name}`;
  const contactHref = `/contact-us?package=${encodeURIComponent(`${item.name} winter package`)}&duration=${encodeURIComponent(`${item.days} days`)}&source=package`;

  return (
    <PageShell wide>
      <JsonLd
        data={[
          breadcrumbData([[`${title} winter package`, path]]),
          {
            ...tripSchema({ name: `${title} winter package`, description: item.description, path, image: item.image }),
            offers: { "@type": "Offer", priceCurrency: "PKR", price: item.quadPerPerson, url: absoluteUrl(path), description: "Per person on quad sharing, without an Islamabad stay or jeep rides." },
          },
        ]}
      />

      <section className="site-full-bleed theme-preserve-dark text-white">
        <WinterScene className="px-4 py-8 sm:px-6 lg:px-16 lg:py-14">
          <div className="mx-auto grid max-w-[88rem] gap-7 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={item.image} alt={item.imageAlt} fill preload sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectPosition: item.imagePosition }} className="object-cover" />
            </div>
            <div className="pb-10 lg:pb-0">
              <Link href="/#winter-packages" className="text-sm font-semibold text-white underline underline-offset-4">All winter packages</Link>
              <h1 className="mt-3">{title}</h1>
              <p className="mt-4 max-w-xl text-base text-white/85">{item.intro}</p>
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <dt className="text-sm text-white/80">Quad sharing</dt>
                  <dd><span className="block text-2xl font-bold">{formatPkr(item.quadPerPerson)}</span><span className="text-sm text-white/80">per person</span></dd>
                </div>
                <div>
                  <dt className="text-sm text-white/80">Couple room</dt>
                  <dd><span className="block text-2xl font-bold">{formatPkr(item.coupleTotal)}</span><span className="text-sm text-white/80">for two people</span></dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsappUrl(`Hi Hodophile, I am interested in the ${title} winter package. Please share available dates.`)} target="_blank" rel="noopener noreferrer" className="site-button-primary">Book on WhatsApp</a>
                <Link href={contactHref} className="site-button-secondary">Send an inquiry</Link>
              </div>
            </div>
          </div>
        </WinterScene>
      </section>

      <div className="mx-auto max-w-6xl">
        <div className="site-section-gap grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <section>
            <h2>Day by day</h2>
            <p className="mt-3 text-base text-stone-700">{item.stops.join(", ")}. This is the usual plan. We confirm the final one for your dates.</p>
            <ol className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
              {item.itinerary.map((day, index) => (
                <li key={day.title} className="grid gap-1 py-4 sm:grid-cols-[5rem_1fr] sm:gap-4">
                  <span className="text-base font-bold text-[#2f5f86]">Day {index + 1}</span>
                  <span>
                    <span className="block text-base font-bold text-stone-950">{day.title}</span>
                    <span className="block text-base text-stone-700">{day.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <div className="space-y-9">
            <section>
              <h2 className="text-2xl">Included</h2>
              <List items={included} />
            </section>
            <section>
              <h2 className="text-2xl">Not included</h2>
              <List items={notIncluded} />
            </section>
            <section className="rounded-2xl border border-[#c9d8e4] p-5">
              <h2 className="text-2xl">Add a jeep ride</h2>
              <p className="mt-2 text-base text-stone-700">{formatPkr(winterJeepPerPerson)} per person, on a sharing basis. Tell us when you book.</p>
            </section>
          </div>
        </div>

        <div className="site-section-gap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <section>
            <h2>Winter roads</h2>
            <p className="mt-3 text-base text-stone-700">{item.roadNote}</p>
            <p className="mt-3 text-base text-stone-700">Snow, landslides and closures can change the route or timing. We check the road before you leave and tell you about any change.</p>
          </section>
          <section>
            <h2>What to bring</h2>
            <List items={packing} />
          </section>
        </div>

        <section className="site-section-gap">
          <h2>Booking</h2>
          <p className="mt-3 max-w-3xl text-base text-stone-700">
            Group trips need 50% in advance and private trips need 100%. Your booking is confirmed once we send the dates, hotels and total price in writing. <Link href="/terms-and-conditions" className="site-text-link">Read the terms</Link>
          </p>
        </section>

        <nav aria-label="Other winter packages" className="site-section-gap">
          <h2>Other winter packages</h2>
          <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {winterPackages.filter((other) => other.slug !== item.slug).map((other) => (
              <li key={other.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-stone-200 py-3">
                <Link href={getWinterPackagePath(other.slug)} className="site-text-link">{other.days} days {other.name}</Link>
                <span className="text-sm text-stone-600">{formatPkr(other.quadPerPerson)} per person</span>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </PageShell>
  );
}

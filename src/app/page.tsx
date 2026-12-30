import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CarFront, Compass, Globe, Heart, Mountain, Users } from "lucide-react";

import { HeroVideo } from "@/components/hero-video";
import { HomeFaqSection } from "@/components/home-faq";
import { HomeQuickLeadForm } from "@/components/home-quick-lead";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/page-shell";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { WinterPackagesSection } from "@/components/winter-packages-section";
import { getPackagePath } from "@/lib/data/package-routes";
import { testimonials } from "@/lib/data/testimonials";
import { getTourPackageById, type TourPackage } from "@/lib/data/tour-packages";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";
import { absoluteUrl, destinations, siteConfig, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: brandedTitle("Pakistan Tour Packages | Domestic Tours by Hodophile Adventures"),
  description:
    "Explore Pakistan tour packages for Hunza, Skardu, Swat, Naran and Kashmir. Book private and group tours with clear itineraries, hotels and transport.",
  keywords: [
    "Pakistan tour packages",
    "domestic Pakistan tours",
    "Pakistan family tours",
    "Hunza tour packages",
    "Skardu tour packages",
    "Swat tour packages",
    "Naran Kaghan tours",
    "Karachi to Hunza tour",
    "Karachi to Skardu tour package",
    "northern Pakistan tours from Karachi",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pakistan Tour Packages | Domestic Tours by Hodophile Adventures",
    description:
      "Explore private and group Pakistan tours with clear itineraries, hotel options, transport, and local planning support.",
    url: absoluteUrl("/"),
    images: [defaultSocialImage],
  },
  verification: {
    google: "1UimvQ9V43uPDIDakWvMPScY-iy3jqyuPl3dX_pUjx8",
  },
};

type HomeTour = { title: string; href: string; image: string; duration: string; price: string; note: string };

function packageTour(id: string, note: string, image?: string): HomeTour {
  const tour = getTourPackageById(id) as TourPackage;
  return {
    title: tour.title.replace(/^0?\d+ Days /, "").replace(/ Tour Package$/, ""),
    href: getPackagePath(tour.id),
    image: image ?? tour.image ?? destinations[0].image,
    duration: tour.duration,
    price: `From PKR ${tour.pricePerPerson.toLocaleString("en-PK")}`,
    note,
  };
}

const northernTours = [
  packageTour("hunza-skardu-naran-12-days", "From Islamabad"),
  packageTour("swat-kalam-malam-jabba-4-days", "From Islamabad"),
  packageTour("kashmir-arangkel-4-days", "From Islamabad"),
];

const karachiTours: HomeTour[] = [
  {
    title: "Naran, Hunza & Naltar",
    href: "/tours/featured/hunza-naltar",
    image: "/images/package-cards/images__featured-tours__hunza-naltar.jpg.webp?v=2",
    duration: "10 Days / 9 Nights",
    price: "From PKR 39,000",
    note: "From Karachi",
  },
  packageTour("ormara-beach-camping", "From Karachi"),
  packageTour("seasonal-53", "From Karachi"),
];

const homeDestinations = [
  { name: "Hunza Valley", href: "/tours/northern-tours/hunza-valley-tour-packages", image: "/images/destinations/hunza-home-lake.webp", season: "May to October" },
  { name: "Skardu Valley", href: "/tours/northern-tours/skardu-valley-tour-packages", image: "/images/package-cards/skardu-home-card.webp?v=2", season: "April to October" },
  { name: "Swat Valley", href: "/tours/northern-tours/swat-valley-tour-packages", image: "/images/destinations/featured-kalam-malam-jabba.webp", season: "April to November" },
  { name: "Naran Valley", href: "/tours/northern-tours/naran-valley-tour-packages", image: "/images/package-cards/images__destinations__naran-unsplash.webp?v=2", season: "May to September" },
];

const reasons = [
  ["Licensed in Pakistan", "Tourism License No. 5436, and a member of TAAP and PATO."],
  ["A written plan first", "You see the route, hotels, transport and price before you pay."],
  ["One team throughout", "The people who plan your trip stay in touch until you are home."],
];

const services = [
  { icon: CarFront, label: "Private tours", href: "/tours" },
  { icon: Users, label: "Family tours", href: "/tours/northern-tours" },
  { icon: Heart, label: "Honeymoon packages", href: "/honeymoon-packages" },
  { icon: Mountain, label: "Adventure tours", href: "/tours/adventure" },
  { icon: Globe, label: "Trips abroad", href: "/beyond-pakistan" },
  { icon: Compass, label: "Custom trips", href: "/make-my-trip" },
];

const steps = [
  ["Tell us your plan", "Destination, dates, budget and who is coming."],
  ["Get your itinerary", "We send a day-by-day route with a written quote."],
  ["Confirm and travel", "Check the inclusions, book, and keep our number for the road."],
];

function TourCard({ tour }: { tour: HomeTour }) {
  return (
    <Link href={tour.href} className="group flex gap-4 overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:border-stone-400 sm:flex-col sm:gap-0">
      <span className="relative block w-32 shrink-0 overflow-hidden bg-stone-100 sm:aspect-[4/3] sm:w-full">
        <Image src={tour.image} alt={tour.title} fill sizes="(max-width: 640px) 128px, 33vw" className="object-cover" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col py-4 pr-4 sm:p-5">
        <span className="text-sm text-stone-600">{tour.duration} · {tour.note}</span>
        <span className="mt-1 text-base font-bold leading-snug text-stone-950 group-hover:underline sm:text-xl">{tour.title}</span>
        <span className="mt-2 text-base font-semibold text-stone-950">{tour.price}<span className="text-sm font-normal text-stone-600"> per person</span></span>
      </span>
    </Link>
  );
}

export default function Home() {
  const heroImage = destinations[0].image;

  return (
    <PageShell wide noTopPadding>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: siteConfig.name,
          url: absoluteUrl("/"),
          logo: absoluteUrl("/images/package-cards/logo-transparent.webp"),
          description:
            "Hodophile Adventures is a licensed Karachi based tour operator planning private, guided, family, honeymoon and adventure tours across Pakistan.",
          telephone: siteConfig.phone,
          identifier: "Tourism License 5436",
          address: {
            "@type": "PostalAddress",
            streetAddress: "PECHS, Block 2, Tariq Road",
            addressLocality: "Karachi",
            addressCountry: "PK",
          },
          areaServed: "Pakistan",
          sameAs: [
            "https://www.facebook.com/Hodophileadventure",
            "https://www.instagram.com/hodophile.adventure",
            "https://www.youtube.com/@hodophileadventure",
            "https://www.tiktok.com/@hodophile_adventures",
            "https://www.linkedin.com/company/hodophile-adventures-pk/",
          ],
        }}
      />

      <section className="site-full-bleed home-page-hero theme-preserve-dark isolate overflow-hidden bg-[#101010] text-white">
        <div className="home-page-hero-scene">
          <Image src={heroImage} alt="" aria-hidden="true" fill sizes="100vw" className="absolute inset-0 object-cover" />
          <HeroVideo src="/videos/home-hero.mp4?v=2" poster={heroImage} className="absolute inset-0 h-full w-full object-cover" />
          <div className="site-hero-overlay site-hero-overlay-video" aria-hidden="true" />
        </div>
        <div className="home-page-hero-content relative z-10 flex w-full items-end px-6 pb-10 pt-24 sm:pb-12 sm:pt-28 lg:px-16 lg:pb-14 lg:pt-32">
          <div className="max-w-3xl text-white">
            <h1 className="site-hero-copy-shadow">Tours across Pakistan, planned around you.</h1>
            <p className="site-hero-copy-shadow mt-4 max-w-2xl text-base text-white/90">
              Private, family and group trips to Hunza, Skardu, Swat, Naran and Kashmir, from Karachi or Islamabad.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/trip-suggestions" className="site-button-primary">Find a Tour</Link>
              <Link href="/make-my-trip" className="site-button-secondary">Custom Trip</Link>
            </div>
          </div>
        </div>
      </section>

      <WinterPackagesSection />

      <section id="packages" className="site-section-gap scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2>Tours and prices</h2>
          <Link href="/tours" className="site-text-link">See all tours</Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-5">
          {northernTours.map((tour) => <TourCard key={tour.href} tour={tour} />)}
        </div>
        <h3 id="karachi" className="mt-8 scroll-mt-24">Leaving from Karachi</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-5">
          {karachiTours.map((tour) => <TourCard key={tour.href} tour={tour} />)}
        </div>
      </section>

      <section className="site-section-gap">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2>Where would you like to go?</h2>
          <Link href="/destinations" className="site-text-link">All destinations</Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {homeDestinations.map((destination) => (
            <Link key={destination.name} href={destination.href} className="group block">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-stone-100">
                <Image src={destination.image} alt={destination.name} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </span>
              <span className="mt-3 block text-xl font-bold text-stone-950 group-hover:underline">{destination.name}</span>
              <span className="block text-sm text-stone-600">Best {destination.season}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="travel-kit" aria-labelledby="travel-kit-heading" className="site-section-gap scroll-mt-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-14">
          <div>
            <h2 id="travel-kit-heading">Your free travel kit</h2>
            <p className="mt-4 max-w-xl text-base text-stone-700">
              We pack a small bag of useful things to keep you comfortable on the road. Watch how our team puts it together.
            </p>
            <Link href="/tours" className="site-button-primary mt-6">See all tours</Link>
          </div>
          <video
            controls
            playsInline
            preload="none"
            poster="/images/travel-kit-poster.webp"
            aria-label="Hodophile travel kit video"
            className="aspect-video w-full rounded-2xl bg-black object-cover"
          >
            <source src="/travel-kit-opt.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="site-section-gap" aria-labelledby="reviews-heading">
        <TestimonialsCarousel testimonials={testimonials} heading="What our travellers say" headingId="reviews-heading" />
      </section>

      <section id="services" className="site-section-gap scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-stone-100">
            <Image src="/images/gallery/gallery-026.webp" alt="A Hodophile group outside the Quaid-e-Azam Residency in Ziarat" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h2>Why travel with Hodophile</h2>
            <dl className="mt-5 space-y-4">
              {reasons.map(([title, text]) => (
                <div key={title}>
                  <dt className="text-base font-bold text-stone-950">{title}</dt>
                  <dd className="text-base text-stone-600">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-6">
          {services.map(({ icon: Icon, label, href }) => (
            <li key={href}>
              <Link href={href} className="flex h-full min-h-14 items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-950 transition hover:border-stone-400">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="umrah" className="site-full-bleed site-section-gap scroll-mt-24 bg-[#f7f3ea] px-6 py-10 lg:px-16 lg:py-14">
        <div className="mx-auto grid max-w-[96rem] gap-6 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="lg:order-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <Image src="/images/umrah/masjid-e-nabvi.webp" alt="The Prophet's Mosque in Madinah" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="eyebrow">MIQAT by Hodophile</p>
            <h2>Umrah for 10, 15 or 20 days</h2>
            <p className="mt-4 max-w-xl text-base text-stone-700">
              Ten packages with named hotels in Makkah and Madinah, from shuttle hotels to stays within walking distance. We help with flights, visa guidance, transport and ziyarat.
            </p>
            <Link href="/umrah-packages" className="site-button-primary mt-6">See Umrah packages</Link>
          </div>
        </div>
      </section>

      <section id="trip-plan" className="site-section-gap scroll-mt-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2>How it works</h2>
            <ol className="mt-5 space-y-5">
              {steps.map(([title, text], index) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fcc000] text-sm font-bold text-black">{index + 1}</span>
                  <span>
                    <span className="block text-base font-bold text-stone-950">{title}</span>
                    <span className="block text-base text-stone-600">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <a href={whatsappUrl("Hi Hodophile, I want a custom Pakistan tour plan and availability details.")} target="_blank" rel="noopener noreferrer" className="site-text-link mt-6 inline-block">
              Or message us on WhatsApp
            </a>
          </div>
          <HomeQuickLeadForm />
        </div>
      </section>

      <HomeFaqSection />

      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center"
      >
        <Image src="/images/icons/whatsapp-cta.png" alt="" width={56} height={56} className="h-14 w-14 object-contain" />
      </a>
    </PageShell>
  );
}

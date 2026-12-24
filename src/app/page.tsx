// Keep homepage fallback imagery unoptimized to avoid the image optimizer proxy.
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { PageShell } from "@/components/page-shell";
import { JourneyCard } from "@/components/journey-card";
import { HomeQuickLeadForm } from "@/components/home-quick-lead";
import { HomeFaqSection, HomeKarachiSection, HomeSeoSections } from "@/components/home-seo-content";
import { MiqatHighlightSection } from "@/components/miqat-highlight";
import { WhyChooseUs } from "@/components/why-choose-us";
import TestimonialsCarousel from "@/components/testimonials-carousel";
import { featuredTourCards } from "@/lib/data/featured-tour-cards";
import { absoluteUrl, destinations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Top Tour Operators in Karachi 2026 and 2027: Licensed Picks",
  description:
    "Compare the top tour operators in Karachi for 2026 and 2027. See licences, northern tour packages, pricing factors, safety standards and how to book.",
  keywords: [
    "top tour operators in Karachi",
    "best tour operator in Karachi",
    "licensed tour operator Karachi",
    "travel agency in Karachi",
    "Karachi to Hunza tour",
    "Karachi to Skardu tour package",
    "northern Pakistan tours from Karachi",
    "DTS licensed tour operator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Top Tour Operators in Karachi 2026 and 2027",
    description:
      "Compare licensed tour operators in Karachi, northern Pakistan packages, pricing factors and safety standards before you book.",
    url: absoluteUrl("/"),
  },
  verification: {
    google: "1UimvQ9V43uPDIDakWvMPScY-iy3jqyuPl3dX_pUjx8",
  },
};

export default function Home() {
  const destinationPackageLinks: Record<string, string> = {
    Hunza: "/tours/northern-tours/hunza-valley-tour-packages",
    Skardu: "/tours/northern-tours/skardu-valley-tour-packages",
    Naran: "/tours/northern-tours/naran-valley-tour-packages",
    Swat: "/tours/northern-tours/swat-valley-tour-packages",
  };

  const testimonials = [
    {
      quote:
        "This was our First trip with Hodophile. We have really enjoyed at Bhit Khori. Hodophile is really good travel agency for family and friends tours. I was travel with other traveling agencies but I was not satisfied with services. When I tried this travel agency I am really satisfied with Hodophile services. Thanks to Hodophile.",
      name: "Dileep Rathore",
      role: "Satisfied Client",
      image: "/images/package-cards/images__testimonials__male-1.webp",
    },
    {
      quote:
        "This was our second trip with Hodophile Adventures and it lived up to our very high expectations. Hunza and Kalash, both tours have been excellent. We had an amazing time at Chillam Joshi festival. From initial contact to booking, to superb coordination by the tour organizer.",
      name: "Aiman Zaib",
      role: "Satisfied Client",
      image: "/images/package-cards/images__testimonials__female-1.webp",
    },
    {
      quote:
        "Every thing was so managed. Breakfast and lunch was too delicious and on time. The most important thing there environment was so clean and all the families there were so decent. We enjoyed a lot without fear. If you want to go on a trip with your family, I definitely suggest Hodophile Adventures.",
      name: "Fariha",
      role: "Satisfied Client",
      image: "/images/package-cards/images__testimonials__female-2.webp",
    },
    {
      quote:
        "Amazing trip to Arabian Rocks called Bhit Khori in my life, never before experience like this. I enjoyed the underwater world amazingly. The organizer Hodophile Adventures and their staff like Mr. Akhter Jan behaved extremely well while giving instructions to new people. Really a great life time experience.",
      name: "Rahul Gill",
      role: "Satisfied Client",
      image: "/images/package-cards/images__testimonials__male-2.webp",
    },
    {
      quote:
        "Our Bhit Khori tour was beautifully arranged and properly timed. The overall coordination and guidance from the team made the journey relaxed and memorable.",
      name: "Bilal Raza",
      role: "Satisfied Client",
      image: "/images/package-cards/images__testimonials__male-4.webp",
    },
    {
      quote:
        "From planning to execution, this trip felt organized and smooth. The route was excellent and the team remained supportive throughout the whole journey.",
      name: "Saima Noor",
      role: "Satisfied Client",
      image: "/images/package-cards/images__testimonials__female-2.webp",
    },
    {
      quote:
        "We planned a trip to Gorakh Hill with Hodophile Adventures and it turned out to be an excellent experience. The journey started from Karachi and departed exactly on time. Transport was comfortable, the team was supportive, and the guide remained helpful throughout. Food, accommodation, photography support, bonfire, and camping were all very well organized. Overall, it was a well-planned and unforgettable trip. Highly recommended.",
      name: "Qamar Imam",
      role: "Verified Client Review",
      image: "/images/package-cards/images__testimonials__qamar.webp",
    },
    {
      quote:
        "Assalaam o Alaikum. I had a lovely trip to Ormara with Hodophile Adventures. It was my first solo trip, so I had many questions, and the team answered every query politely and patiently. From safety and punctuality to resort management, night camping, bonfire, and food quality, every detail was managed beautifully. This trip will stay in our memories for life, and we will definitely join again.",
      name: "Nusrat Waqar",
      role: "Verified Client Review",
      image: "/images/package-cards/images__testimonials__nusrat.webp",
    },
    {
      quote:
        "Rating: 5/5. Our Skardu trip with Hodophile Adventure was truly once-in-a-lifetime. From initial communication to on-ground execution, everything was professional and well managed. Guides were knowledgeable about local culture and geography, adventure activities were exciting and safe, accommodations were comfortable, and the itinerary balanced exploration with relaxation perfectly. I wholeheartedly recommend them for Skardu adventures.",
      name: "SamMamah Zubair",
      role: "Verified Client Review",
      image: "/images/package-cards/images__testimonials__samama.webp",
    },
    {
      quote:
        "I recently went on a 3-day trip to Quetta and Ziarat with Hodophile Adventures and it was an absolute success. The team ensured a seamless and enjoyable experience from start to finish. Accommodations were top-notch, the itinerary was thoughtful, and Mr. Akhter Jan made the journey even more special with his knowledge and passion. I highly recommend Hodophile Adventures and give them a 5-star rating for excellent service.",
      name: "Imran Ahmed",
      role: "Verified Client Review",
      image: "/images/package-cards/images__testimonials__imran.webp",
    },
  ];

  const heroImage = destinations[0]?.image ?? "/images/package-cards/images__destinations__hunza.avif";
  const packageCards = featuredTourCards.map((tour) => {
    const [firstPart, rest] = tour.title.split(/,\s+(.+)/);

    return {
      titleParts: rest ? [firstPart + ",", rest] : [tour.title],
      name: tour.title,
      image: tour.homeImage,
      href: `/tours/featured/${tour.slug}`,
    };
  });

  return (
    <PageShell wide noTopPadding>
      <section className="site-full-bleed home-page-hero theme-preserve-dark isolate overflow-hidden bg-[#101010] text-white">
        <div className="home-page-hero-scene">
          <Image
            src={heroImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            unoptimized
            className="absolute inset-0 object-cover"
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            controls={false}
            aria-hidden="true"
            className="site-hero-video absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/home-hero.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
          </video>
          <div className="site-hero-overlay site-hero-overlay-video" aria-hidden="true" />
        </div>
        <div className="home-page-hero-content relative z-10 flex w-full items-end px-6 pb-10 pt-24 sm:pb-12 sm:pt-28 lg:px-16 lg:pb-14 lg:pt-32">
          <div className="max-w-5xl text-white">
            <p className="eyebrow site-hero-copy-shadow">Hodophile Adventures · Pakistan</p>
            <h1 className="display-serif site-hero-copy-shadow mt-5 max-w-5xl text-4xl font-normal leading-[1.02] sm:text-5xl lg:text-6xl">
              Top Tour Operators in Karachi: Licensed, Trusted and Worth Comparing in 2026 and 2027
            </h1>
            <p className="site-hero-copy-shadow mt-6 max-w-3xl text-base leading-7 text-white/85 sm:text-lg">
              Hodophile plans private, guided, family, and adventure journeys to Hunza, Skardu, Swat, Naran Kaghan, and destinations across Pakistan. Tell us your pace, budget, and interests, and we&apos;ll help you plan the details.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#packages"
                className="site-button-primary gap-2 !text-[#0b0b0b]"
              >
                View tour packages <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/trip-suggestions"
                className="site-button-secondary site-hero-secondary gap-2 border-white/65 text-white"
              >
                Get trip suggestions <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/90">
              <li className="rounded-full border border-white/25 bg-black/55 px-3 py-2 shadow-lg backdrop-blur-sm">Local route knowledge</li>
              <li className="rounded-full border border-white/25 bg-black/55 px-3 py-2 shadow-lg backdrop-blur-sm">Safety-conscious planning</li>
              <li className="rounded-full border border-white/25 bg-black/55 px-3 py-2 shadow-lg backdrop-blur-sm">Clear pricing</li>
            </ul>
          </div>
        </div>
      </section>

      <div id="trip-plan" className="scroll-mt-24">
        <HomeQuickLeadForm />
      </div>

      <section className="site-section-gap relative w-full overflow-hidden border-y border-stone-300/70 py-10 sm:py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:max-h-[30rem]">
            <img
              src="/images/package-cards/images__editorial__editorial-8.webp"
              alt="A quiet mountain landscape in Pakistan"
              className="h-full w-full object-cover"
            />
            <p className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.28em] text-white/80">Pakistan · In between places</p>
          </div>
          <div className="max-w-2xl">
            <p className="eyebrow text-stone-600">A reason to go</p>
            <h2 className="display-serif mt-5 text-5xl font-normal leading-[0.98] text-stone-950 sm:text-6xl lg:text-7xl">
              The best journeys stay with you.
            </h2>
            <p className="mt-8 text-lg leading-[1.85] text-stone-700 sm:text-xl">
              Pakistan is not a checklist of places. It is the tea poured by a roadside, the sudden silence above the tree line, the long conversation with someone you met five minutes ago.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600">
              We plan the route around those moments. The right pace, the right people, the right amount of room for the unexpected. Because a memorable trip is felt long after the photographs are put away.
            </p>
            <Link href="/about-us" className="mt-9 inline-flex border-b border-stone-900/40 pb-3 text-sm font-semibold uppercase tracking-[0.25em] text-stone-950 transition hover:border-[#b58900] hover:text-[#b58900]">
              Our way of travelling ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="site-section-gap w-full">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
              <p className="eyebrow text-stone-600">The collection</p>
              <h2 className="display-serif mt-3 text-5xl font-normal leading-tight sm:text-6xl">
                <span className="text-black">The country,</span>{' '}
                <span className="text-[#b58900]">beautifully unfiltered.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
                Scenic valleys, alpine lakes, and heritage routes curated for smooth, memorable journeys.
              </p>
            </div>
          <Link href="/destinations" className="text-sm font-bold uppercase tracking-[0.16em] text-stone-900 transition hover:text-[#b58900]">
            View all destinations ↗
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {destinations.slice(0, 4).map((destination) => (
            <JourneyCard
              key={destination.name}
              href={destinationPackageLinks[destination.name] ?? "/destinations"}
              image={
                destination.slug === "hunza"
                  ? "/images/destinations/hunza-home-lake.png"
                  : destination.slug === "skardu"
                    ? "/images/package-cards/skardu-home-card.webp"
                    : destination.image
              }
              media={
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={
                    destination.slug === "hunza"
                      ? "/images/destinations/hunza-home-lake.png"
                      : destination.slug === "skardu"
                        ? "/images/package-cards/skardu-home-card.webp"
                        : destination.image
                  }
                  alt={destination.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              }
              imageAlt={destination.name}
              imageHeight="aspect-[16/10]"
              badge={destination.season}
              counter={destination.duration}
              title={destination.name}
              glassBody
              bodyClassName="p-5"
            >
              <p className="line-clamp-2 flex-1 text-sm leading-6 text-stone-600">{destination.description}</p>
              <span className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#FCC000] px-5 text-sm font-semibold text-black transition group-hover:bg-[#ffda4d]">
                Explore destination
              </span>
            </JourneyCard>
          ))}
          </div>
        </div>
      </section>

      <section id="packages" className="signature-departures-section site-section-gap w-full scroll-mt-24 bg-[radial-gradient(circle_at_90%_0%,rgba(252,192,0,0.18),transparent_38%),linear-gradient(135deg,#11110f,#29271f)] px-6 py-8 sm:py-10 text-white lg:px-10 lg:py-14">
        <div>
          <div>
            <p className="signature-departures-eyebrow eyebrow">Our tour packages</p>
            <h2 className="signature-departures-heading display-serif mt-3 text-4xl font-normal leading-tight sm:text-5xl">
              Pakistan Tours and Travel Packages
            </h2>
            <p className="signature-departures-copy mt-3 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
              Explore guided journeys across Pakistan. Choose a ready route or ask us to tailor an itinerary to your plans.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {packageCards.map((tour) => (
              <JourneyCard
                key={tour.name}
                media={
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  />
                }
                imageAlt={tour.name}
                imageSizes="(max-width: 1280px) 50vw, 25vw"
                imageHeight="aspect-[16/10]"
                title={tour.titleParts.length > 1 ? tour.titleParts.join(" ") : tour.name}
                bodyClassName="p-5"
              >
                <Link
                  href={tour.href}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#FCC000] px-5 text-sm font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-[#ffda4d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCC000]"
                >
                  View Details
                </Link>
              </JourneyCard>
            ))}
          </div>
          <div className="mt-7 text-center">
            <Link href="/tours" className="inline-flex min-h-11 items-center border-b border-[#fcc000]/60 px-1 text-sm font-semibold text-white transition hover:border-[#fcc000] hover:text-[#fcc000]">
              See all tours <span className="ml-2" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <HomeSeoSections />

      <WhyChooseUs />

      <MiqatHighlightSection />

      <HomeKarachiSection />

      <section className="site-section-gap w-full overflow-hidden bg-white px-6 py-8 lg:px-10 lg:py-12">
        <div>
          <p className="eyebrow text-stone-600">From the road</p>
          <h2 className="display-serif mt-3 text-5xl font-normal">
            Good trips become great stories.
          </h2>
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      <section className="site-full-bleed site-section-gap overflow-hidden bg-[#fcc000] px-6 py-10 sm:py-12 lg:px-16">
        <div>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-xl bg-black shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
            <div className="flex max-h-[min(70vh,42rem)] items-center justify-center bg-black">
              <video
                src="/travel-kit.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                controls={false}
                className="max-h-[min(70vh,42rem)] max-w-full w-auto object-contain"
              />
            </div>
            <div className="theme-preserve-dark p-8 text-center text-white lg:p-12">
              <h2 className="display-serif text-5xl font-normal text-white">Begin your next chapter</h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70">
                Tell us where you want to go, when you plan to travel, and who is coming. We&apos;ll help shape a thoughtful itinerary around your plans.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/make-my-trip" className="inline-flex rounded-full bg-[#fcc000] px-6 py-3 text-sm font-semibold !text-black transition hover:bg-[#ffd454]">
                  Make My Trip
                </Link>
                <Link href="/contact-us" className="inline-flex rounded-full border border-[#ffc000] bg-[#0b0b0b] px-6 py-3 text-sm font-semibold !text-[#ffc000] shadow-[0_8px_18px_rgba(0,0,0,0.2)] transition hover:bg-black">
                  Contact Concierge
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeFaqSection />

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
        <a
          href="https://www.messenger.com/t/hodophileadventure"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on Messenger"
          className="flex h-14 w-14 items-center justify-center transition hover:-translate-y-0.5"
        >
          <img src="/images/icons/messenger-cta.png" alt="" width={56} height={56} className="h-14 w-14 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.28)]" />
        </a>
        <a
          href="https://wa.me/923377777460"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center transition hover:-translate-y-0.5"
        >
          <img src="/images/icons/whatsapp-cta.png" alt="" width={56} height={56} className="h-14 w-14 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.28)]" />
        </a>
      </div>
    </PageShell>
  );
}

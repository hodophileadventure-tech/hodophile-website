import type { Metadata } from "next";
import { Briefcase, ClipboardList, Compass, Eye, Gift, Leaf, Luggage, MessageCircle, Mountain, Tag, Target, Wallet } from "lucide-react";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";
import Image from "next/image";
import { AboutTeamTabDropdown } from "@/components/about-team-tab-dropdown";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/page-shell";
import { absoluteUrl } from "@/lib/site";
import { buildPageSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: brandedTitle("Best Travel Agency in Pakistan"),
  description:
    "Meet Hodophile Adventures, a licensed Karachi travel company founded in 2021, planning private, family and group tours across Pakistan and abroad.",
  keywords: [
    "best travel agency in Pakistan",
    "best tour operator in Pakistan",
    "trusted travel agency Pakistan",
    "licensed tour operator Pakistan",
    "tour company in Pakistan",
    "travel agency in Karachi",
    "Pakistan tour packages",
    "northern Pakistan tours",
    "how to choose a travel agency",
    "travel agency fraud Pakistan",
    "affordable tour company Pakistan",
    "licensed tour operator Pakistan",
    "TAAP PATO tour operator",
  ],
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "Best Travel Agency in Pakistan",
    description:
      "Meet Hodophile Adventures, a licensed Karachi travel company founded in 2021, planning private, family and group tours across Pakistan and abroad.",
    url: absoluteUrl("/about-us"),
    images: [defaultSocialImage],
  },
};

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={buildPageSchema({
        title: "Best Travel Agency in Pakistan",
        description:
          "Meet Hodophile Adventures, a licensed Karachi travel company founded in 2021, planning private, family and group tours across Pakistan and abroad.",
        url: "/about-us",
        breadcrumbs: [
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about-us" },
        ],
      })} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What makes the best travel agency in Pakistan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The best travel agency in Pakistan holds a valid tourism licence, shares a clear written quote, has real route experience, uses verified hotels and transport, and offers support during the trip. Genuine reviews and fair refund terms are also strong signs of a trustworthy company.",
            },
          },
          {
            "@type": "Question",
            "name": "How can I check if a travel agency in Pakistan is licensed?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ask the company for its licence number, then verify it with the relevant provincial Directorate of Tourist Services. Some departments publish lists of licensed operators. Also check that the company name, address and licence details match across its website and documents.",
            },
          },
          {
            "@type": "Question",
            "name": "How much advance payment is normal for a tour in Pakistan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text":               "For Hodophile private trips, 100% advance confirms the booking. For group trips, 50% advance confirms the booking. Always review the written quotation, pay to the company account, and keep every receipt.",
            },
          },
          {
            "@type": "Question",
            "name": "What should a tour package quote include?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A good quote lists the number of days, hotels or categories, meals, transport type, driver or guide, entry fees and exclusions. It should also state the payment terms and the cancellation and refund policy.",
            },
          },
          {
            "@type": "Question",
            "name": "Is a tour package safer than travelling on my own in northern Pakistan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A package from a licensed, experienced operator can be safer because it includes local drivers, planned stops, verified stays and support if weather or roads change. Independent travel gives more freedom but needs more research, flexibility and local knowledge.",
            },
          },
          {
            "@type": "Question",
            "name": "What are the red flags of an unreliable tour operator?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Warning signs include no verifiable licence, payment requests to personal accounts only, pressure to pay quickly, extremely low prices, no written itinerary, no office address and reviews that look copied or vague.",
            },
          },
          {
            "@type": "Question",
            "name": "Can I book a tour from Karachi with Hodophile?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Hodophile can help plan private and group journeys from Karachi to northern destinations such as Hunza, Skardu, Swat and Naran, as well as trips within Sindh and Balochistan. Contact the team with your dates and group size to discuss transport and the quote.",
            },
          },
          {
            "@type": "Question",
            "name": "Why choose Hodophile as a travel agency in Pakistan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Hodophile offers tailored private, family, honeymoon, group and adventure tours with a clear planning process, written itinerary details and listed travel support. The company displays its licence and association details on its website, and travellers are encouraged to verify them before booking.",
            },
          },
        ],
      }} />
      <PageShell wide>
      <section className="theme-preserve-dark relative mt-0 mx-auto max-w-full overflow-hidden rounded-2xl border border-stone-200 shadow-[0_24px_70px_rgba(11,11,11,0.12)]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/images/package-cards/images__editorial__about-us-hero.webp?v=2)",
          }}
        />

        <div className="site-hero-overlay" aria-hidden="true" />
        <div className="theme-preserve-dark relative z-10 mx-auto max-w-[96rem] px-6 py-16 lg:px-8 lg:py-20 xl:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 inline-block rounded-full border border-[#fcc000]/80 bg-[#fcc000]/20 px-4 py-2 backdrop-blur-sm">
              <span className="text-sm font-semibold text-[#fcc000]">Our Story</span>
            </div>

            <h1 className="mb-5 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Journey With Pakistan&apos;s Most Trusted Travel Partner
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-gray-100 sm:text-lg">
              Travel has the power to broaden perspectives, create lasting memories, and bring people closer to the world around them.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[96rem] rounded-2xl border border-stone-200 bg-white/70 px-6 py-10 shadow-[0_16px_36px_rgba(55,55,48,0.05)] lg:px-8 lg:py-12 xl:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Licensed operator", "Tourism registration and affiliation details"],
            ["Pakistan travel", "Northern, southern and heritage routes"],
            ["Private journeys", "Flexible routes and travel planning"],
            ["Trip support", "Planning help before and during travel"],
          ].map(([title, detail]) => (
            <div key={title} className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
              <p className="text-lg font-bold text-stone-950">{title}</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <AboutTeamTabDropdown />

      <section className="mx-auto mt-8 max-w-[96rem] rounded-2xl border border-stone-200 px-6 pb-10 lg:px-8 xl:px-10">
        <div className="mb-12">
          <div className="mb-4 inline-block rounded-full border border-[#fcc000] bg-[#fcc000]/10 px-4 py-2">
            <span className="text-sm font-semibold text-[#fcc000]">Learn More</span>
          </div>

          <h2 className="mb-4 font-serif text-4xl font-semibold tracking-tight text-stone-900 lg:text-5xl">
            About Hodophile Adventures
          </h2>
          <p className="max-w-2xl text-lg text-stone-600">
            Discover our story, values, team, and the services that make every journey safe, seamless, and memorable.
          </p>
        </div>

        <div className="space-y-8">
          <section className="rounded-2xl border border-stone-200 bg-white p-8 shadow-[0_16px_36px_rgba(55,55,48,0.06)]">
            <h3 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-stone-900 lg:text-4xl">
              CEO&apos;s Message
            </h3>
            <div className="space-y-4 text-stone-700">
              <p>
                Welcome to <span className="font-semibold text-stone-900">Hodophile Adventures</span>.
              </p>
              <p>
                Travel has the power to broaden perspectives, create lasting memories, and bring people closer to the world around them. At Hodophile Adventures, we are committed to making every journey safe, seamless, and truly memorable through exceptional service, meticulous planning, and an unwavering focus on customer satisfaction.
              </p>
              <p>
                As a government-licensed travel company, we proudly offer domestic and international tours, corporate travel solutions, customized holiday packages, and Umrah services, ensuring every journey is thoughtfully planned and executed with excellence.
              </p>
              <p>
                Our vision is to become a globally recognized travel brand, known for professionalism, innovation, and service excellence. We continuously strive to enhance every aspect of our offerings by embracing new destinations, strengthening strategic partnerships, and delivering experiences that exceed our customers&apos; expectations.
              </p>
              <p>
                At Hodophile Adventures, we believe that every journey is unique. Whether you are seeking adventure, relaxation, cultural exploration, business travel, or a spiritual pilgrimage, our dedicated team is committed to creating experiences that leave a lasting impression.
              </p>
              <p>
                Thank you for placing your trust in us. We look forward to being a part of your next unforgettable journey.
              </p>
              <div className="border-t border-stone-200 pt-4">
                <p className="font-semibold text-stone-900">Sana Masood</p>
                <p className="text-stone-700">Chief Executive Officer</p>
                <p className="text-stone-700">Hodophile Adventures</p>
              </div>
            </div>
          </section>

          <section className="grid gap-8 rounded-2xl border border-stone-200 bg-white p-1 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl bg-white p-8">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fcc000]/20 text-2xl"><Compass aria-hidden="true" className="h-5 w-5" /></div>
                <h3 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 lg:text-4xl">
                  About Us
                </h3>
              </div>
              <div className="space-y-4 text-stone-700">
                <p>
                  Founded in 2021 in Karachi, Hodophile Adventures is a government-licensed travel company dedicated to creating exceptional travel experiences across Pakistan. Built on a passion for exploration and customer satisfaction, we specialize in delivering safe, well-organized, and memorable journeys.
                </p>
                <p>
                  From transportation and accommodation to itinerary planning and on-ground support, we manage every aspect of your trip so you can travel with complete peace of mind. Whether you are traveling solo, with family, on your honeymoon, as part of a corporate group, or with friends, our experienced team provides personalized solutions tailored to your needs.
                </p>
                <p>
                  Driven by professionalism, transparency, and responsive planning support, Hodophile Adventures works to keep each journey clear and reliable.
                </p>
                <p className="italic text-stone-600">Take memories, leave footprints.</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-[#e6d58f] bg-[#fff8e3] p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Eye aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Vision</h4>
                </div>
                <p className="text-stone-700">
                  To become a globally recognized travel brand, trusted for delivering exceptional, affordable, and sustainable travel experiences that inspire unforgettable journeys.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e6d58f] bg-[#fff8e3] p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Target aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Mission</h4>
                </div>
                <p className="text-stone-700">
                  To create unforgettable travel experiences by delivering exceptional service, personalized journeys, and seamless travel solutions while building lasting relationships with every traveler.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-[0_16px_36px_rgba(55,55,48,0.06)]">
            <div className="mb-6 grid items-start gap-6 lg:mb-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="mb-3 text-xs font-semibold text-[#b76d00]">Local Expertise</p>
                <h3 className="font-serif text-3xl font-semibold tracking-tight text-stone-900 lg:text-4xl">
                  Global Standards
                </h3>
                <ul className="mt-6 space-y-4 text-stone-700">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#fcc000] text-xs font-bold text-stone-900">✓</span>
                    <span>Ground-level destination knowledge across Pakistan, from mountain routes to cultural hotspots.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#fcc000] text-xs font-bold text-stone-900">✓</span>
                    <span>Professional planning and responsive support built around traveler comfort and safety.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#fcc000] text-xs font-bold text-stone-900">✓</span>
                    <span>Transparent itineraries, trusted logistics, and premium service standards from start to finish.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#fcc000] text-xs font-bold text-stone-900">✓</span>
                    <span>Personalized experiences tailored to your pace, preferences, and travel goals.</span>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#fcc000]/30 bg-[#fff8e3] p-2 sm:p-3 shadow-[0_22px_50px_-28px_rgba(252,192,0,0.28)]">
                <Image
                  src="/images/package-cards/images__editorial__local-expertise-global-standards-photo.webp"
                  alt="Local expertise with global standards"
                  width={1200}
                  height={800}
                  className="h-auto max-h-[24rem] w-full rounded-2xl object-contain lg:max-h-[28rem]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Luggage aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Personalized Travel Experiences</h4>
                </div>
                <p className="text-stone-700">
                  Every traveler is unique, and so is every journey. We design customized, hassle-free travel experiences tailored to your preferences, ensuring exceptional value, comfort, and unforgettable memories.
                </p>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Mountain aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Explore Pakistan Like Never Before</h4>
                </div>
                <p className="text-stone-700">
                  From the majestic mountains of Hunza, Skardu, and Naran to the pristine beaches of Balochistan, we offer carefully curated tours, camping adventures, cultural experiences, and hidden gems that showcase the true beauty of Pakistan.
                </p>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Wallet aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Transparent Pricing</h4>
                </div>
                <p className="text-stone-700">
                  Enjoy competitive and transparent pricing with no hidden charges. Every inclusion and cost is clearly communicated before you book, ensuring complete peace of mind.
                </p>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Leaf aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Sustainable Tourism</h4>
                </div>
                <p className="text-stone-700">
                  We are committed to responsible travel by supporting local communities, preserving cultural heritage, protecting the environment, and promoting sustainable tourism practices for future generations.
                </p>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><ClipboardList aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Attention to Detail</h4>
                </div>
                <p className="text-stone-700">
                  From meticulously planned itineraries and comfortable accommodations to weather monitoring and timely logistics, every aspect of your journey is managed with precision and care.
                </p>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-2 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><MessageCircle aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Professional Tour Guides</h4>
                </div>
                <p className="text-stone-700">
                  Our experienced bilingual tour guides combine local expertise, historical knowledge, and professional hospitality to make every trip informative, safe, and enjoyable.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-8 shadow-[0_16px_36px_rgba(55,55,48,0.06)]">
            <h3 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-stone-900 lg:text-4xl">
              What Makes Us Unique
            </h3>
            <div className="space-y-8 text-stone-700">
              <p>
                We believe travel should become more rewarding every time you explore with us. It should create lifelong memories and meaningful experiences. We go beyond ordinary travel by focusing on exceptional customer service, innovation, value, and long-term relationships with our travelers.
              </p>

              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Gift aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Pakistan&apos;s First Travel Rewards Program</h4>
                </div>
                <p className="mb-3">
                  We offer a Travel Rewards Program for returning travelers choosing Hodophile Adventures.
                </p>
                <p>
                  After completing your first tour, you become eligible for exclusive benefits, exciting gifts, and special discounts on future adventures. The more you travel with us, the more rewards you unlock—making every journey more memorable and rewarding.
                </p>
              </div>

              <div id="loyalty-rewards" className="scroll-mt-28 rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Tag aria-hidden="true" className="h-5 w-5" /></div>
                  <h5 className="font-semibold text-stone-900">Exclusive Loyalty Rewards</h5>
                </div>
                <p className="mb-4 text-stone-700">
                  At Hodophile Adventures, we value our returning travelers. Our Travel Rewards Program recognizes your continued trust by offering exclusive discounts and benefits on every adventure.
                </p>
                <div className="space-y-2 text-sm text-stone-700">
                  <div className="flex items-center justify-between border-b border-stone-200 py-2">
                    <span className="font-medium text-stone-900">First Tour</span>
                    <span>Standard Price</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-stone-200 py-2">
                    <span className="font-medium text-stone-900">Second Tour</span>
                    <span>10% Discount</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-stone-200 py-2">
                    <span className="font-medium text-stone-900">Third Tour</span>
                    <span>15% Discount</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="font-medium text-stone-900">Fourth Tour</span>
                    <span className="font-semibold text-[#fcc000]">Complimentary Tour*</span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-stone-600">*Terms & Conditions Apply.</p>
                <label className="loyalty-card-scene mt-6">
                  <input
                    type="checkbox"
                    className="loyalty-card-toggle sr-only"
                    aria-label="Flip loyalty card to see the back"
                  />
                  <span className="loyalty-card-inner">
                    <span aria-hidden="true" className="loyalty-card-face">
                      <Image
                        src="/images/loyalty-card-front.jpg"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 672px"
                      />
                    </span>
                    <span aria-hidden="true" className="loyalty-card-face loyalty-card-back">
                      <Image
                        src="/images/loyalty-card-back.jpg"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 672px"
                      />
                    </span>
                  </span>
                </label>
                <p className="mt-3 text-center text-xs text-stone-600">Hover or tap the card to see the back.</p>
              </div>

              <div className="rounded-3xl border border-stone-200 bg-[#fff8e3] p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcc000]/20 text-xl"><Briefcase aria-hidden="true" className="h-5 w-5" /></div>
                  <h4 className="font-semibold text-stone-900">Complimentary Travel Kit</h4>
                </div>
                <p>
                  At Hodophile Adventures, we believe it&apos;s the little details that make every journey special. Our complimentary Travel Kit includes thoughtfully selected essentials to enhance your comfort and convenience throughout your trip.
                </p>
                <p className="mt-3">
                  We are proud to be one of the few travel companies in Pakistan offering this value-added service, ensuring our travelers enjoy a hassle-free and memorable experience from the very beginning of their journey.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border-2 border-[#fcc000] bg-[#fff8e3] p-8 shadow-[0_30px_60px_-28px_rgba(252,192,0,0.55)]">
            <h3 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-stone-900 lg:text-4xl">
              Our Promise
            </h3>
            <p className="max-w-3xl text-stone-700">
              At Hodophile Adventures, your safety, comfort, and satisfaction are at the heart of everything we do. We are committed to delivering transparent pricing, reliable service, professional tour management, and unforgettable travel experiences.
            </p>
            <p className="mt-4 max-w-3xl text-stone-700">
              Whether you&apos;re planning a family vacation, a corporate retreat, a honeymoon, or an adventurous getaway, our goal is to exceed your expectations and create memories that last a lifetime.
            </p>
            <p className="mt-6 text-xl font-semibold text-stone-900">Travel with confidence. Travel with Hodophile Adventures.</p>
          </section>
        </div>
      </section>
      </PageShell>
    </>
  );
}

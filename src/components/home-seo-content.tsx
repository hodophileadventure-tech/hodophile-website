import Link from "next/link";

import { JsonLd } from "@/components/JsonLd";

const travelServices = [
  {
    icon: "🧭",
    title: "Travel Planning Services in Pakistan",
    description: "Personalized itineraries shaped around your interests, travel dates, and budget.",
  },
  {
    icon: "🚙",
    title: "Private Tours in Pakistan",
    description: "Private transport and flexible stops for a more personal journey.",
  },
  {
    icon: "✨",
    title: "Customized Tours in Pakistan",
    description: "Tailor-made routes with room to adjust the pace and places you visit.",
  },
  {
    icon: "🇵🇰",
    title: "Domestic Tours in Pakistan",
    description: "Weekend escapes and longer journeys across Pakistan's regions.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family Services",
    description: "Comfortable schedules and route planning for families traveling together.",
  },
  {
    icon: "🗺️",
    title: "Guided Tours in Pakistan",
    description: "Local insight and practical support throughout your itinerary.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family Travel Services",
    description: "Comfortable schedules and route planning for families traveling together.",
  },
  {
    icon: "👥",
    title: "Group Tours in Pakistan",
    description: "Travel coordination for friends, clubs, and organized groups.",
  },
  {
    icon: "🚐",
    title: "Transportation Service Assistance",
    description: "Help arranging comfortable transport options and transfers for your trip.",
  },
  {
    icon: "🌍",
    title: "International Travel Services",
    description: "Travel-planning assistance for select international trips.",
  },
  {
    icon: "🌙",
    title: "Umrah Travel Services",
    description: "Pilgrimage planning and support through MIQAT by Hodophile.",
  },
  {
    icon: "🛎️",
    title: "Hotel Booking Assistance",
    description: "Help coordinating stays and transport to fit your route.",
  },
];

const faqs = [
  {
    question: "Which is the best tour operator in Karachi?",
    answer:
      "There is no single official ranking. The best operator is licensed, transparent about pricing, experienced on your route and reachable during the trip. Hodophile Adventures is a licensed Karachi based option for northern and regional tours that many travellers compare first.",
  },
  {
    question: "How can I check if a tour operator in Karachi is licensed?",
    answer:
      "Ask for the licence number and verify it with the relevant provincial Directorate of Tourist Services. Also check that the company name, address and contact details match on its website, documents and social pages.",
  },
  {
    question: "Does Hodophile offer tours from Karachi to Hunza, Skardu and Swat?",
    answer:
      "Yes. Hodophile plans private and group journeys from Karachi to Hunza, Skardu, Swat, Naran Kaghan, Kashmir and other destinations. Contact the team with your dates and group size to discuss flights, transport and the quote.",
  },
  {
    question: "What types of tours does Hodophile offer?",
    answer:
      "Hodophile offers private tours, guided tours, customised itineraries, family trips, group tours, honeymoon packages, adventure tours, international travel assistance and Umrah planning through MIQAT by Hodophile.",
  },
  {
    question: "How much does a northern Pakistan tour from Karachi cost?",
    answer:
      "The cost depends on the destination, number of days, season, hotels, vehicle, flights and group size. Ask for a written quote that lists inclusions and exclusions so you can compare operators fairly.",
  },
  {
    question: "How early should I book a northern tour from Karachi?",
    answer:
      "Book several weeks ahead for summer and Eid holidays, because hotels and transport fill quickly. Spring and autumn trips can be booked earlier for better room choice and pricing.",
  },
  {
    question: "Are weekend trips from Karachi available with Hodophile?",
    answer:
      "Yes. Hodophile runs trips to destinations such as Gorakh Hill, Ormara and Bhit Khori, with transport, food, camping and guide support depending on the plan. Check the current schedule with the team.",
  },
  {
    question: "How do I contact Hodophile Adventures?",
    answer:
      "You can contact Hodophile on WhatsApp or phone at +92 337 7777460 or +92 337 8233777, use the free trip plan form on the website or visit the office at PECHS, Block 2, Tariq Road, Karachi.",
  },
];

export function HomeSeoSections() {
  return (
    <>
      <section className="site-section-gap w-full bg-[#f7f3ea] px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-stone-600">Why travelers choose us</p>
            <h2 className="display-serif mt-4 text-4xl leading-tight text-stone-950 sm:text-5xl">
              Best Tour Operator in Pakistan You Can Trust
            </h2>
            <p className="mt-5 text-base leading-8 text-stone-700">
              Choosing a tour operator is about more than the starting price. Route planning, clear communication, suitable stays, and transport that fits the journey all matter. We learn about your travel dates, group, and interests before suggesting an itinerary.
            </p>
            <p className="mt-4 text-base leading-8 text-stone-700">
              Explore our <Link href="/about-us" className="font-semibold text-[#806000] underline underline-offset-4">approach to travel planning</Link>, or share your plans and ask for a quote.
            </p>
            <Link href="/make-my-trip" className="site-button-primary mt-7 inline-flex !text-black">
              Get a free trip plan
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ["🧭", "Local route knowledge"],
              ["🛡️", "Safety-conscious planning"],
              ["✦", "Clear itinerary details"],
              ["💛", "Pricing shared before booking"],
            ].map(([icon, item]) => (
              <li key={item} className="group relative overflow-hidden rounded-[1.4rem] border border-[#d6c89f]/70 bg-white p-5 shadow-[0_12px_36px_rgba(54,44,18,0.06)] transition duration-500 hover:-translate-y-1 hover:border-[#c39a21] hover:shadow-[0_20px_44px_rgba(54,44,18,0.12)]">
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl transition duration-500 group-hover:rotate-[-6deg] group-hover:bg-[#fcc000]/25" aria-hidden="true">{icon}</span>
                <span className="block text-sm font-semibold text-stone-800">{item}</span>
                <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#fcc000]/10 blur-2xl transition duration-500 group-hover:bg-[#fcc000]/25" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className="site-section-gap w-full scroll-mt-24 px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-stone-600">What we do</p>
          <h2 className="display-serif mt-4 max-w-3xl text-4xl leading-tight text-stone-950 sm:text-5xl">
            Pakistan Tours and Travel Services We Offer
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-stone-600">
            From choosing a route to coordinating the details, our travel services help make planning a Pakistan journey more straightforward.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {travelServices.map((service) => (
              <article key={service.title} className="group relative isolate overflow-hidden rounded-[1.4rem] border border-stone-200/80 bg-white p-6 shadow-[0_12px_36px_rgba(54,44,18,0.05)] transition duration-500 hover:-translate-y-1.5 hover:border-[#c39a21]/70 hover:shadow-[0_22px_48px_rgba(54,44,18,0.12)]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e7d8ad] bg-gradient-to-br from-[#fff9e8] to-[#f8edcb] text-2xl shadow-sm transition duration-500 group-hover:scale-105 group-hover:rotate-[-4deg]" aria-hidden="true">{service.icon}</span>
                <h3 className="mt-5 font-[var(--font-display)] text-xl leading-tight text-stone-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{service.description}</p>
                <span className="pointer-events-none absolute -bottom-12 -right-8 -z-10 h-32 w-32 rounded-full bg-[#fcc000]/10 blur-2xl transition duration-500 group-hover:bg-[#fcc000]/20" aria-hidden="true" />
              </article>
            ))}
          </div>
          <div className="relative mt-7 flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-[1.5rem] border border-[#fcc000]/20 bg-[radial-gradient(circle_at_95%_0%,rgba(252,192,0,0.2),transparent_35%),linear-gradient(135deg,#171717,#262218)] p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.16)] sm:p-8">
            <div className="relative z-10 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl" aria-hidden="true">💬</span>
              <p className="max-w-2xl text-sm leading-7 text-white/75">Not sure which option fits? Tell us what you have in mind and we can discuss the next steps.</p>
            </div>
            <Link href="/contact-us" className="site-button-primary relative z-10 !text-black">Talk to a travel expert <span className="ml-2" aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="site-section-gap w-full border-y border-stone-200 bg-[#fbfaf7] px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          <article className="group rounded-[1.5rem] border border-stone-200/80 bg-white p-6 shadow-[0_14px_38px_rgba(54,44,18,0.06)] transition duration-500 hover:-translate-y-1.5 hover:border-[#c39a21]/70 hover:shadow-[0_22px_48px_rgba(54,44,18,0.12)] sm:p-7">
            <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl transition duration-500 group-hover:rotate-[-5deg]" aria-hidden="true">🧳</span>
            <p className="eyebrow text-stone-500">Flexible travel</p>
            <h2 className="display-serif mt-4 text-2xl leading-tight text-stone-950">Tour Operator in Pakistan for Every Type of Traveler</h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              Choose a private departure, a group journey, or a more tailored itinerary. We plan around the travel style, pace, and practical needs you share with us.
            </p>
          </article>
          <article className="group rounded-[1.5rem] border border-stone-200/80 bg-white p-6 shadow-[0_14px_38px_rgba(54,44,18,0.06)] transition duration-500 hover:-translate-y-1.5 hover:border-[#c39a21]/70 hover:shadow-[0_22px_48px_rgba(54,44,18,0.12)] sm:p-7">
            <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl transition duration-500 group-hover:rotate-[-5deg]" aria-hidden="true">✍️</span>
            <p className="eyebrow text-stone-500">Made for your route</p>
            <h2 className="display-serif mt-4 text-2xl leading-tight text-stone-950">Best Travel Company in Pakistan for Customized Tours</h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              A customized trip can include your preferred destinations, dates, accommodation, and stops. We help shape the route and explain what can fit within your time and budget.
            </p>
          </article>
          <article className="group rounded-[1.5rem] border border-stone-200/80 bg-white p-6 shadow-[0_14px_38px_rgba(54,44,18,0.06)] transition duration-500 hover:-translate-y-1.5 hover:border-[#c39a21]/70 hover:shadow-[0_22px_48px_rgba(54,44,18,0.12)] sm:p-7">
            <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl transition duration-500 group-hover:rotate-[-5deg]" aria-hidden="true">🚘</span>
            <p className="eyebrow text-stone-500">Your own pace</p>
            <h2 className="display-serif mt-4 text-2xl leading-tight text-stone-950">Private Tour Operator in Pakistan</h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              A private itinerary gives your group more flexibility to plan breaks and sightseeing. Mountain routes and activities are always subject to local conditions and availability.
            </p>
          </article>
        </div>
      </section>

      <section className="site-section-gap w-full px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-stone-600">Destinations and experiences</p>
          <h2 className="display-serif mt-4 max-w-3xl text-4xl leading-tight text-stone-950 sm:text-5xl">
            Pakistan Tourism Company with Strong Local Expertise
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-stone-600">
            Plan a journey through Pakistan&apos;s mountain regions, historic cities, and scenic valleys, with route details matched to the time you have.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["🏔️", "Mountain Travel Experiences", "Karakoram scenery, Fairy Meadows, and the Deosai Plains."],
              ["🏛️", "Heritage Tours in Pakistan", "Historic places including Lahore Fort, Badshahi Mosque, Taxila, and Mohenjo-daro."],
              ["🎨", "Cultural Tours in Pakistan", "Regional food, music, craft traditions, and local history."],
              ["🌄", "Scenic Tours in Pakistan", "Swat Valley, Neelum Valley, and Naran Kaghan."],
              ["🥾", "Adventure Tourism in Pakistan", "Trekking, lake camps, and high-altitude drives, planned around conditions."],
              ["✨", "Journeys shaped around you", "Choose the places and experiences that match your interests and travel pace."],
            ].map(([icon, title, description]) => (
              <article key={title} className="group relative overflow-hidden rounded-[1.4rem] border border-stone-200/80 bg-white p-6 shadow-[0_12px_36px_rgba(54,44,18,0.05)] transition duration-500 hover:-translate-y-1 hover:border-[#c39a21]/70 hover:shadow-[0_20px_44px_rgba(54,44,18,0.11)]">
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl transition duration-500 group-hover:scale-105 group-hover:rotate-[-4deg]" aria-hidden="true">{icon}</span>
                <h3 className="font-[var(--font-display)] text-xl text-stone-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-stone-600">
            Explore <Link href="/destinations" className="font-semibold text-[#806000] underline underline-offset-4">popular Pakistan destinations</Link> and compare routes before deciding where to go.
          </p>
        </div>
      </section>

      <section className="site-section-gap w-full bg-[#f7f3ea] px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#d7c58d]/60 bg-white p-7 shadow-[0_20px_60px_rgba(54,44,18,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(54,44,18,0.13)] sm:p-9">
            <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl" aria-hidden="true">💛</span>
            <p className="eyebrow text-stone-600">Fair value</p>
            <h2 className="display-serif mt-4 text-3xl leading-tight text-stone-950 sm:text-4xl">
              Affordable Tour Operator in Pakistan with Honest Pricing
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              A useful quote makes the route and inclusions easy to understand. We can discuss transport, stays, guide arrangements, and possible upgrades before you decide.
            </p>
            <Link href="/make-my-trip" className="site-button-primary mt-6 inline-flex !text-black">Get an exact quote</Link>
          </article>
          <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#d7c58d]/60 bg-white p-7 shadow-[0_20px_60px_rgba(54,44,18,0.08)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(54,44,18,0.13)] sm:p-9">
            <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fcc000]/15 text-2xl" aria-hidden="true">🗺️</span>
            <p className="eyebrow text-stone-600">Guided journeys</p>
            <h2 className="display-serif mt-4 text-3xl leading-tight text-stone-950 sm:text-4xl">
              Best Guided Tours in Pakistan for Families, Couples, and Groups
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              Ask about guided trips, family itineraries, couple getaways, and small-group travel. We can also discuss local transport and cultural guidance for visitors planning a trip to Pakistan.
            </p>
            <Link href="/tours" className="mt-6 inline-flex min-h-11 items-center font-semibold text-stone-900 underline decoration-[#fcc000] underline-offset-4">Explore guided tours</Link>
          </article>
        </div>
      </section>

      <section className="site-section-gap w-full px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-stone-600">Simple and clear</p>
          <h2 className="display-serif mt-4 text-4xl leading-tight text-stone-950 sm:text-5xl">How Our Travel Planning Process Works</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600">Our travel planning starts with your goals and moves step by step toward a practical itinerary.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Tell us your plan", "Share your destination, dates, budget, and interests."],
              ["Get your itinerary", "We suggest a route and outline the travel arrangements."],
              ["Confirm the details", "Review the itinerary, inclusions, and quote before booking."],
              ["Enjoy your journey", "Travel with the confirmed plan and contact details for support."],
            ].map(([title, description], index) => (
              <article key={title} className="group rounded-[1.4rem] border border-stone-200/80 bg-white p-5 shadow-[0_12px_32px_rgba(54,44,18,0.05)] transition duration-500 hover:-translate-y-1 hover:border-[#c39a21]/60 hover:shadow-[0_18px_42px_rgba(54,44,18,0.1)]">
                <p className="text-sm font-bold tracking-[0.18em] text-[#8b6b00]">0{index + 1}</p>
                <span className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#fcc000]/15 text-lg" aria-hidden="true">{["📝", "🧭", "🤝", "🌄"][index]}</span>
                <h3 className="mt-4 font-[var(--font-display)] text-xl text-stone-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function HomeKarachiSection() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: "Hodophile Adventures",
          url: "https://hodophile.pk/",
          logo: "https://hodophile.pk/images/package-cards/logo-transparent.webp",
          description:
            "Hodophile Adventures is a licensed Karachi based tour operator planning private, guided, family, honeymoon and adventure tours across Pakistan.",
          telephone: "+92 337 7777460",
          identifier: "DTS Licence 5436",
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
      <section id="karachi" className="site-section-gap w-full scroll-mt-24 bg-[radial-gradient(circle_at_92%_10%,rgba(252,192,0,0.2),transparent_32%),linear-gradient(135deg,#111111,#242016)] px-6 py-12 text-white lg:px-10 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-[#fcc000]">Karachi tour comparison</p>
          <h2 className="display-serif mt-4 max-w-4xl text-4xl leading-tight sm:text-5xl">
            Top Tour Operators in Karachi: How to Choose
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-white/75">
            The top tour operators in Karachi hold a valid tourism licence, share clear written quotes, know the northern routes well and stay reachable during the trip. Karachi travellers should compare every company against the same evidence rather than relying on advertisements or the lowest price.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Licence and accreditation", "Verify the tourism licence and active industry memberships."],
              ["02", "Physical presence", "Check the office address, phone numbers and named staff."],
              ["03", "Route experience", "Ask about seasons, mountain roads and local conditions."],
              ["04", "Transparent pricing", "Compare inclusions, exclusions and payment terms in writing."],
            ].map(([number, title, description]) => (
              <article key={title} className="rounded-[1.25rem] border border-white/10 bg-white/[0.06] p-5">
                <p className="text-xs font-bold tracking-[0.18em] text-[#fcc000]">{number}</p>
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/65">{description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <article className="rounded-[1.75rem] border border-[#fcc000]/25 bg-white p-7 text-stone-950 sm:p-8">
              <p className="eyebrow text-[#806000]">Top pick</p>
              <h3 className="display-serif mt-3 text-3xl leading-tight sm:text-4xl">Hodophile Adventures</h3>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                Hodophile is a Karachi based tour operator listed at PECHS, Block 2, Tariq Road. It states that it holds Tourism (DTS) licence number 5436 and is affiliated with the Travel Agents Association of Pakistan (TAAP) and the Pakistan Association of Tour Operators (PATO).
              </p>
              <ul className="mt-5 grid gap-3 text-sm text-stone-700 sm:grid-cols-2">
                {[
                  "Private and group tours",
                  "Family and honeymoon planning",
                  "Northern and regional routes",
                  "Written itineraries and quotes",
                  "Route and weather-aware support",
                  "Before, during and after-trip contact",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 text-[#806000]" aria-hidden="true">◆</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/make-my-trip" className="site-button-primary !text-black">Request a written quote</Link>
                <Link href="/tours/northern-tours" className="inline-flex min-h-11 items-center rounded-full border border-stone-900/30 px-5 text-sm font-semibold text-stone-950">Compare northern tours</Link>
              </div>
            </article>

            <aside className="rounded-[1.75rem] border border-white/10 bg-black/25 p-7 sm:p-8">
              <h3 className="font-[var(--font-display)] text-2xl">Popular Karachi routes</h3>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-white/70">
                <li><strong className="text-white">Hunza:</strong> Six-day valley, village and mountain-view planning.</li>
                <li><strong className="text-white">Skardu:</strong> Seven-day lakes, forts and glacial-scenery trips.</li>
                <li><strong className="text-white">Naran Kaghan:</strong> Four-day river and meadow journeys.</li>
                <li><strong className="text-white">Swat:</strong> Four-day family and group routes.</li>
                <li><strong className="text-white">Weekend trips:</strong> Gorakh Hill, Ormara and Bhit Khori.</li>
              </ul>
            </aside>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/10 pt-9 lg:grid-cols-2">
            <div>
              <h3 className="font-[var(--font-display)] text-2xl">What a good Karachi booking process includes</h3>
              <ol className="mt-5 space-y-3 text-sm leading-7 text-white/70">
                <li><strong className="text-white">1. Share your plan:</strong> Destination, dates, group size and budget.</li>
                <li><strong className="text-white">2. Receive an itinerary:</strong> Route, hotels, transport and activities.</li>
                <li><strong className="text-white">3. Compare in writing:</strong> Inclusions, exclusions, payment and refund rules.</li>
                <li><strong className="text-white">4. Pay safely:</strong> Use traceable payment methods and keep receipts.</li>
                <li><strong className="text-white">5. Get a pre-trip briefing:</strong> Pickup, weather, packing and emergency contacts.</li>
              </ol>
            </div>
            <div>
              <h3 className="font-[var(--font-display)] text-2xl">Red flags to avoid</h3>
              <ul className="mt-5 grid gap-3 text-sm leading-7 text-white/70 sm:grid-cols-2">
                {[
                  "Licence cannot be verified",
                  "Payment only to personal accounts",
                  "No written itinerary or quote",
                  "Pressure to pay quickly",
                  "Price far below every other quote",
                  "No office address or named contact",
                  "Vague or copied reviews",
                  "Unclear refund and cancellation terms",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[#fcc000]" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function HomeFaqSection() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <section id="faq" className="home-faq-section site-section-gap w-full scroll-mt-24 bg-[#fbfaf7] px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow text-stone-600">Quick answers</p>
          <h2 className="display-serif mt-4 text-4xl text-stone-950 sm:text-5xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            Need help choosing a route? <Link href="/contact-us" className="font-semibold text-[#806000] underline underline-offset-4">Contact our team</Link> to discuss your plans.
          </p>
          <div className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
            {faqs.map((faq) => (
              <article key={faq.question} className="group relative overflow-hidden rounded-[1.25rem] border border-stone-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(54,44,18,0.04)] transition duration-500 hover:-translate-y-0.5 hover:border-[#c39a21]/60 hover:shadow-[0_16px_38px_rgba(54,44,18,0.09)] sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fcc000]/15 text-lg font-semibold text-[#745800]" aria-hidden="true">?</span>
                  <div>
                    <h3 className="font-[var(--font-display)] text-xl text-stone-950">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-stone-600">{faq.answer}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

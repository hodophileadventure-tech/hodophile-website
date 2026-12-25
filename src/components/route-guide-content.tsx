import Image from "next/image";
import Link from "next/link";

import { getPackagePath } from "@/lib/data/package-routes";
import type { RouteGuide } from "@/lib/data/route-guides";
import type { TourPackage } from "@/lib/data/tour-packages";
import { whatsappUrl } from "@/lib/site";

const pkr = (value: number) => `PKR ${value.toLocaleString("en-US")}`;

/** The one layout for southern and small tour pages: plan, price, best season, questions. */
export function RouteGuideContent({ guide, image, packages, groupLabel, groupHref }: {
  guide: RouteGuide;
  image: string;
  packages: TourPackage[];
  groupLabel: string;
  groupHref: string;
}) {
  const main = packages.find((item) => item.itinerary?.length);
  const plan = guide.plan.length
    ? guide.plan
    : (main?.itinerary ?? []).map((day) => ({ label: `${day.day}: ${day.title}`, text: day.description }));
  const rates = main?.sharingPrices;
  const quoteHref = whatsappUrl(`Hi Hodophile, please send me a quote for: ${guide.title}. My dates and group size are: `);

  return (
    <div className="mx-auto max-w-6xl pt-6">
      <Link href={groupHref} className="site-text-link text-sm">{groupLabel}</Link>

      <section className="mt-5 grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100">
          <Image src={image} alt={guide.imageAlt ?? guide.title} fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <h1>{guide.title}</h1>
          <p className="mt-4 text-base text-stone-700">{guide.intro}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-stone-200 py-4 text-base">
            <div><dt className="text-sm text-stone-600">Length</dt><dd className="font-semibold text-stone-950">{guide.duration}</dd></div>
            <div><dt className="text-sm text-stone-600">Best season</dt><dd className="font-semibold text-stone-950">{guide.season}</dd></div>
            <div><dt className="text-sm text-stone-600">Starts from</dt><dd className="font-semibold text-stone-950">{guide.start}</dd></div>
            <div><dt className="text-sm text-stone-600">Price</dt><dd className="font-semibold text-stone-950">{main ? `From ${pkr(main.pricePerPerson)} per person` : "On request"}</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            {main ? <Link href={getPackagePath(main.id)} className="site-button-primary">See the package</Link> : null}
            <a href={quoteHref} target="_blank" rel="noopener noreferrer" className={main ? "site-button-secondary" : "site-button-primary"}>Quote on request</a>
            {main ? null : <Link href="/make-my-trip" className="site-button-secondary">Custom Trip</Link>}
          </div>
        </div>
      </section>

      <div className="max-w-4xl">
        <section className="site-section-gap">
          <h2>{guide.planHeading}</h2>
          <ol className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
            {plan.map((step) => (
              <li key={step.label} className="py-4">
                <span className="block text-base font-bold text-stone-950">{step.label}</span>
                <span className="mt-1 block text-base text-stone-700">{step.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-stone-600">Times and stops can change with weather, roads and local conditions.</p>
        </section>

        <section className="site-section-gap">
          <h2>Price</h2>
          {main ? (
            <>
              <p className="mt-3 text-base text-stone-700">{main.title} starts from <strong>{pkr(main.pricePerPerson)}</strong> per person. {main.scheduleNote}.</p>
              {rates ? (
                <table className="mt-4 w-full max-w-md text-left text-base">
                  <caption className="sr-only">Price per person by room sharing</caption>
                  <tbody className="divide-y divide-stone-200 border-y border-stone-200">
                    {([["Four in a room", rates.quad], ["Three in a room", rates.triple], ["Two in a room", rates.twin], ["Own room", rates.solo]] as const).map(([label, value]) => value ? (
                      <tr key={label}><th scope="row" className="py-3 font-normal text-stone-700">{label}</th><td className="py-3 text-right font-semibold text-stone-950">{pkr(value)}</td></tr>
                    ) : null)}
                  </tbody>
                </table>
              ) : null}
            </>
          ) : (
            <p className="mt-3 text-base text-stone-700">We price this trip on request. Send your dates and group size on WhatsApp, and you will get a written quote that lists what is included.</p>
          )}
          <p className="mt-4 text-base font-semibold text-stone-950">What changes the price</p>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-base text-stone-700">
            {guide.priceFactors.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="site-section-gap">
          <h2>Best season: {guide.season}</h2>
          {guide.seasonText.map((text) => <p key={text} className="mt-3 text-base text-stone-700">{text}</p>)}
        </section>

        <section className="site-section-gap">
          <h2>Good to know</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-stone-700">
            {guide.goodToKnow.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="site-section-gap">
          <h2>Common questions</h2>
          <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
            {guide.faqs.map((faq) => (
              <details key={faq.question}>
                <summary className="cursor-pointer py-4 text-base font-semibold text-stone-950">{faq.question}</summary>
                <p className="pb-5 text-base text-stone-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="site-section-gap rounded-2xl bg-[#f5f0e8] p-6 sm:p-8">
          <h2>Planning this trip?</h2>
          <p className="mt-3 text-base text-stone-700">Send your dates, group size and pick-up point. We will tell you honestly if the season or road is not right.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="site-button-primary">Ask on WhatsApp</a>
            <Link href="/contact-us" className="site-button-secondary">Contact us</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

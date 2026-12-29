import type { Metadata } from "next";

import { PageHeroImage } from "@/components/page-hero-image";
import { PageShell } from "@/components/page-shell";
import { termsSections, termsUpdatedOn } from "@/lib/data/terms";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";
import { absoluteUrl } from "@/lib/site";

const description = "Booking, payment, cancellation, refund, safety and travel terms for all Hodophile Adventures tours in Pakistan.";

export const metadata: Metadata = {
  title: brandedTitle("Terms & Conditions"),
  description,
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: "Terms & Conditions",
    description,
    url: absoluteUrl("/terms-and-conditions"),
    images: [defaultSocialImage],
  },
};

/** Splits a heading in two so the first half can be yellow and the second half black. */
function splitHeading(title: string) {
  const words = title.split(" ");
  let middle = Math.ceil(words.length / 2);
  if (words[middle] === "&") middle += 1;
  return [words.slice(0, middle).join(" "), words.slice(middle).join(" ")];
}

function ContentsList() {
  return (
    <ol className="space-y-1">
      {termsSections.map((section) => (
        <li key={section.number}>
          <a href={`#section-${section.number}`} className="grid grid-cols-[1.75rem_1fr] rounded-lg px-2 py-1.5 text-sm leading-6 text-stone-700 hover:bg-[#fcc000]/15 hover:text-stone-950">
            <span className="font-semibold text-[#7a5a00]">{section.number}</span>
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function TermsAndConditionsPage() {
  return (
    <PageShell wide noTopPadding>
      <PageHeroImage
        image="/images/package-cards/images__editorial__editorial-7.webp"
        imageAlt="Mountain road and clouds"
        eyebrow="Client Travel, Booking & Service Agreement"
        title="General Terms & Conditions"
        description="Please read these terms before you book. They apply to all Hodophile Adventures tours and trips."
      />

      <div className="site-section-gap mx-auto grid max-w-6xl gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label="Terms sections" className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <details className="rounded-2xl border border-stone-200 bg-white p-4 lg:hidden">
            <summary className="cursor-pointer text-base font-semibold text-stone-950">All {termsSections.length} sections</summary>
            <div className="mt-3"><ContentsList /></div>
          </details>
          <div className="hidden lg:block">
            <p className="px-2 text-base font-bold text-stone-950">Sections</p>
            <div className="mt-2"><ContentsList /></div>
          </div>
        </nav>

        <div>
          <p className="text-sm text-stone-600">Last updated {termsUpdatedOn}</p>
          {termsSections.map((section) => {
            const [firstHalf, secondHalf] = splitHeading(section.title);
            return (
            <section key={section.number} id={`section-${section.number}`} className="scroll-mt-24 border-b border-stone-200 py-7 last:border-b-0">
              <h2 className="!text-2xl !text-black"><span className="terms-heading-yellow">{section.number}. {firstHalf}</span> {secondHalf}</h2>
              <div className="mt-4 space-y-3">
                {section.clauses.map((clause) => (
                  <div key={clause.id ?? clause.text} className={clause.id ? "grid grid-cols-[3.25rem_minmax(0,1fr)] text-base text-stone-700" : "text-base text-stone-700"}>
                    {clause.id ? <span className="font-semibold text-stone-950">{clause.id}</span> : null}
                    <div>
                      <p>{clause.text}</p>
                      {clause.items ? (
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-[#fcc000]">
                          {clause.items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}

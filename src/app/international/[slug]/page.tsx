import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { InternationalInquiryForm } from "@/components/international-inquiry-form";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/page-shell";
import { getInternationalPage, internationalPages, internationalTourFacts, type InternationalSection } from "@/lib/data/international";
import { breadcrumbData, tripSchema } from "@/lib/seo/breadcrumbs";
import { defaultSocialImage, metaDescription, pageTitle } from "@/lib/seo/page-metadata";
import { absoluteUrl, whatsappUrl } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return internationalPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getInternationalPage((await params).slug);
  if (!page) return {};
  const path = `/international/${page.slug}`;
  const description = metaDescription(page.description);
  return {
    title: pageTitle(page.metaTitle),
    description,
    alternates: { canonical: path },
    openGraph: { title: page.metaTitle, description, url: absoluteUrl(path), images: [defaultSocialImage] },
  };
}

function SectionLink({ link }: { link: NonNullable<InternationalSection["link"]> }) {
  return link.href.startsWith("/") ? (
    <Link href={link.href} className="site-text-link mt-4 inline-block">{link.label}</Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="site-text-link mt-4 inline-block">{link.label}</a>
  );
}

export default async function InternationalDetailPage({ params }: PageProps) {
  const page = getInternationalPage((await params).slug);
  if (!page) notFound();

  const path = `/international/${page.slug}`;
  const country = page.menuLabel.startsWith("From ") ? page.menuLabel.slice(5) : "";

  return (
    <PageShell wide>
      <JsonLd
        data={[
          breadcrumbData([["Visiting Pakistan from abroad", "/international"], [page.title, path]]),
          ...(page.isTour ? [tripSchema({ name: page.title, description: page.description, path, image: page.image })] : []),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
          },
        ]}
      />
      <div className="mx-auto max-w-6xl pt-6">
        <Link href="/international" className="site-text-link text-sm">Visiting Pakistan from abroad</Link>

        <section className="mt-5 grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100">
            <Image src={page.image} alt={page.imageAlt} fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h1>{page.title}</h1>
            <p className="mt-4 text-base text-stone-700">{page.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#inquiry" className="site-button-primary">Ask for a USD quote</a>
              <a href={whatsappUrl(`Hi Hodophile Adventures Pakistan, I have a question about: ${page.title}.`)} target="_blank" rel="noopener noreferrer" className="site-button-secondary">WhatsApp us</a>
            </div>
          </div>
        </section>

        {page.itinerary ? (
          <section className="site-section-gap max-w-4xl">
            <h2>Suggested 8-day route</h2>
            <p className="mt-3 text-base text-stone-700">This is a starting point. Your quote carries the final plan for your dates.</p>
            <ol className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
              {page.itinerary.map((day) => (
                <li key={day.day} className="grid gap-1 py-4 sm:grid-cols-[5rem_1fr] sm:gap-4">
                  <span className="text-base font-bold text-[#7a5a00]">{day.day}</span>
                  <span>
                    <span className="block text-base font-bold text-stone-950">{day.title}</span>
                    <span className="block text-base text-stone-700">{day.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {page.isTour ? (
          <section className="site-section-gap max-w-4xl">
            <h2>Price, dates and booking terms</h2>
            <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
              {internationalTourFacts.map(([term, text]) => (
                <div key={term} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                  <dt className="text-base font-bold text-stone-950">{term}</dt>
                  <dd className="text-base text-stone-700">{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <div className="max-w-4xl">
          {page.sections.map((section) => (
            <section key={section.heading} className="site-section-gap">
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-3 text-base text-stone-700">{paragraph}</p>)}
              {section.list ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-stone-700">
                  {section.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
              {section.link ? <SectionLink link={section.link} /> : null}
            </section>
          ))}

          <section className="site-section-gap">
            <h2>Common questions</h2>
            <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
              {page.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary className="cursor-pointer py-4 text-base font-semibold text-stone-950">{faq.question}</summary>
                  <p className="pb-5 text-base text-stone-700">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="site-section-gap"><InternationalInquiryForm tour={page.title} country={country} /></div>

          <nav aria-label="More for visitors from abroad" className="site-section-gap">
            <h2>Read next</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {internationalPages.filter((other) => other.slug !== page.slug).map((other) => (
                <li key={other.slug}><Link href={`/international/${other.slug}`} className="site-text-link">{other.menuLabel}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </PageShell>
  );
}

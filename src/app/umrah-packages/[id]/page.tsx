import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/page-shell";
import { breadcrumbData, tripSchema } from "@/lib/seo/breadcrumbs";
import { getUmrahPackage, umrahPackages } from "@/lib/data/umrah-packages";
import { whatsappUrl } from "@/lib/site";

type PageProps = { params: Promise<{ id: string }> };
const miqatSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://hodophile.pk";

export function generateStaticParams() {
  return umrahPackages.map((pkg) => ({ id: pkg.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const pkg = getUmrahPackage(id);
  if (!pkg) return {};

  const title = `${pkg.name} ${pkg.duration}-Day Umrah Package | MIQAT by Hodophile`;
  const description = `${pkg.name} ${pkg.duration}-day Umrah package with Makkah and Madinah hotel options and room occupancy choices. Request a quote for your travel dates.`;
  return {
    title: brandedTitle(title),
    description,
    alternates: { canonical: `${miqatSiteUrl}/umrah-packages/${pkg.id}` },
    openGraph: { title, description, url: `${miqatSiteUrl}/umrah-packages/${pkg.id}`, type: "website", images: [defaultSocialImage] },
  };
}

export default async function UmrahPackageDetailPage({ params }: PageProps) {
  const { id } = await params;
  const pkg = getUmrahPackage(id);
  if (!pkg) notFound();

  const inquiry = `Hi Hodophile, I'm interested in the ${pkg.name} ${pkg.duration}-day Umrah package. Please share availability and booking details.`;
  const packageName = `${pkg.name} ${pkg.duration}-Day Umrah Package`;
  const quoteUrl = `/umrah-packages/book?package=${encodeURIComponent(packageName)}`;

  return (
    <PageShell wide>
      <JsonLd
        data={[
          breadcrumbData([["Umrah Packages", "/umrah-packages"], [`${pkg.name} ${pkg.duration} Days`, `/umrah-packages/${pkg.id}`]]),
          tripSchema({ name: `${pkg.name} ${pkg.duration}-Day Umrah Package`, description: pkg.tagline ?? `${pkg.duration}-day Umrah package with hotels in Makkah and Madinah.`, path: `/umrah-packages/${pkg.id}` }),
        ]}
      />
      <div className="text-[var(--text-primary)]">
        <section className="border-b border-[#d6d1c5] px-4 site-section-space sm:px-8 lg:px-14">
          <div className="mx-auto max-w-5xl">
            <Link href="/umrah-packages" className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8b7000] hover:text-black">Back to MIQAT packages</Link>
            <div className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#777]">{pkg.originalTier} tier · {pkg.duration} days</p>
                <h1 className="miqat-package-name mt-3 font-[var(--font-display)] text-3xl font-bold leading-tight text-[#FCC000] sm:text-4xl">{pkg.name}</h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#5d5a54]">{pkg.tagline}. A clear package view for your accommodation and room occupancy choices.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={quoteUrl} className="bg-[#FCC000] px-5 py-3 text-sm font-semibold text-black hover:bg-[#e6b100]">Quote on request</Link>
                <a href={whatsappUrl(inquiry)} target="_blank" rel="noopener noreferrer" className="border border-[#111] px-5 py-3 text-sm font-semibold hover:bg-[#111] hover:text-white">WhatsApp MIQAT</a>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 site-section-space sm:px-8 lg:px-14">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8b7000]">Package overview</p>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="border border-[#d6d1c5] bg-white p-6"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#777]">Makkah hotel</p><p className="mt-3 text-xl font-semibold">{pkg.makkah.hotel}</p><p className="mt-2 text-sm text-[#666]">{pkg.makkah.distance === "Shuttle" ? "Shuttle transfer" : `Listed distance: ${pkg.makkah.distance}`}</p></div>
              <div className="border border-[#d6d1c5] bg-white p-6"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#777]">Madinah hotel</p><p className="mt-3 text-xl font-semibold">{pkg.madinah.hotel}</p><p className="mt-2 text-sm text-[#666]">{pkg.madinah.distance === "Shuttle" ? "Shuttle transfer" : `Listed distance: ${pkg.madinah.distance}`}</p></div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#d6d1c5] bg-white px-4 site-section-space sm:px-8 lg:px-14">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8b7000]">Room options</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {["5-Person", "4-Person", "Triple", "Double"].map((room) => (
                <div key={room} className="border border-[#dedbd2] bg-[#f7f5ef] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#666]">{room} room</p>
                  <Link
                    href={`/umrah-packages/book?package=${encodeURIComponent(`${packageName} (${room} room)`)}`}
                    aria-label={`Quote on request for a ${room} room`}
                    className="mt-4 inline-flex min-h-11 w-full items-center justify-center bg-[#FCC000] px-4 py-3 text-sm font-semibold text-black transition hover:bg-[#e6b100]"
                  >
                    Quote on request
                  </Link>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-[#666]">Availability, airline routing, and final hotel confirmation are reviewed with the MIQAT team for your travel dates.</p>
          </div>
        </section>

        <section className="px-4 site-section-space sm:px-8 lg:px-14">
          <div className="mx-auto max-w-5xl border border-[#d6d1c5] bg-[#111] p-6 text-white sm:p-8">
            <h2 className="font-[var(--font-display)] text-3xl">Plan the next step with MIQAT.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c8c8c8]">Share your preferred dates and requirements. Our team will review availability, routing, and final accommodation details with you.</p>
            <div className="mt-6 flex flex-wrap gap-3"><Link href={quoteUrl} className="bg-[#FCC000] px-5 py-3 text-sm font-semibold text-black">Quote on request</Link><a href={whatsappUrl(inquiry)} target="_blank" rel="noopener noreferrer" className="border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:border-[#FCC000] hover:text-[#FCC000]">Ask a MIQAT expert</a></div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

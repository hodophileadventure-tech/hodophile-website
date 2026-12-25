import Image from "next/image";
import Link from "next/link";

import type { UmrahTier } from "@/lib/data/umrah-packages";

export function UmrahPackages({ tiers }: { tiers: UmrahTier[] }) {
  return (
    <section id="miqat-packages" className="bg-[#f7f3ea] px-4 py-12 sm:px-6 sm:py-14 lg:px-10 xl:px-14" aria-labelledby="miqat-packages-heading">
      <div className="mx-auto max-w-7xl">
        <h2 id="miqat-packages-heading">Ten Umrah packages</h2>
        <p className="mt-3 max-w-2xl text-base text-stone-700">
          Every package comes in 10, 15 and 20 days. Compare the hotels, then ask for a quote for your dates and room size.
        </p>
        <div className="umrah-package-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => {
            const { makkah, madinah } = tier.stays[15];
            return (
              <article key={tier.slug} className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white">
                <div className="relative aspect-[16/10] bg-stone-100">
                  <Image src={tier.images[0]} alt={`${tier.name} Umrah package`} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3>{tier.name}</h3>
                  <p className="text-sm text-stone-600">{tier.originalTier} · 10, 15 or 20 days</p>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-stone-600">Makkah</dt>
                      <dd className="font-semibold text-stone-950">{makkah.hotel}, {makkah.distance}</dd>
                    </div>
                    <div>
                      <dt className="text-stone-600">Madinah</dt>
                      <dd className="font-semibold text-stone-950">{madinah.hotel}, {madinah.distance}</dd>
                    </div>
                  </dl>
                  <Link href={`/umrah-packages/${tier.slug}`} aria-label={`View the ${tier.name} package`} className="site-button-primary mt-5 w-full">
                    View package
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

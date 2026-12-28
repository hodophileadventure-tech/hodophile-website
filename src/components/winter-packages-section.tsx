import Image from "next/image";
import Link from "next/link";

import { WinterScene } from "@/components/winter-scene";
import { formatPkr, getWinterPackagePath, winterJeepPerPerson, winterPackages, type WinterPackage } from "@/lib/data/winter-packages";

/** Settled snow along the top edge of a card. */
function SnowCap() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 34" preserveAspectRatio="xMinYMin slice" className="winter-card-cap">
      <path fill="#ffffff" d="M0 0H400V13C388 22 378 25 364 19 349 12 340 15 326 22 309 30 296 24 281 16 266 9 254 13 239 21 221 31 206 27 190 17 175 8 162 11 147 19 131 28 116 25 101 16 87 8 75 12 60 20 42 30 20 27 0 15Z" />
    </svg>
  );
}

function WinterCard({ item, index }: { item: WinterPackage; index: number }) {
  return (
    <li className="winter-card" style={{ transitionDelay: `${(index % 3) * 110}ms` }}>
      <Link href={getWinterPackagePath(item.slug)} className="group relative flex h-full overflow-hidden rounded-2xl bg-white text-stone-950 sm:flex-col">
        <span className="relative block w-32 shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-full">
          <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 640px) 128px, (max-width: 1024px) 50vw, 33vw" style={{ objectPosition: item.imagePosition }} className="object-cover" />
          <SnowCap />
        </span>
        <span className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <span className="text-sm text-stone-600">{item.days} days</span>
          <span className="mt-0.5 text-lg font-bold leading-snug group-hover:underline sm:text-xl">{item.name}</span>
          <span className="mt-3 grid gap-1 text-sm text-stone-600 sm:grid-cols-2 sm:gap-4">
            <span>
              <span className="block text-base font-bold text-stone-950 sm:text-lg">{formatPkr(item.quadPerPerson)}</span>
              per person, quad
            </span>
            <span>
              <span className="block text-base font-bold text-stone-950 sm:text-lg">{formatPkr(item.coupleTotal)}</span>
              per couple
            </span>
          </span>
        </span>
      </Link>
    </li>
  );
}

export function WinterPackagesSection() {
  return (
    <section id="winter-packages" aria-labelledby="winter-packages-heading" className="site-full-bleed theme-preserve-dark scroll-mt-16 text-white">
      <WinterScene className="px-4 py-10 sm:px-6 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-[88rem]">
          <h2 id="winter-packages-heading" className="uppercase">Our seasonal hot packages</h2>
          <p className="mt-3 max-w-2xl text-base text-white/85">
            Winter trips from Islamabad with breakfast and dinner included. Prices are without an Islamabad hotel stay.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {winterPackages.map((item, index) => <WinterCard key={item.slug} item={item} index={index} />)}
          </ul>
          <p className="mt-6 pr-28 text-base text-white/85 sm:pr-0">
            Jeep rides are not included. Add one for {formatPkr(winterJeepPerPerson)} per person, on a sharing basis.
          </p>
        </div>
      </WinterScene>
    </section>
  );
}

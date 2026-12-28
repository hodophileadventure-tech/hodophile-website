import Image from "next/image";
import Link from "next/link";

import { WinterScene } from "@/components/winter-scene";
import { formatPkr, getWinterPackagePath, winterJeepMaxPeople, winterJeepPerPerson, winterPackages, type WinterPackage } from "@/lib/data/winter-packages";

function WinterCard({ item, index }: { item: WinterPackage; index: number }) {
  return (
    <li className="winter-card" style={{ transitionDelay: `${(index % 3) * 110}ms` }}>
      <Link href={getWinterPackagePath(item.slug)} className="group flex h-full overflow-hidden rounded-2xl border border-[#fcc000] bg-[#fcc000] transition hover:border-stone-950 sm:flex-col">
        <span data-snow className="relative block w-28 shrink-0 min-[390px]:w-32 overflow-hidden bg-stone-100 sm:aspect-[4/3] sm:w-full">
          <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 640px) 128px, (max-width: 1024px) 50vw, 33vw" style={{ objectPosition: item.imagePosition }} className="object-cover" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <span className="text-sm text-stone-950">{item.days} Days / {item.days - 1} Nights</span>
          <span className="mt-1 text-base font-bold leading-snug text-stone-950 group-hover:underline sm:text-xl">{item.name}</span>
          <span className="mt-2 text-base font-semibold text-stone-950">{formatPkr(item.quadPerPerson)}{" "}<span className="whitespace-nowrap text-xs font-medium uppercase text-stone-950">per person</span></span>
          <span className="text-base font-semibold text-stone-950">{formatPkr(item.coupleTotal)}{" "}<span className="whitespace-nowrap text-xs font-medium uppercase text-stone-950">per couple</span></span>
        </span>
      </Link>
    </li>
  );
}

export function WinterPackagesSection() {
  return (
    <section id="winter-packages" aria-labelledby="winter-packages-heading" className="site-section-gap scroll-mt-24">
      <WinterScene>
        <h2 id="winter-packages-heading">Our most in-demand seasonal packages</h2>
        <p className="mt-3 max-w-2xl text-base text-stone-700">
          Winter trips from Islamabad with breakfast and dinner included. Per person prices are for four sharing a room, without an Islamabad hotel stay.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {winterPackages.map((item, index) => <WinterCard key={item.slug} item={item} index={index} />)}
        </ul>
        <p className="mt-5 pr-28 text-base text-stone-700">
          Jeep rides are not included. Add one for {formatPkr(winterJeepPerPerson)} per person on a sharing basis, maximum {winterJeepMaxPeople} people in one jeep.
        </p>
      </WinterScene>
    </section>
  );
}

"use client";

import { MiqatCTA } from "@/components/miqat/MiqatCTA";
import { MiqatHero } from "@/components/miqat/MiqatHero";
import { UmrahPackages } from "@/components/miqat/UmrahPackages";
import { SacredPlaces } from "@/components/miqat/SacredPlaces";
import { Testimonials } from "@/components/miqat/Testimonials";
import { JourneyTimeline } from "@/components/miqat/JourneyTimeline";
import { WhyMiqat } from "@/components/miqat/WhyMiqat";
import type { UmrahPackageSummary } from "@/lib/data/umrah-packages";

export function MiqatLanding({ packages }: { packages: UmrahPackageSummary[] }) {
  return (
    <div className="site-page-gradient site-full-bleed overflow-x-clip text-[var(--text-primary)] scroll-smooth">
      <MiqatHero />

      <section className="border-y border-stone-300 px-4 py-8 sm:px-6 lg:px-10 xl:px-14" aria-label="MIQAT package information">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["10, 15 & 20 days", "Package durations"],
            ["Makkah + Madinah", "Accommodation options"],
            ["5-person to double", "Room occupancy options"],
            ["Package inquiry", "Dedicated booking form"],
          ].map(([value, label]) => (
            <div key={label} className="border-l border-[#FCC000] pl-4">
              <p className="text-lg font-semibold text-stone-950">{value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-600">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <WhyMiqat />
      <UmrahPackages packages={packages} />
      <JourneyTimeline />
      <SacredPlaces />
      <Testimonials />
      <MiqatCTA />
    </div>
  );
}

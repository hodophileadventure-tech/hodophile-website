"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { umrahDurations, umrahQuoteUrl } from "@/lib/data/umrah-options";
import type { UmrahTier } from "@/lib/data/umrah-packages";

type Duration = (typeof umrahDurations)[number];
const rooms = ["5-Person", "4-Person", "Triple", "Double"];

export function UmrahDurationTabs({ tier }: { tier: Pick<UmrahTier, "name" | "stays"> }) {
  const [selected, setSelected] = useState<Duration>(15);
  const tabRefs = useRef<Partial<Record<Duration, HTMLButtonElement | null>>>({});

  const handleKey = (event: React.KeyboardEvent, duration: Duration) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = umrahDurations[(umrahDurations.indexOf(duration) + step + umrahDurations.length) % umrahDurations.length];
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Length of stay" className="grid max-w-md grid-cols-3 gap-2">
        {umrahDurations.map((duration) => (
          <button
            key={duration}
            ref={(node) => {
              tabRefs.current[duration] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${duration}`}
            aria-selected={selected === duration}
            aria-controls={`panel-${duration}`}
            tabIndex={selected === duration ? 0 : -1}
            onClick={() => setSelected(duration)}
            onKeyDown={(event) => handleKey(event, duration)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold text-stone-950 transition ${selected === duration ? "border-[#fcc000] bg-[#fcc000]" : "border-stone-900 bg-white hover:bg-[#fdf0c0]"}`}
          >
            {duration} days
          </button>
        ))}
      </div>

      {umrahDurations.map((duration) => {
        const { makkah, madinah } = tier.stays[duration];
        const packageName = `${tier.name} ${duration}-Day Umrah Package`;
        return (
          <div key={duration} role="tabpanel" id={`panel-${duration}`} aria-labelledby={`tab-${duration}`} hidden={selected !== duration} className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { city: "Makkah", stay: makkah },
                { city: "Madinah", stay: madinah },
              ].map(({ city, stay }) => (
                <div key={city} className="rounded-2xl border border-stone-200 bg-white p-5">
                  <p className="text-sm text-stone-600">{city} hotel</p>
                  <p className="text-xl font-bold text-stone-950">{stay.hotel}</p>
                  <p className="mt-1 text-base text-stone-700">{stay.distance === "Shuttle transfer" ? "Shuttle transfer to the Haram area" : `Listed at ${stay.distance}`}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-6">Choose your room for {duration} days</h3>
            <ul className="mt-3 divide-y divide-stone-200 border-y border-stone-200">
              {rooms.map((room) => (
                <li key={room} className="flex items-center justify-between gap-4 py-3">
                  <span className="text-base font-semibold text-stone-950">{room} room</span>
                  <Link href={umrahQuoteUrl(`${packageName} (${room} room)`)} aria-label={`Quote on request for a ${room} room, ${duration} days`} className="site-button-primary shrink-0">
                    Quote on request
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

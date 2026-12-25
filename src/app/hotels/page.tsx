import type { Metadata } from "next";
import { defaultSocialImage, pageTitle as brandedTitle } from "@/lib/seo/page-metadata";
import Image from "next/image";

import { PageHeroImage } from "@/components/page-hero-image";
import { PageShell } from "@/components/page-shell";
import { absoluteUrl } from "@/lib/site";
import { hotels } from "@/lib/data/hotels";

const fallbackImage = "/images/package-cards/images__editorial__editorial-3.webp";

const hotelCities = Array.from(new Set(hotels.map((hotel) => hotel.city))).sort();

export const metadata: Metadata = {
  title: brandedTitle("Hotel Gallery"),
  description: "Browse Hodophile's hotel gallery organized by city, hotel, and room type.",
  alternates: {
    canonical: "/hotels",
  },
  openGraph: {
    title: "Hotel Gallery",
    description: "Browse Hodophile's hotel gallery organized by city, hotel, and room type.",
    url: absoluteUrl("/hotels"),
    images: [defaultSocialImage],
  },
};

function formatPrice(room: { price?: number; low?: number | number[]; high?: number | number[] }) {
  if (room.price) {
    return `PKR ${room.price.toLocaleString()}`;
  }
  if (typeof room.low === "number" && typeof room.high === "number") {
    return `PKR ${room.low.toLocaleString()} – ${room.high.toLocaleString()}`;
  }
  return null;
}

export default function HotelsGalleryPage() {
  return (
    <PageShell wide noTopPadding>
      <PageHeroImage
        image="/images/package-cards/images__editorial__editorial-2.webp"
        imageAlt="Hotel room gallery"
        eyebrow="Hotel Gallery"
        title="Hotel room galleries by city, hotel, and room type."
        description="Explore hotel room options across our Pakistan hotel portfolio. Each card shows the room category, price details, and a photo when available."
      />

      <section className="mt-10 space-y-12">
        {hotelCities.map((city) => (
          <section key={city} className="space-y-8">
            <div className="flex flex-col gap-4 border-b border-stone-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#fcc000]/90">{city}</span>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">{city} hotels</h2>
              </div>
              <span className="inline-flex rounded-full border border-stone-300 bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700">
                {(() => {
                  const count = hotels.filter((hotel) => hotel.city === city).length;
                  return `${count} ${count === 1 ? "hotel" : "hotels"}`;
                })()}
              </span>
            </div>

            <div className="grid gap-8">
              {hotels
                .filter((hotel) => hotel.city === city)
                .map((hotel) => {
                  const rawHotelImage = hotel.image || hotel.rooms.find((room) => room.image)?.image;
                  const hotelImage = rawHotelImage && !rawHotelImage.includes("images.booking.com")
                    ? rawHotelImage
                    : fallbackImage;

                  return (
                    <article key={hotel.id} className="overflow-hidden rounded-[2rem] border border-black/10 bg-white/95 shadow-[0_22px_50px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(15,23,42,0.12)]">
                      <div className="grid gap-6 p-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)] lg:items-start">
                        <div className="space-y-4">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-stone-100">
                            <Image
                              src={hotelImage}
                              alt={hotel.name}
                              fill
                              sizes="(max-width: 1024px) 100vw, 500px"
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div className="space-y-2">
                            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#fcc000]/85">{hotel.city}</p>
                            <h3 className="text-2xl font-semibold text-stone-950">{hotel.name}</h3>
                            {hotel.seasons ? (
                              <p className="max-w-2xl text-sm leading-7 text-stone-600">
                                {Object.entries(hotel.seasons)
                                  .map(([season, range]) => `${season} ${range}`)
                                  .join(" · ")}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <div className="space-y-5">
                          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-600">Rooms</p>
                          <div className="grid gap-4 sm:grid-cols-2">
                            {hotel.rooms.map((room) => {
                              const roomImage = room.image || hotelImage;
                              const priceLabel = formatPrice(room);

                              return (
                                <div key={room.name} className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-stone-50 shadow-sm transition duration-200 hover:shadow-[0_25px_60px_rgba(15,23,42,0.12)]">
                                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                                    <Image
                                      src={roomImage}
                                      alt={`${room.name} at ${hotel.name}`}
                                      fill
                                      sizes="(max-width: 768px) 100vw, 300px"
                                      className="object-cover"
                                      unoptimized
                                    />
                                  </div>
                                  <div className="p-4">
                                    <h4 className="text-base font-semibold text-stone-950">{room.name}</h4>
                                    {priceLabel ? (
                                      <p className="mt-2 text-sm text-stone-600">{priceLabel}</p>
                                    ) : (
                                      <p className="mt-2 text-sm text-stone-600">Price on request</p>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
      </section>
    </PageShell>
  );
}

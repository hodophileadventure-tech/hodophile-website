"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import type { Testimonial } from "@/lib/data/testimonials";

type TestimonialsCarouselProps = {
  testimonials: Testimonial[];
  heading: string;
  headingId: string;
};

export function TestimonialsCarousel({ testimonials, heading, headingId }: TestimonialsCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const move = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    const card = scroller?.firstElementChild;
    if (!scroller || !card) return;
    const step = card.getBoundingClientRect().width + 16;
    const end = scroller.scrollWidth - scroller.clientWidth;
    const next = scroller.scrollLeft + direction * step;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Past either end, go round to the other side.
    const left = next > end + 8 ? 0 : next < -8 ? end : next;
    scroller.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const arrow = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-900 bg-white text-stone-950 transition hover:bg-[#fdf0c0]";

  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <h2 id={headingId}>{heading}</h2>
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label="Previous review" onClick={() => move(-1)} className={arrow}>
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next review" onClick={() => move(1)} className={arrow}>
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div ref={scrollerRef} tabIndex={0} role="region" aria-label="Traveller reviews" className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {testimonials.map((story) => (
          <figure key={story.name} className="flex w-full shrink-0 snap-start flex-col rounded-2xl border border-stone-200 bg-white p-5 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]">
            <blockquote className="line-clamp-6 flex-1 text-base text-stone-700">&ldquo;{story.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              {story.image ? (
                <Image src={story.image} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fdf0c0] text-sm font-bold text-stone-950">{story.name[0]}</span>
              )}
              <span>
                <span className="block text-sm font-bold text-stone-950">{story.name}</span>
                <span className="block text-sm text-stone-600">{story.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

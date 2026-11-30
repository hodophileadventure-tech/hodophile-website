import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";
import Link from "next/link";

const cardClassName =
  "group block overflow-hidden rounded-2xl border border-[#FCC000]/35 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition hover:-translate-y-1 hover:border-[#FCC000] hover:shadow-[0_18px_38px_rgba(0,0,0,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b6b00]";

export function LoyaltyCardBanner() {
  return (
    <Link href="/about-us#loyalty-rewards" className={cardClassName}>
      <div className="relative overflow-hidden bg-[linear-gradient(145deg,#2c230b,#11100c_68%,#302308)] p-4 text-white">
        <div aria-hidden="true" className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#FCC000]/20 blur-2xl" />
        <p className="relative text-[9px] font-semibold uppercase tracking-[0.2em] text-[#FCC000]">
          Hodophile Adventures
        </p>
        <div className="relative mt-6 flex items-end justify-between gap-2">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/65">Travel rewards</p>
            <p className="mt-1 font-serif text-xl leading-tight">Loyalty card</p>
          </div>
          <Award aria-hidden="true" className="mb-1 h-8 w-8 shrink-0 text-[#FCC000]" strokeWidth={1.5} />
        </div>
        <p className="relative mt-5 border-t border-white/15 pt-2 text-[8px] uppercase tracking-[0.18em] text-white/55">
          Member benefits · Pakistan
        </p>
      </div>
      <div className="p-4">
        <p className="text-sm leading-5 text-stone-700">Discover rewards for returning travelers.</p>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-stone-950 group-hover:text-[#806000]">
          Explore loyalty rewards
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function StudentCardBanner() {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#FCC000]/35 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
      <label className="student-card-scene">
        <input
          type="checkbox"
          className="student-card-toggle sr-only"
          aria-label="Flip student discount card to view eligibility terms"
        />
        <span className="student-card-inner">
          <span aria-hidden="true" className="student-card-face">
            <Image
              src="/images/student-card-front.png"
              alt=""
              fill
              sizes="(min-width: 1536px) 240px, (min-width: 1280px) 160px, (min-width: 640px) 45vw, 100vw"
            />
          </span>
          <span aria-hidden="true" className="student-card-face student-card-back">
            <Image
              src="/images/student-card-back.png"
              alt=""
              fill
              sizes="(min-width: 1536px) 240px, (min-width: 1280px) 160px, (min-width: 640px) 45vw, 100vw"
            />
          </span>
        </span>
      </label>
      <div className="p-4">
        <h2 className="text-sm font-semibold text-stone-950">Student discount card</h2>
        <p className="mt-1 text-xs leading-5 text-stone-600">Flip the card to view eligibility and terms.</p>
        <p className="sr-only">
          Student discount card: 10% student offer. Valid for students who have travelled with Hodophile Adventures at least once. Further discounts may be available within the year. Bookings must be made directly with Hodophile Adventures.
        </p>
        <Link
          href="/contact-us?message=I%27m%20a%20student%20and%20would%20like%20to%20ask%20about%20student%20travel%20options."
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-stone-950 transition hover:text-[#806000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b00]"
        >
          Ask about student travel
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

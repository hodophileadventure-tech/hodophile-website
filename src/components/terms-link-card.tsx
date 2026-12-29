import Link from "next/link";

export function TermsLinkCard() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <p className="text-lg font-semibold text-stone-900">Terms &amp; Conditions</p>
      <p className="mt-2 text-sm leading-7 text-stone-600">
        Booking, payment, cancellation and refund rules are the same for all our tours.{" "}
        <Link href="/terms-and-conditions" className="font-semibold text-stone-900 underline decoration-[#fcc000] decoration-2 underline-offset-4">
          Read the Terms &amp; Conditions
        </Link>
      </p>
    </div>
  );
}

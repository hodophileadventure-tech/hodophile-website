import type { Metadata } from "next";
import { pageTitle as brandedTitle } from "@/lib/seo/page-metadata";

import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: brandedTitle("Privacy Policy"),
  description: "How Hodophile Adventures collects, uses, protects and retains information submitted through our website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell wide>
      <article className="mx-auto max-w-4xl rounded-[2rem] border border-stone-200 bg-white px-6 py-10 text-stone-700 shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#806000]">Privacy Policy</p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl text-stone-950 sm:text-5xl">How we handle your information</h1>
        <p className="mt-5 text-sm leading-7">Hodophile Adventures respects your privacy and handles information shared through this website with care.</p>

        <div className="mt-8 space-y-8 text-sm leading-7">
          <section>
            <h2 className="text-xl font-semibold text-stone-950">Information we collect</h2>
            <p className="mt-3">We may collect your name, phone number, email address, travel preferences, dates, group size, and messages when you submit a form or contact us.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-stone-950">How we use information</h2>
            <p className="mt-3">Information is used to respond to inquiries, prepare itineraries and quotations, arrange travel services, provide customer support, and send requested updates.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-stone-950">Sharing and storage</h2>
            <p className="mt-3">Information may be handled by authorized Hodophile team members and approved service providers needed to deliver a request. We do not sell personal information.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-stone-950">Cookies and analytics</h2>
            <p className="mt-3">The website may use essential browser storage and analytics tools to measure website performance and improve the customer experience.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-stone-950">Your choices</h2>
            <p className="mt-3">You may request correction or deletion of your submitted information by contacting <a className="font-semibold underline" href="mailto:info@hodophile.pk">info@hodophile.pk</a>.</p>
          </section>
        </div>
      </article>
    </PageShell>
  );
}

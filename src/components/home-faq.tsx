import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { JsonLd } from "@/components/JsonLd";

const faqs = [
  {
    question: "Which is the best tour operator in Karachi?",
    answer:
      "There is no single official ranking. The best operator is licensed, transparent about pricing, experienced on your route and reachable during the trip. Hodophile Adventures is a licensed Karachi based option for northern and regional tours that many travellers compare first.",
  },
  {
    question: "How can I check if a tour operator in Karachi is licensed?",
    answer:
      "Ask for the licence number and verify it with the relevant provincial Directorate of Tourist Services. Also check that the company name, address and contact details match on its website, documents and social pages.",
  },
  {
    question: "Does Hodophile offer tours from Karachi to Hunza, Skardu and Swat?",
    answer:
      "Yes. Hodophile plans private and group journeys from Karachi to Hunza, Skardu, Swat, Naran Kaghan, Kashmir and other destinations. Contact the team with your dates and group size to discuss flights, transport and the quote.",
  },
  {
    question: "What types of tours does Hodophile offer?",
    answer:
      "Hodophile offers private tours, guided tours, customised itineraries, family trips, group tours, honeymoon packages, adventure tours, international travel assistance and Umrah planning through MIQAT by Hodophile.",
  },
  {
    question: "How much does a northern Pakistan tour from Karachi cost?",
    answer:
      "The cost depends on the destination, number of days, season, hotels, vehicle, flights and group size. Ask for a written quote that lists inclusions and exclusions so you can compare operators fairly.",
  },
  {
    question: "How early should I book a northern tour from Karachi?",
    answer:
      "Book several weeks ahead for summer and Eid holidays, because hotels and transport fill quickly. Spring and autumn trips can be booked earlier for better room choice and pricing.",
  },
  {
    question: "Are weekend trips from Karachi available with Hodophile?",
    answer:
      "Yes. Hodophile runs trips to destinations such as Gorakh Hill, Ormara and Bhit Khori, with transport, food, camping and guide support depending on the plan. Check the current schedule with the team.",
  },
  {
    question: "How do I contact Hodophile Adventures?",
    answer:
      "You can contact Hodophile by WhatsApp or phone at +92 337 7777460, use the trip plan form on the website, or visit the office at PECHS, Block 2, Tariq Road, Karachi.",
  },
];

export function HomeFaqSection() {
  return (
    <section id="faq" className="site-section-gap mx-auto max-w-4xl scroll-mt-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <h2>Questions people ask</h2>
      <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
        {faqs.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-stone-950 [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-5 text-base text-stone-600">{faq.answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-5 text-base text-stone-600">
        Something else? <Link href="/contact-us" className="site-text-link">Contact our team</Link>.
      </p>
    </section>
  );
}

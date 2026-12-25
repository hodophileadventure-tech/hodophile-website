"use client";

import Link from "next/link";
import { useState } from "react";

import { trackEvent } from "@/lib/analytics";

const labels = {
  en: {
    heading: "Ask for a USD quote",
    name: "Full name",
    country: "Country you live in",
    email: "Email",
    phone: "WhatsApp number with country code",
    dates: "Travel dates or month",
    people: "Number of travellers",
    message: "What would you like to see?",
    send: "Send inquiry",
    sending: "Sending...",
    success: "Thank you. We have your inquiry and will reply by email or WhatsApp.",
    missing: "Please fill in your name, country, email and WhatsApp number.",
    failed: "We could not send your inquiry. Please try again or use WhatsApp.",
    privacy: "We use your details only to answer your inquiry.",
    privacyLink: "Privacy policy",
  },
  id: {
    heading: "Minta penawaran dalam USD",
    name: "Nama lengkap",
    country: "Negara tempat tinggal",
    email: "Email",
    phone: "Nomor WhatsApp dengan kode negara",
    dates: "Tanggal atau bulan perjalanan",
    people: "Jumlah peserta",
    message: "Apa yang ingin Anda lihat?",
    send: "Kirim",
    sending: "Mengirim...",
    success: "Terima kasih. Pesan Anda sudah kami terima dan akan kami balas lewat email atau WhatsApp.",
    missing: "Mohon isi nama, negara, email, dan nomor WhatsApp.",
    failed: "Pesan belum terkirim. Silakan coba lagi atau hubungi kami lewat WhatsApp.",
    privacy: "Data Anda hanya kami gunakan untuk menjawab pertanyaan ini.",
    privacyLink: "Kebijakan privasi",
  },
} as const;

const field = "mt-2 w-full border border-stone-300 bg-white px-4 py-3 text-base text-stone-950 outline-none focus:border-stone-950 focus:ring-2 focus:ring-[#fcc000]";

export function InternationalInquiryForm({ tour, language = "en", country = "" }: { tour: string; language?: keyof typeof labels; country?: string }) {
  const t = labels[language];
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!values.name.trim() || !values.country.trim() || !values.email.trim() || !values.phone.trim()) {
      setStatus("error");
      setError(t.missing);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          country: values.country,
          website: values.website,
          message: [`Tour: ${tour}`, `Dates: ${values.dates || "not decided"}`, `Travellers: ${values.people || "not given"}`, values.message].filter(Boolean).join("\n"),
        }),
      });
      if (!response.ok) throw new Error();
      trackEvent("lead_submit", { form: "international", destination: tour });
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setError(t.failed);
    }
  }

  return (
    <form id="inquiry" onSubmit={handleSubmit} noValidate className="scroll-mt-24 rounded-2xl border border-stone-200 bg-[#fbf9f4] p-6 sm:p-8">
      <h2>{t.heading}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-stone-800">{t.name}<input name="name" autoComplete="name" maxLength={100} required className={field} /></label>
        <label className="block text-sm font-semibold text-stone-800">{t.country}<input name="country" autoComplete="country-name" maxLength={60} defaultValue={country} required className={field} /></label>
        <label className="block text-sm font-semibold text-stone-800">{t.email}<input name="email" type="email" autoComplete="email" required className={field} /></label>
        <label className="block text-sm font-semibold text-stone-800">{t.phone}<input name="phone" type="tel" autoComplete="tel" required className={field} /></label>
        <label className="block text-sm font-semibold text-stone-800">{t.dates}<input name="dates" maxLength={80} className={field} /></label>
        <label className="block text-sm font-semibold text-stone-800">{t.people}<input name="people" type="number" min={1} max={200} className={field} /></label>
        <label className="block text-sm font-semibold text-stone-800 sm:col-span-2">{t.message}<textarea name="message" rows={4} maxLength={2000} className={field} /></label>
      </div>
      <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === "sending"} className="site-button-primary mt-5 disabled:opacity-60">{status === "sending" ? t.sending : t.send}</button>
      <div aria-live="polite">
        {status === "success" ? <p className="mt-4 text-base font-semibold text-green-800">{t.success}</p> : null}
        {status === "error" ? <p className="mt-4 text-base font-semibold text-red-700">{error}</p> : null}
      </div>
      <p className="mt-4 text-sm text-stone-600">{t.privacy} <Link href="/privacy-policy" className="underline underline-offset-2">{t.privacyLink}</Link></p>
    </form>
  );
}

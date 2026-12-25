import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { InternationalInquiryForm } from "@/components/international-inquiry-form";
import { PageShell } from "@/components/page-shell";
import { bahasaPageApproved, internationalLanguages, internationalPaths, visaPortal } from "@/lib/data/international";
import { defaultSocialImage, pageTitle } from "@/lib/seo/page-metadata";
import { absoluteUrl, whatsappUrl } from "@/lib/site";

// Draft text. A native speaker must review it before bahasaPageApproved is set to true.
const title = "Wisata Pakistan dari Indonesia";
const description = "Paket wisata privat ke Pakistan dari Indonesia: Hunza saat bunga mekar, Skardu, visa online, makanan halal, dan penawaran harga dalam USD.";

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  robots: bahasaPageApproved ? undefined : { index: false, follow: false },
  alternates: { canonical: internationalPaths.id, languages: internationalLanguages },
  openGraph: { title, description, url: absoluteUrl(internationalPaths.id), locale: "id_ID", images: [defaultSocialImage] },
};

const sections = [
  {
    heading: "Pilihan perjalanan",
    list: [
      "Hunza saat bunga mekar: biasanya pertengahan Maret sampai pertengahan April",
      "Skardu dan Deosai: Juni sampai September, untuk danau dan padang bunga",
      "Hunza musim gugur: Oktober, saat daun berubah menjadi kuning",
    ],
  },
  {
    heading: "Visa Pakistan",
    text: "Indonesia termasuk negara yang dapat mengajukan visa secara online. Dokumen utama untuk visa turis adalah foto, paspor, dan bukti pemesanan hotel. Situs resmi mencantumkan waktu proses 7 sampai 10 hari kerja. Keputusan visa sepenuhnya di tangan Pemerintah Pakistan, jadi tunggu visa terbit sebelum membeli tiket yang tidak bisa diubah.",
  },
  {
    heading: "Makanan halal dan salat",
    text: "Mayoritas penduduk Pakistan beragama Islam, sehingga makanan halal mudah ditemukan. Sopir dapat berhenti untuk waktu salat. Beri tahu kami jika ada anak atau orang tua yang tidak makan pedas.",
  },
  {
    heading: "Keamanan",
    text: "Baca imbauan perjalanan dari Kementerian Luar Negeri RI sebelum memesan dan sekali lagi sebelum berangkat. Kondisi berbeda di setiap wilayah. Jalan pegunungan juga dapat ditutup karena longsor, hujan, atau salju, sehingga rencana bisa berubah.",
  },
  {
    heading: "Harga dan pembayaran",
    text: "Harga kami berikan dalam USD sesuai tanggal, jumlah peserta, dan pilihan hotel. Penawaran tertulis menjelaskan apa saja yang termasuk, uang muka, cara pembayaran, penjemputan di bandara, dan ketentuan pembatalan.",
  },
];

export default function IndonesianPage() {
  return (
    <PageShell wide>
      <div lang="id" className="mx-auto max-w-6xl pt-6">
        <section className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100">
            <Image src="/images/northern-air-tours/skardu-hunza-8-days.webp" alt="Puncak Passu Cones di Hunza Atas" fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h1>Wisata Pakistan dari Indonesia</h1>
            <p className="mt-4 text-base text-stone-700">
              Hodophile Adventures Pakistan adalah operator wisata berlisensi di Karachi. Kami menyusun perjalanan privat ke Hunza, Skardu, Swat, Islamabad, dan Lahore untuk keluarga, teman, dan rombongan.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#inquiry" className="site-button-primary">Minta penawaran</a>
              <a href={whatsappUrl("Halo Hodophile Adventures Pakistan, saya ingin bertanya tentang wisata Pakistan dari Indonesia.")} target="_blank" rel="noopener noreferrer" className="site-button-secondary">WhatsApp</a>
            </div>
            <Link href={internationalPaths.en} hrefLang="en" lang="en" className="site-text-link mt-5 inline-block">Read in English</Link>
          </div>
        </section>

        <div className="max-w-4xl">
          {sections.map((section) => (
            <section key={section.heading} className="site-section-gap">
              <h2>{section.heading}</h2>
              {section.text ? <p className="mt-3 text-base text-stone-700">{section.text}</p> : null}
              {section.list ? <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-stone-700">{section.list.map((item) => <li key={item}>{item}</li>)}</ul> : null}
              {section.heading === "Visa Pakistan" ? <a href={visaPortal} target="_blank" rel="noopener noreferrer" className="site-text-link mt-4 inline-block">Buka situs visa resmi</a> : null}
            </section>
          ))}
          <div className="site-section-gap"><InternationalInquiryForm tour="Pakistan trip from Indonesia (Bahasa page)" language="id" country="Indonesia" /></div>
        </div>
      </div>
    </PageShell>
  );
}

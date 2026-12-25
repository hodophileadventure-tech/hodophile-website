import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { InternationalInquiryForm } from "@/components/international-inquiry-form";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/page-shell";
import { bahasaPageApproved, internationalLanguages, internationalPaths, visaPortal } from "@/lib/data/international";
import { breadcrumbData, tripSchema } from "@/lib/seo/breadcrumbs";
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

const heroImage = "/images/northern-air-tours/skardu-hunza-8-days.webp";

// Same terms as internationalTourFacts. Keep both in step when prices or terms change.
const tourFacts = [
  ["Harga", "Sesuai permintaan, dalam dolar AS. Kirim formulir dengan jumlah peserta dan pilihan hotel, lalu kami akan membalas dengan harga tertulis."],
  ["Tanggal", "Sesuai permintaan. Pilih tanggal Anda sendiri, lalu kami akan memastikan kondisi jalan serta ketersediaan penerbangan dan hotel."],
  ["Isi penawaran", "Hotel, makan, kendaraan, pemandu, tiket masuk, dan penerbangan domestik, masing-masing dengan keterangan termasuk atau tidak termasuk."],
  ["Uang muka", "Perjalanan grup memerlukan pembayaran 50% di muka, sedangkan perjalanan privat 100%. Cara pembayaran dan batas waktunya tercantum dalam penawaran Anda."],
  ["Pengembalian dana", "Ketentuannya dikirim bersama penawaran dan ditulis dalam konfirmasi pemesanan. Mohon dibaca sebelum membayar."],
  ["Penjemputan di bandara", "Kirimkan nomor penerbangan Anda. Titik jemput, kontak pengemudi, dan biaya jika ada akan dipastikan dalam penawaran."],
] as const;

const faqs = [
  { question: "Apakah WNI perlu visa untuk ke Pakistan?", answer: "Ajukan visa secara online lewat situs resmi Pakistan Online Visa System sebelum berangkat. Indonesia termasuk dalam daftar negara yang memenuhi syarat. Biaya dan ketentuan terbaru tercantum di situs tersebut." },
  { question: "Berapa hari yang dibutuhkan?", answer: "Siapkan minimal delapan hari di Pakistan untuk Hunza atau Skardu, di luar waktu penerbangan internasional. Dengan sepuluh hari atau lebih, Anda bisa mengunjungi keduanya tanpa terburu-buru." },
  { question: "Bisakah umrah digabung dengan wisata Pakistan?", answer: "Tanyakan kepada kami tentang tanggal dan penerbangan untuk keduanya. Visa umrah dan visa Pakistan diajukan secara terpisah." },
  { question: "Apakah harganya per orang atau per rombongan?", answer: "Penawaran Anda mencantumkan keduanya dalam dolar AS, beserta apa saja yang termasuk dan tidak termasuk." },
];

const sections: { heading: string; text?: string; list?: string[] }[] = [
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
    heading: "Info praktis untuk wisatawan Indonesia",
    list: [
      "Waktu Pakistan dua jam lebih lambat dari WIB",
      "Colokan dua pin tipe C cocok untuk banyak stopkontak, tetapi sebagian memerlukan tipe D yang lebih besar, jadi bawalah adaptor",
      "Sebagian besar perjalanan memerlukan penerbangan transit. Bandingkan total waktu tempuh, bukan hanya harga tiket",
      "Beli kartu SIM lokal saat tiba, dan perkirakan sinyal lemah di beberapa lembah",
    ],
  },
  {
    heading: "Gunung di sini berbeda",
    text: "Meskipun Anda pernah mendaki Rinjani atau Semeru, Karakoram tetap akan membuat Anda terkesan. Kota Skardu berada di ketinggian sekitar 2.200 meter dan Deosai di atas 4.000 meter, jadi kami menyiapkan hari-hari yang santai dan banyak air minum. Anda tidak harus terbiasa mendaki. Sebagian besar pemandangan terbaik di rute kami bisa dicapai dengan berjalan kaki sebentar dari jalan.",
  },
  {
    heading: "Makanan halal dan salat",
    text: "Mayoritas penduduk Pakistan beragama Islam, sehingga makanan halal mudah ditemukan. Sopir dapat berhenti untuk waktu salat. Beri tahu kami jika ada anak atau orang tua yang tidak makan pedas.",
  },
  {
    heading: "Keamanan",
    text: "Baca imbauan perjalanan dari Kementerian Luar Negeri RI sebelum memesan dan sekali lagi sebelum berangkat. Kondisi berbeda di setiap wilayah. Jalan pegunungan juga dapat ditutup karena longsor, hujan, atau salju, sehingga rencana bisa berubah.",
  },
];

export default function IndonesianPage() {
  return (
    <PageShell wide>
      <JsonLd
        data={[
          breadcrumbData([[title, internationalPaths.id]]),
          tripSchema({ name: title, description, path: internationalPaths.id, image: heroImage }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "id",
            mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
          },
        ]}
      />
      <div lang="id" className="mx-auto max-w-6xl pt-6">
        <section className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100">
            <Image src={heroImage} alt="Puncak Passu Cones di Hunza Atas" fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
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

        <section className="site-section-gap max-w-4xl">
          <h2>Harga, tanggal, dan ketentuan pemesanan</h2>
          <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
            {tourFacts.map(([term, text]) => (
              <div key={term} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                <dt className="text-base font-bold text-stone-950">{term}</dt>
                <dd className="text-base text-stone-700">{text}</dd>
              </div>
            ))}
          </dl>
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
          <section className="site-section-gap">
            <h2>Pertanyaan umum</h2>
            <div className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary className="cursor-pointer py-4 text-base font-semibold text-stone-950">{faq.question}</summary>
                  <p className="pb-5 text-base text-stone-700">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="site-section-gap"><InternationalInquiryForm tour="Pakistan trip from Indonesia (Bahasa page)" language="id" country="Indonesia" /></div>
        </div>
      </div>
    </PageShell>
  );
}

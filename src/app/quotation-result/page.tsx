import { Suspense } from "react";
import type { Metadata } from "next";
import { pageTitle as brandedTitle } from "@/lib/seo/page-metadata";
import { QuotationResultContent } from "@/components/quotation-result-content";

export const metadata: Metadata = {
  title: brandedTitle("Quotation Result"),
  robots: { index: false, follow: false },
};

export default function QuotationResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100 flex items-center justify-center"><div className="text-stone-600">Loading quotation...</div></div>}>
      <QuotationResultContent />
    </Suspense>
  );
}

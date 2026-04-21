import type { Metadata } from "next";
import { SiteNav } from "@/components/layout/SiteNav";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { RelevanceCriteria } from "@/components/sales/RelevanceCriteria";
import { QuoteSheet } from "@/components/sales/QuoteSheet";
import { sales } from "@/content/sales";

export const metadata: Metadata = {
  title: "For Sales & Vendors",
  description:
    "If you want time on my calendar to pitch a product or service, here's how that works.",
};

export default function SalesPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6">
        <PageHeader
          tag="For Sales & Vendors"
          title={sales.headline}
          subtitle={undefined}
        />

        <section className="mb-10">
          <p className="text-sm text-[--color-muted] leading-relaxed">
            {sales.preamble}
          </p>
        </section>

        <RelevanceCriteria criteria={sales.relevanceCriteria} />

        <QuoteSheet rates={sales.meetingRates} paymentNote={sales.paymentNote} />

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
            Not Sure?
          </h2>
          <div className="border border-[--color-border] rounded-lg px-5 py-4">
            <p className="text-sm text-[--color-muted] leading-relaxed">
              {sales.contactFallback}
            </p>
          </div>
        </section>
      </main>
      <Footer lastUpdated={sales.lastUpdated} />
    </>
  );
}

import type { Metadata } from "next";
import { SiteNav } from "@/components/layout/SiteNav";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { events } from "@/content/events";

export const metadata: Metadata = {
  title: "For Event Organizers",
  description:
    "How I think about conference invitations, speaking requests, and industry events.",
};

export default function EventsPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6">
        <PageHeader
          tag="For Event Organizers"
          title={events.headline}
        />

        <section className="mb-10">
          <p className="text-sm text-[--color-muted] leading-relaxed">
            {events.preamble}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
            What Clears the Bar
          </h2>
          <div className="space-y-4">
            {events.criteria.map((criterion) => (
              <div
                key={criterion.label}
                className="border border-[--color-border] rounded-lg px-5 py-4"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-stone-400 shrink-0">→</span>
                  <div>
                    <p className="text-sm font-semibold text-[--color-foreground] mb-1">
                      {criterion.label}
                    </p>
                    <p className="text-sm text-[--color-muted] leading-relaxed">
                      {criterion.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
            Speaking
          </h2>
          <div className="border border-[--color-border] rounded-lg px-5 py-4">
            <p className="text-sm text-[--color-muted] leading-relaxed">
              {events.speakingNote}
            </p>
          </div>
        </section>

        <section className="mb-10">
          <div className="bg-stone-100 border border-stone-200 rounded-xl px-6 py-5">
            <p className="text-sm font-semibold text-stone-700 mb-1">How to reach out</p>
            <p className="text-sm text-stone-600 leading-relaxed">{events.contactNote}</p>
          </div>
        </section>
      </main>
      <Footer lastUpdated={events.lastUpdated} />
    </>
  );
}

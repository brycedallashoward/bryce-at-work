import type { Metadata } from "next";
import { SiteNav } from "@/components/layout/SiteNav";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/layout/PageHeader";
import { CompensationBlock } from "@/components/recruiter/CompensationBlock";
import { VestingTimeline } from "@/components/recruiter/VestingTimeline";
import { LeaveConditions } from "@/components/recruiter/LeaveConditions";
import { recruiter } from "@/content/recruiter";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "For Recruiters",
  description: `Everything a recruiter needs to know about ${site.ownerName}'s current situation before reaching out.`,
};

export default function RecruitersPage() {
  const { currentRole, compensation, vestingTimeline, situationNarrative, leaveConditions, openToConversation } = recruiter;

  return (
    <>
      <SiteNav />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6">
        <PageHeader
          tag="For Recruiters"
          title="Here's exactly where I stand."
          subtitle="I believe in radical transparency with recruiters. Everything you need to know is on this page. Read it before reaching out."
        />

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
            Current Role
          </h2>
          <div className="border border-[--color-border] rounded-lg px-5 py-4">
            <p className="text-base font-semibold text-[--color-foreground]">{currentRole.title}</p>
            <p className="text-sm text-[--color-muted] mt-0.5">{currentRole.company}</p>
          </div>
        </section>

        <CompensationBlock comp={compensation} />

        <section className="mb-10">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
            The Situation
          </h2>
          <div className="prose prose-stone max-w-none">
            {situationNarrative.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-sm text-[--color-muted] leading-relaxed mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <VestingTimeline events={vestingTimeline} />

        <LeaveConditions conditions={leaveConditions} />

        <section className="mb-10">
          <div
            className={`rounded-xl px-6 py-5 border ${
              openToConversation
                ? "bg-emerald-50 border-emerald-200"
                : "bg-stone-100 border-stone-200"
            }`}
          >
            {openToConversation ? (
              <>
                <p className="text-sm font-semibold text-emerald-900 mb-1">
                  I&apos;m open to exploratory conversations.
                </p>
                <p className="text-sm text-emerald-800 leading-relaxed">
                  If your opportunity clears everything above, I&apos;m willing to talk. Reach out on LinkedIn with a specific role, not a generic message asking if I&apos;m open to opportunities.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-stone-700 mb-1">
                  I&apos;m not actively looking right now.
                </p>
                <p className="text-sm text-stone-600 leading-relaxed">
                  The conditions above would need to be clearly met before I&apos;d consider a conversation. If you believe they are, feel free to reach out on LinkedIn — but be specific. Generic &quot;open to opportunities?&quot; messages don&apos;t get responses.
                </p>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer lastUpdated={recruiter.lastUpdated} />
    </>
  );
}

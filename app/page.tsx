import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/layout/SiteNav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Read This First",
};

const routes = [
  {
    href: "/recruiters",
    tag: "For Recruiters",
    title: "You're considering pitching me a role.",
    description:
      "I'm transparent about where I stand, what I make, and what it would actually take. Read this before reaching out.",
    cta: "See the recruiter page →",
  },
  {
    href: "/sales",
    tag: "For Sales & Vendors",
    title: "You want to sell me something.",
    description:
      "SDR sequences, platform demos, UGC agencies, sponsorship pitches — if you want time on my calendar, there's a rate card.",
    cta: "See the rate card →",
  },
  {
    href: "/events",
    tag: "For Event Organizers",
    title: "You're inviting me to something.",
    description:
      "Conferences, dinners, webinars, speaking requests. My default is no — but here's what clears the bar.",
    cta: "See the criteria →",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-16">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-3">
            {site.ownerName} — {site.ownerTitle}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight leading-snug mb-4">
            If someone sent you this link, read it first.
          </h1>
          <p className="text-lg text-[--color-muted] leading-relaxed max-w-xl">
            I get a lot of cold outreach. Instead of ignoring it or responding
            inconsistently, I&apos;ve written down exactly where I stand for
            the most common scenarios. Pick the one that describes you.
          </p>
        </div>

        <div className="space-y-4">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="block border border-[--color-border] rounded-xl px-6 py-6 hover:border-stone-400 hover:bg-stone-50 transition-all group"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-2">
                {route.tag}
              </p>
              <p className="text-base font-semibold text-[--color-foreground] mb-2">
                {route.title}
              </p>
              <p className="text-sm text-[--color-muted] leading-relaxed mb-4">
                {route.description}
              </p>
              <p className="text-sm font-medium text-[--color-foreground] group-hover:underline">
                {route.cta}
              </p>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}

"use client";

import { VestingEvent } from "@/content/recruiter";
import { daysUntil, isPast } from "@/lib/dates";
import { formatDate } from "@/lib/formatting";

export function VestingTimeline({ events }: { events: VestingEvent[] }) {
  return (
    <section className="mb-10">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
        Financial Event Timeline
      </h2>
      <div className="relative pl-6 border-l-2 border-[--color-border] space-y-8">
        {events.map((event) => {
          const days = daysUntil(event.date);
          const past = isPast(event.date);

          return (
            <div key={event.date} className="relative">
              <div
                className={`absolute -left-[25px] w-3 h-3 rounded-full border-2 ${
                  past
                    ? "bg-stone-400 border-stone-400"
                    : "bg-amber-400 border-amber-400"
                }`}
              />
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                  <span className="text-sm font-semibold text-[--color-foreground]">
                    {event.label}
                  </span>
                  <span className="text-xs text-[--color-muted]">
                    {formatDate(event.date)}
                  </span>
                  {!past && (
                    <span className="text-xs font-medium bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      {days === 0 ? "Today" : `${days} days away`}
                    </span>
                  )}
                  {past && (
                    <span className="text-xs text-[--color-muted] italic">Past</span>
                  )}
                </div>
                <p className="text-sm text-[--color-muted] leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import { LeaveCondition } from "@/content/recruiter";

export function LeaveConditions({ conditions }: { conditions: LeaveCondition[] }) {
  return (
    <section className="mb-10">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
        What It Would Take
      </h2>
      <p className="text-sm text-[--color-muted] mb-5 leading-relaxed">
        Every item below needs to be true for a conversation to be worth having. These aren&apos;t negotiating positions — they&apos;re filters.
      </p>
      <div className="space-y-4">
        {conditions.map((condition) => (
          <div
            key={condition.category}
            className="border border-[--color-border] rounded-lg px-5 py-4"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-amber-500 shrink-0">✦</span>
              <div>
                <p className="text-sm font-semibold text-[--color-foreground] mb-1">
                  {condition.category}
                </p>
                <p className="text-sm text-[--color-muted] leading-relaxed">
                  {condition.requirement}
                </p>
                {condition.notes && (
                  <p className="mt-2 text-xs text-[--color-muted] italic leading-relaxed border-l-2 border-[--color-border] pl-3">
                    {condition.notes}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

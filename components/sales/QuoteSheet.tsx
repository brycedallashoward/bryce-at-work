import { MeetingRate } from "@/content/sales";
import { formatCurrency } from "@/lib/formatting";

export function QuoteSheet({
  rates,
  paymentNote,
}: {
  rates: MeetingRate[];
  paymentNote: string;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
        Rate Card
      </h2>
      <div className="space-y-4 mb-6">
        {rates.map((rate) => (
          <div
            key={rate.type}
            className="border border-[--color-border] rounded-lg overflow-hidden"
          >
            <div className="px-5 py-4 bg-stone-50 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[--color-foreground]">{rate.type}</p>
                <p className="text-xs text-[--color-muted] mt-0.5">{rate.durationMinutes} minutes</p>
              </div>
              <p className="text-xl font-semibold text-[--color-foreground]">
                {formatCurrency(rate.rate)}
              </p>
            </div>
            <div className="px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-2">
                What&apos;s included
              </p>
              <ul className="space-y-1.5">
                {rate.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[--color-muted]">
                    <span className="mt-1 shrink-0 text-stone-400">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-lg px-5 py-4">
        <p className="text-sm text-amber-900 leading-relaxed">{paymentNote}</p>
      </div>
    </section>
  );
}

import { RecruiterContent } from "@/content/recruiter";
import { formatCurrency, formatMonthYear, formatPercent } from "@/lib/formatting";

export function CompensationBlock({ comp }: { comp: RecruiterContent["compensation"] }) {
  const bonusMax = Math.round(comp.baseSalary * (comp.bonusPercent / 100));
  const totalMax = comp.baseSalary + bonusMax;

  return (
    <section className="mb-10">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
        Current Compensation
      </h2>
      <div className="border border-[--color-border] rounded-lg overflow-hidden">
        <div className="divide-y divide-[--color-border]">
          <CompRow
            label="Base Salary"
            value={formatCurrency(comp.baseSalary)}
            note="Annual, paid bi-weekly"
          />
          <CompRow
            label="Target Bonus"
            value={`Up to ${formatPercent(comp.bonusPercent)}`}
            note={`Up to ${formatCurrency(bonusMax)}, paid ${formatMonthYear(comp.bonusPayoutDate)}`}
          />
          <CompRow
            label="Equity"
            value="Stock Options"
            note={comp.equityDescription}
          />
          <div className="px-5 py-4 bg-stone-50 flex items-center justify-between">
            <span className="text-sm font-semibold text-[--color-foreground]">
              Total Max Cash (Year 1)
            </span>
            <span className="text-sm font-semibold text-[--color-foreground]">
              {formatCurrency(totalMax)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompRow({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-[--color-foreground]">{label}</span>
        <span className="text-sm font-semibold text-[--color-foreground]">{value}</span>
      </div>
      <p className="text-xs text-[--color-muted]">{note}</p>
    </div>
  );
}

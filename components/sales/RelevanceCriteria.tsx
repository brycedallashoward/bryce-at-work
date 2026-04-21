import { RelevanceCriterion } from "@/content/sales";

export function RelevanceCriteria({ criteria }: { criteria: RelevanceCriterion[] }) {
  const required = criteria.filter((c) => c.required);
  const nice = criteria.filter((c) => !c.required);

  return (
    <section className="mb-10">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-4">
        Is This Page Even for You?
      </h2>
      <p className="text-sm text-[--color-muted] mb-5 leading-relaxed">
        Hard requirements first. If you don&apos;t clear these, stop reading.
      </p>
      <div className="space-y-3 mb-6">
        {required.map((c) => (
          <CriterionRow key={c.label} criterion={c} type="required" />
        ))}
      </div>
      {nice.length > 0 && (
        <>
          <p className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-3">
            Context that matters
          </p>
          <div className="space-y-3">
            {nice.map((c) => (
              <CriterionRow key={c.label} criterion={c} type="context" />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function CriterionRow({
  criterion,
  type,
}: {
  criterion: RelevanceCriterion;
  type: "required" | "context";
}) {
  return (
    <div className="flex items-start gap-3 border border-[--color-border] rounded-lg px-5 py-4">
      <span className={`mt-0.5 shrink-0 text-sm ${type === "required" ? "text-red-500" : "text-stone-400"}`}>
        {type === "required" ? "✕" : "→"}
      </span>
      <div>
        <p className="text-sm font-semibold text-[--color-foreground] mb-1">{criterion.label}</p>
        <p className="text-sm text-[--color-muted] leading-relaxed">{criterion.description}</p>
      </div>
    </div>
  );
}

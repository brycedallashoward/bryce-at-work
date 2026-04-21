export function PageHeader({
  title,
  subtitle,
  tag,
}: {
  title: string;
  subtitle?: string;
  tag?: string;
}) {
  return (
    <div className="mb-12 pt-12">
      {tag && (
        <p className="text-xs font-semibold uppercase tracking-widest text-[--color-muted] mb-3">
          {tag}
        </p>
      )}
      <h1 className="text-3xl font-semibold tracking-tight text-[--color-foreground] leading-snug">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3 text-lg text-[--color-muted] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

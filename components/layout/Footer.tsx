import { site } from "@/content/site";

export function Footer({ lastUpdated }: { lastUpdated: string }) {
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(lastUpdated));

  return (
    <footer className="mt-20 border-t border-[--color-border]">
      <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[--color-muted]">
        <span>Last updated {formatted}</span>
        <a
          href={site.linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[--color-foreground] transition-colors"
        >
          LinkedIn →
        </a>
      </div>
    </footer>
  );
}

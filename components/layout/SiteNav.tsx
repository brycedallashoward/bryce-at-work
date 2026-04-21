import Link from "next/link";
import { site } from "@/content/site";

export function SiteNav() {
  return (
    <nav className="border-b border-[--color-border] bg-[--color-background]">
      <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[--color-foreground] hover:opacity-70 transition-opacity"
        >
          {site.ownerName}
        </Link>
        <div className="flex gap-6 text-sm text-[--color-muted]">
          <Link href="/recruiters" className="hover:text-[--color-foreground] transition-colors">
            Recruiters
          </Link>
          <Link href="/sales" className="hover:text-[--color-foreground] transition-colors">
            Sales
          </Link>
          <Link href="/events" className="hover:text-[--color-foreground] transition-colors">
            Events
          </Link>
        </div>
      </div>
    </nav>
  );
}

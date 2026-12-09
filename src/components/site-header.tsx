import { Link } from "@tanstack/react-router";

import { BrandMark } from "@/components/brand-mark";
import { AuditLink } from "@/components/cta-link";
import { SITE } from "@/lib/site";

const nav = [
  { label: "Solutions", hash: "solutions" },
  { label: "Specialities", hash: "specialities" },
  { label: "Approach", hash: "approach" },
  { label: "Why Us", hash: "why" },
  { label: "FAQs", hash: "faqs" },
] as const;

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5 lg:px-8">
      <div className="mx-auto grid min-h-14 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full border border-foreground/10 bg-background px-3 py-1.5 shadow-soft sm:px-5 xl:flex xl:justify-between lg:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <BrandMark variant="outline" className="size-8 shrink-0 sm:size-9" />
          <span className="font-display text-base font-extrabold leading-tight tracking-tight text-primary sm:text-xl xl:whitespace-nowrap xl:text-2xl">
            {SITE.name}
          </span>
        </Link>
        <nav aria-label="Main" className="hidden shrink-0 items-center gap-5 xl:flex 2xl:gap-7">
          {nav.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="whitespace-nowrap text-xs font-medium text-foreground/75 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3 xl:gap-5">
          <a
            href={SITE.phoneHref}
            className="hidden text-xs font-medium text-primary transition-colors hover:text-foreground md:inline-flex"
          >
            {SITE.phoneDisplay}
          </a>
          <AuditLink variant="aqua" className="px-4 py-2 text-xs sm:px-5 [&_svg]:rotate-45">
            Free Audit
          </AuditLink>
        </div>
      </div>
    </header>
  );
}

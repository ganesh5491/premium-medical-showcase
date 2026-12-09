import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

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
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid min-h-18 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-5 xl:flex xl:justify-between lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <BrandMark className="shrink-0" />
          <span className="font-display text-base leading-tight text-foreground sm:text-xl xl:whitespace-nowrap xl:text-2xl">
            {SITE.name}
          </span>
        </Link>
        <nav aria-label="Main" className="hidden shrink-0 items-center gap-6 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="whitespace-nowrap text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SITE.phoneHref}
            className="hidden items-center gap-2 text-sm font-bold text-foreground md:inline-flex"
          >
            <Phone className="size-4 text-primary" />
            {SITE.phoneDisplay}
          </a>
          <AuditLink variant="primary" className="px-4 py-2.5 sm:px-5">
            Free Audit
          </AuditLink>
        </div>
      </div>
    </header>
  );
}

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
    <header className="absolute inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5 lg:px-8">
      <div className="mx-auto grid min-h-16 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full border border-foreground/10 bg-background/95 px-3 py-2 shadow-soft backdrop-blur-md sm:px-5 xl:flex xl:justify-between lg:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <BrandMark className="size-8 shrink-0 sm:size-9" />
          <span className="font-display text-base leading-tight text-primary sm:text-xl xl:whitespace-nowrap xl:text-2xl">
            {SITE.name}
          </span>
        </Link>
        <nav aria-label="Main" className="hidden shrink-0 items-center gap-5 xl:flex 2xl:gap-7">
          {nav.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="whitespace-nowrap text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3 xl:gap-5">
          <a
            href={SITE.phoneHref}
            className="hidden items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-foreground md:inline-flex"
          >
            <Phone className="size-4" />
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

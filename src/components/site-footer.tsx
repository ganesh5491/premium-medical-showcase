import { Link } from "@tanstack/react-router";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[5fr_4fr_3fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-display text-3xl leading-none">{SITE.name}</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-foreground/70">
            Healthcare digital growth partner. Strategic healthcare marketing, technology and
            measurable growth for hospitals and clinics.
          </p>
        </div>
        <div>
          <p className="eyebrow text-mint">Contact</p>
          <ul className="mt-5 space-y-3.5 text-sm text-ink-foreground/85">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-mint" />
              <a href={SITE.phoneHref} className="hover:underline">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-mint" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:underline">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Globe className="mt-0.5 size-4 shrink-0 text-mint" />
              <a
                href={`https://${SITE.website}`}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {SITE.website}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-mint" />
              <span>{SITE.address}</span>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-mint">Legal</p>
          <ul className="mt-5 space-y-3.5 text-sm text-ink-foreground/85">
            <li>
              <Link to="/privacy-policy" className="hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="hover:underline">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link to="/cookie-policy" className="hover:underline">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-ink-foreground/55 lg:px-8">
          © {SITE.name} Pvt Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/site";

export type LegalBlock =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { links: { label: string; href: string }[] };

export function LegalPage({
  title,
  effective,
  updated,
  blocks,
}: {
  title: string;
  effective: string;
  updated: string;
  blocks: LegalBlock[];
}) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <div className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-4xl px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-36">
            <p className="eyebrow text-mint">{SITE.name}</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.02] sm:text-7xl">{title}</h1>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div>
                <dt className="text-ink-foreground/60">Effective Date</dt>
                <dd className="font-bold">{effective}</dd>
              </div>
              <div>
                <dt className="text-ink-foreground/60">Last Updated</dt>
                <dd className="font-bold">{updated}</dd>
              </div>
            </dl>
          </div>
        </div>
        <article className="mx-auto max-w-3xl px-5 py-14 lg:px-8 lg:py-20">
          {blocks.map((block, i) => {
            if ("h2" in block) {
              return (
                <h2
                  key={i}
                  className="mt-14 border-t border-border pt-10 font-display text-3xl leading-tight text-foreground first:mt-0 first:border-0 first:pt-0 sm:text-4xl"
                >
                  {block.h2}
                </h2>
              );
            }
            if ("h3" in block) {
              return (
                <h3 key={i} className="mt-8 text-lg font-extrabold text-foreground">
                  {block.h3}
                </h3>
              );
            }
            if ("p" in block) {
              return (
                <p key={i} className="mt-4 leading-relaxed text-muted-foreground">
                  {block.p}
                </p>
              );
            }
            if ("ul" in block) {
              return (
                <ul key={i} className="mt-4 space-y-2.5">
                  {block.ul.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <ul key={i} className="mt-4 space-y-3">
                {block.links.map((link) => (
                  <li key={link.href} className="text-muted-foreground">
                    <span className="font-bold text-foreground">{link.label}:</span>{" "}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all text-primary underline underline-offset-4"
                    >
                      {link.href}
                    </a>
                  </li>
                ))}
              </ul>
            );
          })}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All colours, gradients, shadows and fonts are tokens in `src/styles.css` (ink / mint / ember / sand surfaces on top of the shadcn set); components never use raw colour utilities. Why: one place to restyle the brand.
- Page photos are Lovable CDN assets: only the `src/assets/*.asset.json` pointers are committed, imported and read via `.url`. Why: keeps binaries out of the repo.
- Contact details live only in `src/lib/site.ts`. Why: header, footer and policy pages must never disagree.
- The audit form's fields and allowed options live in `src/lib/audit-schema.ts`, shared by the form and `submitAuditRequest`; the server function inserts with the admin client and the `audit_requests` table has no public policies. Why: visitors may submit but never read enquiries.
- Legal pages are data (`LegalBlock[]`) rendered by `src/components/legal-page.tsx`; copy is kept verbatim from the client's document. Why: legal text must not be paraphrased.
- Every "audit" button uses `AuditLink` (`/#audit`). Why: one destination for all lead CTAs.
- Large page titles use the fluid title utilities in `src/styles.css`; full header navigation starts at `xl`. Why: bold titles and navigation stay balanced in smaller windows.

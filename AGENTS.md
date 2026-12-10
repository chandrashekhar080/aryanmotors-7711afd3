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

## Dealership architecture
- Use public query loaders for database-backed website content; product payloads resolve against demo defaults until owners replace them.
- Keep approved administrator roles in the protected role table; never automatically promote signups.
- Keep editable products, branches, opening slides, gallery and testimonials shared between storefront and admin deployments.
- Use image asset pointers for repository media; admin uploads go to site-media with admin write policies and public read access through the media endpoint so both deployments can show them.
- WhatsApp booking is a customer-initiated payment request, not an online payment confirmation.
- A separate admin build uses VITE_ADMIN_ONLY and the same Cloud configuration; domain binding alone must never be presented as separate deployment.

- Vercel hosting builds with NITRO_PRESET=vercel via vercel.json; never set a nitro preset in vite.config.ts, because Lovable publishing needs its own default.

- Store the public business profile with website_content so contact links, social QR codes and payment labels stay shared across both deployments; never display a made-up payment destination.
- site_visits counts public page views without storing visitor contact data; only verified admins can read counts.

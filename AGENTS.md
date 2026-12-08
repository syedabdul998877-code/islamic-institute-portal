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

- Site-wide header/footer live in src/components/site and wrap <Outlet /> in __root.tsx; why: one shared layout.
- Programme/post/value content lives in src/components/site/data.ts; why: one place to edit copy.

- Admin editor is generic: src/components/admin/ContentEditor.tsx renders any section of `defaults` in data.ts; add a field to defaults and it appears in the admin automatically. Why: owner must edit everything without code changes.
- Admin uploads go to the private `media` bucket and are stored as 10-year signed URLs (public buckets are blocked in this workspace).
- Admin login maps username to synthetic email `<username>@admin.loverofdeen.app`; sign-ups are disabled in auth config. Why: owner wants username-only login, no public accounts.

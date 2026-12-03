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

## Boss fight architecture
- Keep combat rules and timed action tokens in the pure TypeScript engine; the canvas draws mutable state while React receives HUD snapshots at most every 65ms to avoid per-frame rerenders.
- Keep all uploaded artwork in CDN asset pointers and preload trimmed, feet-anchored canvas sprites before gameplay so pose changes remain stable.
- Keep single-player lesson results device-local; no account, cross-device save, or existing coding-task service is present in this starter project.
- Use `/` and `/boss-fight` for the same arena, with `/path` as the local progress return screen; lesson entry checks completed tasks unless explicitly in practice mode.
- Preserve the URL-gated `?debug=1` panel and `window.__bossFight` simulation hook for deterministic browser checks; never expose the hook without that query flag.
- Use the existing supplied slam art for the missing roar and the supplied fierce strike art for the missing regenerated tail-whip; replace these registry entries when the actual missing images arrive.

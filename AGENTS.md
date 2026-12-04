# AGENTS.md — Arclight Task

- Stack: Astro 5 static, Tailwind CSS v4, TypeScript, local Three.js, and self-hosted Plus Jakarta Sans, Inter and JetBrains Mono. The light workbench uses `#F2F4EF`, `#FAFBF8` and `#3F6212`.
- Use `src/data/site.ts` for specifications, light controls, finish names, SKUs and mount pricing. Keep the overview and Editions selection compatible via the `finish` and `mount` query parameters.
- The viewer models the lamp exterior and approximates the emitted light. Keep its local photo fallback, keyboard controls, touch scroll handling and on-demand rendering. Color temperature and intensity change the actual scene light and emitter.
- Keep desktop and mobile layouts readable in both themes. Use `withBase(...)` for internal links and assets. Preserve `/`, `/engineering`, `/specs`, `/editions` and `/support`.
- Verify `npm run build`, a mounted build and the purchase configuration preview. The template has no live purchasing backend.

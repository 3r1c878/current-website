@AGENTS.md

# ericosborn.dev

Personal site of Eric Osborn. Astro (static output), TypeScript, Tailwind v4, deployed on Vercel.
Read SPEC.md before planning any feature. If a request conflicts with it, say so first.

## Rules
- Run `npx astro check` and `npm run build` before saying a task is done. Warnings about empty content collections are expected until there is content.
- Astro changes fast. Check the astro-docs MCP server before using content collections, images, fonts or config APIs.
- Use plain `.astro` components. Ask before adding a UI framework or any new dependency.
- Ship no client JavaScript unless the feature needs it.
- Design tokens live in `src/styles/global.css`. Don't hardcode colors in components. Every color needs a light and a dark value via `light-dark()`. Check changes in both modes.
- Posts, projects and news live in content collections, never hardcoded in pages.
- `FieldLines.astro` and `src/scripts/field-lines.ts` are parked on purpose while Eric decides on a background. Don't delete them.
- Keep `showTeaching` in `src/site.ts` false until Eric says otherwise.
- The repo is public. Don't commit anything private.
- Don't invent facts about Eric. Mark missing copy with a `TODO(eric)` comment.
- Do one SPEC.md milestone at a time, then stop for review. Don't commit or push unless asked.

# ericosborn.dev

Personal site built with Astro and Tailwind, deployed on Vercel.

```sh
npm install
npm run dev        # http://localhost:4321
npx astro check    # type check
npm run build      # production build in dist/
```

## Adding content

Copy `_template.md` in one of these folders, rename it and set `draft: false`:

- `src/content/projects/`: published at `/projects/<file-name>`
- `src/content/writing/`: published at `/writing/<file-name>`
- `src/content/news/`: short announcements, shown only in the homepage feed

Drafts are visible in `npm run dev` but not on the live site. The `sample-*.md` projects are drafts that show the layout, so delete them once you have real projects.

## Other settings

- Navigation, links and the hidden Teaching page: `src/site.ts`
- Colors, fonts and type sizes: `src/styles/global.css`
- Background paper: edit and run `node scripts/unit-distance-paper.mjs`, strength in `src/components/Paper.astro`, position per page with the `paper` prop of the layout
- Unused background animation, kept for later: `src/components/FieldLines.astro`

Fonts are Newsreader and Geist, both under the SIL Open Font License (see `src/assets/fonts/`).

# Spec: ericosborn.dev rebuild

## Goal
Replace the current site from scratch. Same domain, new design, fast on any laptop or phone.

## Design direction
- Feel: a two-tone apothecary label, in the spirit of Aesop's packaging. Thin rules, short factual text in columns, inverted panels, slightly rounded corners (`--radius-box`). Don't copy their logo or label text.
- Modes: light and dark, following the system until the visitor uses the toggle.
- Colors: cream (#ece6da) and warm charcoal (#1c1b19) swap roles between modes. One muted accent, lichen green.
- Type: Newsreader for headlines and article text, Geist for navigation, labels and short descriptions.
- Motion: on the homepage, scrolling moves "Eric" from the greeting into the header, while "Osborn" slides in from the left to meet it (`NameGlide.astro`). Besides that, only the paper moves, once, when changing pages.
- Tone: the maths stays in the background. Everything people read is plain, with no formulas.
- The contrasting panel holds one short line that says what is on the site, in Eric’s own relaxed voice. No numbers or counters.
- Projects are numbered by date, No. 1 is the oldest.
- Background: very faint "unit distance paper" (`scripts/unit-distance-paper.mjs`). A square grid, the old best guess for Erdős's 1946 problem, changes continuously into points of Z[ζ₁₂], where each point has more neighbors exactly one unit away. It nods to the May 2026 disproof but is an illustration, not the record construction. The whole site shares one sheet (`Paper.astro`): each page starts at its own offset and the sheet slides there after a click. Off on article and project pages.
- Avoid: gradients, shadows, glassmorphism, stock icons, all-caps labels.

## Pages
- Home: "Hi, I'm Eric" label, the three newest projects in boxes, then articles and news
- Projects (boxes), Writing, About
- Teaching: built but hidden (`showTeaching` in `src/site.ts`). Subject not known yet.

## Performance and accessibility
- Lighthouse 95+ on mobile in every category.
- All content readable with JavaScript off.
- Any animation respects `prefers-reduced-motion`.

## Open decisions
- [ ] First 2-3 feed items, so the homepage doesn't launch empty
- [ ] About text in Eric's own words

## Milestones
- [x] 1. Design tokens, fonts, base layout, header and footer
- [x] 2. Content collections and homepage feed
- [x] 3. Article and project page templates
- [x] 4. Label style, light and dark mode, project boxes
- [ ] 5. Real content: About text, first projects and articles
- [ ] 6. SEO: Open Graph images, sitemap, RSS
- [ ] 7. Performance and accessibility pass, then switch the domain

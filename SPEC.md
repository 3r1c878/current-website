# Spec: ericosborn.dev rebuild

## Goal
Replace the current site from scratch. Same domain, new design, fast on any laptop or phone.

## Design direction
- Feel: a two-tone apothecary label, in the spirit of Aesop's packaging. Thin rules, short factual text in columns, inverted panels, slightly rounded corners (`--radius-box`). Don't copy their logo or label text.
- Modes: light and dark, following the system until the visitor uses the toggle.
- Colors: cream (#ece6da) and warm charcoal (#1c1b19) swap roles between modes. One muted accent, lichen green.
- Type: Newsreader for headlines and article text, Geist for navigation, labels and short descriptions.
- Background: plain color for now.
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
- [ ] Background: plain, or a new idea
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

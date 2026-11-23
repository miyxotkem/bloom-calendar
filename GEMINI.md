# Bloom Calendar: rules for agents

Landing page for a recycled seed-paper calendar. Student project.

## Stack

- Plain HTML, CSS and JavaScript. No build step, no framework, no npm dependencies. Do not add any.
- Classic `<script>` tags only, no `type="module"`: the site must also work when `index.html` is opened directly from disk (`file://`).
- Entry points: `index.html`, `css/style.css`, `js/main.js`. Direction demos live in `demos/` and are not part of the site.
- Run locally: open `index.html`, or `npx serve .`.

## Design

- Colors come from the CSS variables in `css/style.css` (`--forest`, `--sage`, `--mint`, `--paper`, `--ink`, `--muted`, `--line`). Do not invent new colors.
- Fonts: Playfair Display for headings, Be Vietnam Pro for body text (Poppins has no Vietnamese glyphs). Both are already loaded.
- Single light theme by brand choice. Respect `prefers-reduced-motion`.
- The layout must work at 375px wide with no horizontal scroll.

## Language

- Text shown on the website is Vietnamese by default, with an EN toggle in the header. Vietnamese is written in `index.html`; English goes in the `data-en` (and `data-en-label`, `data-en-alt`) attribute of the same element. Strings built in JS live in the `T` object in `js/main.js`. Every new text needs both languages.
- Project docs (`TODO.md`, plans in `docs/`) are Vietnamese.
- Brand name is always written `BLOOM CALENDAR` / `Bloom Calendar`.

## Checking work

- There are no automated tests. Before every commit, open the page in a browser and check: no console errors, the existing interactions still work (calendar page turning, language toggle, life-cycle buttons, "Start your green journey", Buy now, back to top), and the 375px layout.
- If you could not run a browser check, say so in your final message instead of claiming it passed.

## Git

- Commit only the files your task touched, with a short imperative English message.
- Never add a `Co-Authored-By` trailer or any AI attribution to commits.
- Do not push.

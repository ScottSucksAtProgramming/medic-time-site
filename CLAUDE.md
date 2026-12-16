# Medic Time site

Landing site for the Medic Time iOS app, served at medictime.poweredbyghosts.com. Built with Astro 7, static output.

## Commands
- `npm run dev`: local server at http://localhost:4321/
- `npm run build`: static build into `dist/`
- `npm run todos`: builds, then lists every TODO a visitor would see. Must say "No TODOs left." before going public.

## How it's put together
- The site is built at the root (no base path). In templates, build links with `url()` from `src/lib.ts`. In Markdown, write links as `/...`.
- Page words live in Markdown: `src/content/pages/` (home, testers, privacy, support). Templates in `src/pages/` only arrange them.
- Updates: one file per post in `src/content/updates/<slug>.md` -> `/updates/<slug>/`. Front matter: title, date, summary (required), version, build, tags, draft.
- Site-wide settings (support email, public TestFlight link, App Store link, footer studio line): `src/site.config.ts`. The "Join the beta" button follows them: App Store link, else public TestFlight link, else the Testers page.
- Unfinished bits are marked `<span class="todo">TODO: ...</span>` and show highlighted.

## Design rules
- Every color is a token in `src/styles/global.css`, for light, dark and `data-theme`. Don't hard-code colors anywhere else. Colors come from the app icon: navy, blue, white, red as a sparing accent.
- Words live in the Markdown files; templates only lay them out. `src/sections.ts` splits a page at its `## ` headings, and the page template gives known sections their own layout by heading id (home: who-its-for, why-i-built-it, how-it-works, what-you-get). The Updates page shows the coming-next section from updates.md above the posts. A new or renamed section falls back to plain prose, so renaming a heading changes its layout.
- Home hero: the last two words of `headline` are drawn in blue. The phone shows `screenshot` when set, otherwise the made-up sample call in `src/components/TimelineCard.astro` (labelled as a sample, not the export format).
- Support FAQ: `### ` headings under `## FAQ` become the numbered topic chips; each bold question becomes an open/close item.
- Icons are line doodles drawn in `src/components/Icon.astro`. No image files for decoration.
- `public/icon.png` is the app icon (256px copy of the 1024px original in the Medic Time project assets). It is the favicon, the header logo and the logo on the share card.
- Link previews (texts, social posts) use `public/share-card.png` (1200x630) on every page. It's drawn from `share-card/card.html`; after changing that, the icon or the app screenshot, run `npm run share-card` (needs Google Chrome and `dwebp`).
- System fonts only. No third-party requests, analytics or trackers: the app's whole pitch is privacy.
- No client framework. The only JavaScript is the inline Copy button on the export sample; the page works without it (the button stays hidden, the text is selectable). The phone menu and FAQs use `<details>`. Respect reduced motion.
- Invite buttons (JoinButton, class `cta`) are amber with navy text so they stand out; other buttons stay blue. Red is for small doodles only.
- The hero phone is a CSS iPhone frame. A screenshot set in `screenshot:` keeps its own aspect ratio, so it is never cropped.
- The export sample lives in home.md frontmatter (`exportSample: |`, lines indented two spaces); its section shows only once it is set.

## Content rules
- Never put patient details in examples, screenshots or videos. Sample calls are made up.
- The Privacy page's full policy must match the published policy word for word. Update the date when it changes.

## Hosting
- GitHub Pages, deployed by `.github/workflows/deploy.yml` on push to `main`. In the repo's Settings > Pages, Source must be "GitHub Actions".
- The custom domain comes from `public/CNAME` (medictime.poweredbyghosts.com). The bare poweredbyghosts.com is not part of this site.
- DNS for poweredbyghosts.com is at DreamHost. pension.poweredbyghosts.com is a separate site there and must keep its own record.


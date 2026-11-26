# Medic Time site

The landing site for Medic Time, at medic-time.poweredbyghosts.com: home, Testers, Updates, Privacy and Support.

```
npm install
npm run dev      # http://localhost:4321/
npm run todos    # what's left before going public
```

Writing an update: copy `src/content/updates/beta-1-open-to-testers.md`, rename it, change the front matter and text. The file name becomes the address.

See CLAUDE.md for how the site is put together. Hosting: GitHub Pages, set up in `.github/workflows/deploy.yml`. To go live, follow GO-LIVE.md.

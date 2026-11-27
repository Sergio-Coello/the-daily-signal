# The Daily Signal

The Daily Signal is an editorial briefing for tech-curious university students who want to stay in the loop without spending hours researching the news.

The goal is a clear, source-grounded read across Markets, Crypto, and AI & World in about 10–15 minutes.

## Live site

Published with GitHub Pages: <https://sergio-coello.github.io/the-daily-signal/>

GitHub Pages serves the site from the root of the `main` branch. The custom domain `thedailysignal.live` is not currently connected to this Pages site.

## Preview locally (optional)

From the repository root, start a static server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. There is no build step or external runtime dependency.

## Publish an edition

1. Research and verify the stories using the standards in [EDITORIAL.md](./EDITORIAL.md).
2. Save the complete, self-contained HTML edition as `editions/the_daily_signal_YYYY-MM-DD.html`.
3. Add its date, headline, reading time, and relative file path to `DAILY_SIGNAL_EDITIONS` in [assets/editions.js](./assets/editions.js).
4. Verify the home page and archive links, then publish the changes to the `main` branch.

The home page and archive are populated from that list. With no verified issues published, they intentionally show an empty state rather than invented or placeholder news.

## Project files

- [index.html](./index.html) — homepage and product introduction
- [archive.html](./archive.html) — dated edition archive
- [editorial.html](./editorial.html) — reader-facing editorial standards
- [EDITORIAL.md](./EDITORIAL.md) — audience, editorial rules, and story structure
- [assets/site.css](./assets/site.css) — responsive visual design
- [assets/site.js](./assets/site.js) — renders the latest edition and archive entries
- [assets/editions.js](./assets/editions.js) — list of published editions
- [.github/ISSUE_TEMPLATE/reader-feedback.yml](./.github/ISSUE_TEMPLATE/reader-feedback.yml) — public reader-feedback form

The site is live, but no news editions, news ingestion, or automated generation have been added yet. Reader feedback is submitted as a public GitHub issue; submissions are visible to everyone.

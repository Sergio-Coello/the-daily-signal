# The Daily Signal

The Daily Signal is an editorial briefing for tech-curious university students who want to stay in the loop without spending hours researching the news.

The goal is a clear, source-grounded read across Markets, Crypto, and AI & World in about 10–15 minutes.

## Live site

Published with GitHub Pages: <https://sergio-coello.github.io/the-daily-signal/>

GitHub Pages serves the site from the root of the `main` branch. The custom domain `thedailysignal.live` is not currently connected to this Pages site.

## Daily publishing

Editions are currently researched and prepared manually. For each issue:

1. Select and verify recent stories using the standards in [EDITORIAL.md](./EDITORIAL.md).
2. Save the complete, self-contained HTML edition as `editions/the_daily_signal_YYYY-MM-DD.html`.
3. Add its date, headline, reading time, and relative file path to `DAILY_SIGNAL_EDITIONS` in [assets/editions.js](./assets/editions.js).
4. Check the source links, dates, and archive entry. Merge the changes into `main`; GitHub Pages then republishes the site.

The homepage and archive use that edition list. Do not add a story to the archive until its claims and sources have been checked.

There is no scheduled news collection or generation workflow yet. A future GitHub Actions schedule should create a draft and open a pull request for review rather than publishing an unchecked edition directly.

## Contributing

1. Fork the repository and create a branch for your change.
2. Add or update the self-contained edition and its entry in `assets/editions.js`.
3. Open a pull request targeting `main`. Include direct sources and publication dates for news claims.
4. The maintainer reviews accuracy, sourcing, and presentation, requests any changes, then approves and merges the pull request.

After merge, GitHub Pages automatically publishes the updated `main` branch. Contributors should not push directly to `main`.

## Project files

- [index.html](./index.html) — homepage and product introduction
- [archive.html](./archive.html) — dated edition archive
- [editorial.html](./editorial.html) — reader-facing editorial standards
- [EDITORIAL.md](./EDITORIAL.md) — audience, editorial rules, and story structure
- [assets/site.css](./assets/site.css) — responsive visual design
- [assets/site.js](./assets/site.js) — renders the latest edition and archive entries
- [assets/editions.js](./assets/editions.js) — list of published editions
- [editions/the_daily_signal_2026-11-27.html](./editions/the_daily_signal_2026-11-27.html) — November 27, 2026 briefing
- [.github/ISSUE_TEMPLATE/reader-feedback.yml](./.github/ISSUE_TEMPLATE/reader-feedback.yml) — public reader-feedback form

The site is live with one manually prepared edition. News ingestion and automated generation have not been added. Reader feedback is submitted as a public GitHub issue; submissions are visible to everyone.

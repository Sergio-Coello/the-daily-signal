# The Daily Signal

The Daily Signal is an editorial briefing for tech-curious university students who want to stay in the loop without spending hours researching the news.

The goal is a clear, source-grounded read across Markets, Crypto, and AI & World in about 10–15 minutes.

## Live site

Published with GitHub Pages: <https://sergio-coello.github.io/the-daily-signal/>

GitHub Pages serves the site from the root of the `main` branch. The custom domain `thedailysignal.live` is not currently connected to this Pages site.

## Daily draft and publishing

The **Daily edition draft** workflow runs every day at 06:00 UTC and can also be started manually from the GitHub Actions tab. It collects recent Google News RSS leads for Markets, Crypto, and AI & World, then asks GitHub Copilot CLI to prepare a candidate edition and open a **draft pull request**. The pull request is the review gate: nothing reaches the live site until an editor verifies the sources and merges it.

The workflow uses the repository's built-in `GITHUB_TOKEN` for Copilot CLI and the repository owner’s Copilot seat. It does not use a Gemini or other model-provider API key. Each run is capped at 30 Copilot AI credits, the minimum allowed by the CLI; this still counts against whatever Copilot usage or credits the owner’s plan provides. The workflow needs Actions enabled and a Copilot plan that permits Copilot CLI requests in Actions.

RSS items are discovery leads, not verified reporting. Copilot is instructed to use only the supplied summaries and links, avoid filling section quotas, and label uncertainty. An editor must open the original source links, check the claims and dates, and request changes or close the PR if the reporting does not support the draft. The site must never publish an unchecked AI draft.

When reviewing a draft PR:

1. Check every source link and publication date against the original reporting.
2. Remove unsupported claims, add stronger primary sources, or ask for a revised draft.
3. Check the mobile layout and the generated archive/homepage entry.
4. Mark the PR ready only after editorial review, then merge it to publish through GitHub Pages.

If the workflow does not open a PR, check the Actions run. It skips duplicate editions for the same Madrid calendar date, fails when all research feeds are unavailable, and can fail if the Copilot seat has no available AI credits.

## Manual publishing

For a manual edition:

1. Select and verify recent stories using the standards in [EDITORIAL.md](./EDITORIAL.md).
2. Save the complete, self-contained HTML edition as `editions/the_daily_signal_YYYY-MM-DD.html`.
3. Add its date, headline, reading time, and relative file path to `DAILY_SIGNAL_EDITIONS` in [assets/editions.js](./assets/editions.js).
4. Open a pull request. The **Validate editions** workflow checks that every archive entry has a valid date, a unique date, and a matching edition file.
5. Review the source links, dates, and rendered archive entry. Merge the changes into `main`; GitHub Pages then republishes the site.

The homepage and archive use that edition list. Do not add a story to the archive until its claims and sources have been checked.

The validation workflow catches broken archive references, but it does not fact-check an edition or validate the sources inside it.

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
- [tools/validate-editions.mjs](./tools/validate-editions.mjs) — checks archive metadata and static page links
- [tools/collect-research.mjs](./tools/collect-research.mjs) — gathers current RSS discovery leads for the daily draft
- [.github/workflows/daily-edition-draft.yml](./.github/workflows/daily-edition-draft.yml) — creates a daily Copilot draft PR
- [editions/the_daily_signal_2026-11-27.html](./editions/the_daily_signal_2026-11-27.html) — November 27, 2026 briefing
- [.github/ISSUE_TEMPLATE/reader-feedback.yml](./.github/ISSUE_TEMPLATE/reader-feedback.yml) — public reader-feedback form

The site is live with manually prepared editions. Daily RSS collection and Copilot-assisted draft generation run through GitHub Actions; editors still verify sources and approve each edition before publication. Reader feedback is submitted as a public GitHub issue; submissions are visible to everyone.

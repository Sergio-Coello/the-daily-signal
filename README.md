# The Daily Signal

The Daily Signal is an editorial briefing for tech-curious university students who want to stay in the loop without spending hours researching the news.

The goal is a clear, source-grounded read across Markets, Crypto, and AI & World in about 10–15 minutes. The project is currently a static website prototype; no news editions or automated publishing pipeline have been added yet.

## Run locally

From the repository root, start a local static server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. There is no build step or external runtime dependency.

## Publish an edition

1. Research and verify the stories using the standards in [EDITORIAL.md](./EDITORIAL.md).
2. Save the complete, self-contained HTML edition as `editions/the_daily_signal_YYYY-MM-DD.html`.
3. Add its date, headline, reading time, and relative file path to `DAILY_SIGNAL_EDITIONS` in `assets/editions.js`.
4. Open the home page and archive locally to verify the issue link and date.

The home page and archive are populated from that list. With no verified issues published, they intentionally show an empty state rather than invented or placeholder news.

## Project files

- `index.html` — homepage and product introduction
- `archive.html` — dated edition archive
- `editorial.html` — reader-facing editorial standards
- `EDITORIAL.md` — audience, editorial standards, and story structure
- `assets/` — shared website styles, behavior, and edition index
- `.github/ISSUE_TEMPLATE/reader-feedback.yml` — public reader-feedback form

Hosting, news ingestion, and automated generation are not configured. Reader feedback currently opens a public GitHub issue; submissions are visible to everyone.

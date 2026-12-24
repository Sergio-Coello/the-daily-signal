import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "assets/editions.js"), "utf8");
const context = { window: {} };
vm.runInNewContext(source, context, { filename: "assets/editions.js" });
const editions = context.window.DAILY_SIGNAL_EDITIONS;

if (!Array.isArray(editions) || editions.length === 0) {
  throw new Error("DAILY_SIGNAL_EDITIONS must contain at least one edition.");
}

const seenDates = new Set();
let previousDate = "9999-12-31";
for (const [index, edition] of editions.entries()) {
  const label = `Edition ${index + 1}`;
  if (!edition || typeof edition !== "object") {
    throw new Error(`${label} must be an object.`);
  }

  const { date, title, readingMinutes, href } = edition;
  const parsedDate = typeof date === "string"
    ? new Date(`${date}T00:00:00Z`)
    : new Date(Number.NaN);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? "") ||
      !Number.isFinite(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date) {
    throw new Error(`${label} has an invalid ISO date: ${date}`);
  }
  if (seenDates.has(date)) throw new Error(`Duplicate edition date: ${date}`);
  seenDates.add(date);
  if (date > previousDate) {
    throw new Error("Editions must be listed newest first in assets/editions.js.");
  }
  previousDate = date;

  if (typeof title !== "string" || title.trim().length === 0) {
    throw new Error(`${label} needs a non-empty title.`);
  }
  if (!Number.isInteger(readingMinutes) || readingMinutes < 1) {
    throw new Error(`${label} needs a positive integer readingMinutes value.`);
  }
  const expectedHref = `editions/the_daily_signal_${date}.html`;
  if (href !== expectedHref) {
    throw new Error(`${label} href must be ${expectedHref}; received ${href}.`);
  }
  if (!existsSync(path.join(root, expectedHref))) {
    throw new Error(`${label} points to a missing file: ${expectedHref}`);
  }
}

const latest = editions[0];
const homepage = await readFile(path.join(root, "index.html"), "utf8");
const archive = await readFile(path.join(root, "archive.html"), "utf8");
for (const [pageName, page] of [["index.html", homepage], ["archive.html", archive]]) {
  if (!page.includes(latest.title) || !page.includes(latest.href)) {
    throw new Error(`${pageName} must include the latest edition title and link in its static HTML.`);
  }
}

function decodeHtmlText(value) {
  return value.replace(/&(?:amp|lt|gt);/gi, (entity) => ({
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
  })[entity.toLowerCase()]);
}

for (const edition of editions) {
  const html = await readFile(path.join(root, edition.href), "utf8");
  if (/prepared for review/i.test(html)) {
    throw new Error(`${edition.href} contains the “Prepared for review” marker and cannot be listed as published.`);
  }
  const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
  const headingText = heading
    ? decodeHtmlText(heading.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim())
    : undefined;
  if (headingText !== edition.title) {
    throw new Error(`${edition.href} heading must match its archive title: ${edition.title}`);
  }
}

const editionFiles = (await readdir(path.join(root, "editions")))
  .filter((name) => name.endsWith(".html"))
  .map((name) => `editions/${name}`);
for (const file of editionFiles) {
  if (!editions.some((edition) => edition.href === file)) {
    throw new Error(`${file} is not listed in assets/editions.js.`);
  }
}

console.log(`Validated ${editions.length} edition entries and their HTML files.`);

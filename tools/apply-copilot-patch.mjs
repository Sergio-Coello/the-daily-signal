import { readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const responsePath = process.argv[2];
const editionDate = process.env.EDITION_DATE;

if (!responsePath) throw new Error("Provide the Copilot response file path.");
const parsedDate = new Date(`${editionDate}T00:00:00Z`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(editionDate ?? "") ||
    !Number.isFinite(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== editionDate) {
  throw new Error(`Invalid EDITION_DATE: ${editionDate}`);
}

const response = await readFile(responsePath, "utf8");
const startMarker = "<<<BEGIN_DAILY_EDITION_PATCH>>>";
const endMarker = "<<<END_DAILY_EDITION_PATCH>>>";
const start = response.indexOf(startMarker);
const end = response.indexOf(endMarker, start + startMarker.length);

if (start < 0 || end < 0 ||
    response.indexOf(startMarker, start + startMarker.length) >= 0 ||
    response.indexOf(endMarker, end + endMarker.length) >= 0) {
  throw new Error("Copilot response must contain exactly one complete patch marker block.");
}

const patch = response
  .slice(start + startMarker.length, end)
  .replace(/^\r?\n/, "")
  .replace(/\r?\n$/, "") + "\n";
const paths = [...patch.matchAll(/^diff --git a\/([^\r\n]+) b\/([^\r\n]+)\r?$/gm)]
  .map(([, oldPath, newPath]) => {
    if (oldPath !== newPath) throw new Error(`Renames are not allowed: ${oldPath} -> ${newPath}`);
    return newPath;
  });
const expectedPaths = [
  `editions/the_daily_signal_${editionDate}.html`,
  "assets/editions.js",
  "index.html",
  "archive.html",
];

if (paths.length !== expectedPaths.length ||
    new Set(paths).size !== expectedPaths.length ||
    expectedPaths.some((path) => !paths.includes(path))) {
  throw new Error(
    `Patch must change exactly: ${expectedPaths.join(", ")}. ` +
    `Received: ${paths.join(", ") || "no Git diff headers"}.`,
  );
}
const editionPath = expectedPaths[0];
const editionDiff = patch.split(/^diff --git /m)
  .find((section) => section.startsWith(`a/${editionPath} b/${editionPath}`));
if (/^(?:deleted file mode|old mode|new mode|rename from|copy from)\b/m.test(patch) ||
    /^new file mode (?!100644$)/m.test(patch) ||
    patch.includes("GIT binary patch") ||
    !editionDiff?.includes("new file mode 100644") ||
    !editionDiff.includes("--- /dev/null") ||
    !editionDiff.includes(`+++ b/${editionPath}`)) {
  throw new Error("Patch contains an unsupported file operation.");
}

for (const args of [["apply", "--recount", "--check", "-"], ["apply", "--recount", "-"]]) {
  const result = spawnSync("git", args, { input: patch, encoding: "utf8" });
  if (result.status !== 0) {
    const reason = result.error?.message ?? result.stderr;
    throw new Error(`git apply ${args.includes("--check") ? "check" : ""} failed: ${reason}`);
  }
}

const registry = await readFile("assets/editions.js", "utf8");
const entry = registry.match(
  new RegExp(`\\{\\s*date:\\s*"${editionDate}",\\s*title:\\s*("(?:\\\\.|[^"\\\\])*")`),
);
if (!entry) throw new Error(`Could not find the ${editionDate} entry title in assets/editions.js.`);

const title = JSON.parse(entry[1]);
if (typeof title !== "string" || title.trim().length === 0) {
  throw new Error(`The ${editionDate} edition needs a non-empty title.`);
}
const html = await readFile(editionPath, "utf8");
const headings = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
if (headings.length > 1) throw new Error(`${editionPath} must not contain multiple h1 headings.`);

const escapedTitle = title
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;");
let normalizedHtml;
if (headings.length === 1) {
  normalizedHtml = html.replace(
    /(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/i,
    (_heading, openingTag, closingTag) => `${openingTag}${escapedTitle}${closingTag}`,
  );
} else {
  const intro = /<(?:section|header)\b[^>]*class=["'][^"']*\bissue-intro\b[^"']*["'][^>]*>/i.exec(html);
  const main = intro ?? /<main\b[^>]*>/i.exec(html);
  const body = main ?? /<body\b[^>]*>/i.exec(html);
  if (!body) throw new Error(`${editionPath} has no body or main element for its required h1 heading.`);
  const openingTag = intro ? "" : "<header class=\"issue-intro\">";
  const closingTag = intro ? "" : "</header>";
  const insertionPoint = body.index + body[0].length;
  normalizedHtml = `${html.slice(0, insertionPoint)}\n${openingTag}<h1>${escapedTitle}</h1>${closingTag}${html.slice(insertionPoint)}`;
}
if (normalizedHtml !== html) {
  await writeFile(editionPath, normalizedHtml, "utf8");
  console.log("Synchronized the new edition heading with its registry title.");
}

console.log(`Applied Copilot patch to ${expectedPaths.length} approved paths.`);

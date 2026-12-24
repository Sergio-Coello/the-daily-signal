(() => {
  const editions = window.DAILY_SIGNAL_EDITIONS;
  if (!Array.isArray(editions)) {
    throw new Error("DAILY_SIGNAL_EDITIONS must be an array.");
  }

  const sortedEditions = [...editions].sort((left, right) =>
    right.date.localeCompare(left.date),
  );

  const formatDate = (date) =>
    new Intl.DateTimeFormat("en", {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date(`${date}T12:00:00Z`));

  const createEditionLink = (edition, className) => {
    const link = document.createElement("a");
    link.className = className;
    link.href = edition.href;
    link.setAttribute(
      "aria-label",
      `${edition.title}, ${formatDate(edition.date)}, ${edition.readingMinutes} minute read`,
    );

    const date = document.createElement("span");
    date.className = "edition-date";
    date.textContent = formatDate(edition.date);

    const title = document.createElement("span");
    title.className = "edition-title";
    title.textContent = edition.title;

    const meta = document.createElement("span");
    meta.className = "edition-meta";
    meta.textContent = `${edition.readingMinutes} MIN READ`;

    const arrow = document.createElement("span");
    arrow.className = "edition-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    link.append(date, title, meta, arrow);
    return link;
  };

  const latestContainer = document.querySelector("[data-latest-edition]");
  if (latestContainer && sortedEditions.length > 0) {
    const latest = sortedEditions[0];
    const today = new Date().toISOString().slice(0, 10);
    const ageInDays = Math.max(
      0,
      (Date.parse(`${today}T00:00:00Z`) -
        Date.parse(`${latest.date}T00:00:00Z`)) /
        86_400_000,
    );
    const content = document.createElement("div");
    content.className = "latest-published";

    const label = document.createElement("span");
    label.className = "status-label";
    label.textContent = ageInDays === 0 ? "PUBLISHED TODAY" : "MOST RECENT EDITION";

    const title = document.createElement("h3");
    title.textContent = latest.title;

    const details = document.createElement("p");
    const age = ageInDays === 0
      ? "today"
      : `${ageInDays} day${ageInDays === 1 ? "" : "s"} ago`;
    details.textContent = `${formatDate(latest.date)} · ${latest.readingMinutes} min read · ${age}`;

    const link = document.createElement("a");
    link.className = "button button-primary";
    link.href = latest.href;
    link.setAttribute("aria-label", `Read ${latest.title}`);
    link.append(document.createTextNode("Read this edition"));

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    link.append(arrow);

    content.append(label, title, details);
    latestContainer.replaceChildren(content, link);
  }

  const archiveContainer = document.querySelector("[data-archive-list]");
  if (archiveContainer && sortedEditions.length > 0) {
    const list = document.createElement("div");
    list.className = "edition-list";
    for (const edition of sortedEditions) {
      list.append(createEditionLink(edition, "edition-row"));
    }
    archiveContainer.replaceChildren(list);
  }
})();

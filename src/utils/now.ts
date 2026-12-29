const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export type NowMonth = {
  /** The anchor, the same one Markdown gives the heading: "november-2026" */
  id: string;
  month: string;
  year: number;
  place?: string;
  /** The month's own notes */
  notes: string;
  /** Everything from the first subheading on, such as "Media" */
  extras: string;
};

const getText = (html: string) =>
  html
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** Dividers between months are left over from the old layout. */
const trimDividers = (html: string) =>
  html.replace(/^(\s*<hr\s*\/?>)+|(<hr\s*\/?>\s*)+$/g, "").trim();

function parseMonth(title: string, content: string): NowMonth & { order: number } {
  const [, name, year] = title.match(/^([a-z]+) (\d{4})$/i) ?? [];
  const index = MONTHS.findIndex(
    (month) => month.toLowerCase() === name?.toLowerCase(),
  );
  if (index < 0)
    throw new Error(
      `now.md: the heading "## ${title}" is not a month and a year. Write it like "## January 2027".`,
    );

  // The place is the line that starts with a pin, directly below the heading
  let place: string | undefined;
  const body = trimDividers(content).replace(
    /^<p>\u{1F4CD}\uFE0F?[^\S\n]*(.*?)(?:<br\s*\/?>)?(?:\n([\s\S]*?))?<\/p>/u,
    (_, line: string, rest?: string) => {
      place = line.trim() || undefined;
      return rest ? `<p>${rest}</p>` : "";
    },
  );
  const split = body.search(/<h3[\s>]/);

  return {
    id: `${MONTHS[index]}-${year}`.toLowerCase(),
    month: MONTHS[index],
    year: Number(year),
    place,
    notes: (split < 0 ? body : body.slice(0, split)).trim(),
    extras: split < 0 ? "" : body.slice(split).trim(),
    order: Number(year) * 12 + index,
  };
}

/**
 * Splits the rendered now.md at its "## Month Year" headings. The newest month is
 * the current one and the others are the archive, by year, whatever their order
 * in the file.
 */
export function parseNow(html: string) {
  const parts = html.split(/(?=<h[12][\s>])/);
  const intro = /^<h[12]/.test(parts[0]) ? "" : parts[0];
  const sections = intro ? parts.slice(1) : parts;
  const months = new Map<number, NowMonth>();

  for (const section of sections) {
    const [, heading, content] = section.match(
      /^<h[12][^>]*>([\s\S]*?)<\/h[12]>([\s\S]*)$/,
    )!;
    const title = getText(heading);

    // "Then" and "Archival entries." used to open the archive by hand
    if (title.toLowerCase() === "then") {
      const text = getText(content);
      if (text && !/^archival entries\.?$/i.test(text))
        throw new Error(
          `now.md: there are notes under the heading "Then". Move them under a month, such as "## January 2027".`,
        );
      continue;
    }

    const { order, ...month } = parseMonth(title, content);
    if (months.has(order))
      throw new Error(
        `now.md: the heading "## ${month.month} ${month.year}" is there twice.`,
      );
    months.set(order, month);
  }

  const [current, ...past] = [...months]
    .sort(([a], [b]) => b - a)
    .map(([, month]) => month);
  if (!current)
    throw new Error(
      `now.md: there is no month yet. Add a heading like "## January 2027".`,
    );

  const years = [...new Set(past.map(({ year }) => year))].map((year) => ({
    year,
    months: past.filter((month) => month.year === year),
  }));
  return { intro: trimDividers(intro), current, years };
}

/** In the archive a month is a level 4 heading, so what is inside moves down too. */
export const lowerHeadings = (html: string) =>
  html.replace(
    /(<\/?h)([3-6])(?=[\s>])/g,
    (_, tag: string, level: string) => tag + Math.min(6, Number(level) + 2),
  );

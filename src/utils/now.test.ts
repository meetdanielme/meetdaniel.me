import assert from "node:assert/strict";
import test from "node:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { lowerHeadings, parseNow } from "./now";

const processor = await createMarkdownProcessor();
const parse = async (markdown: string) =>
  parseNow((await processor.render(markdown)).code);

const month = (title: string, place = "Cork, Ireland") =>
  `## ${title}\n\n📍 ${place}\n\n- A note from ${title}\n`;

test("the newest month is current and the rest are grouped by year", async () => {
  const { intro, current, years } = await parse(
    [
      "Things going on.\n",
      month("January 2027"),
      month("December 2026"),
      month("November 2026"),
      month("December 2025"),
    ].join("\n"),
  );
  assert.equal(intro, "<p>Things going on.</p>");
  assert.equal(current.id, "january-2027");
  assert.equal(current.place, "Cork, Ireland");
  assert.match(current.notes, /^<ul>[\s\S]*A note from January 2027[\s\S]*<\/ul>$/);
  assert.deepEqual(
    years.map(({ year, months }) => [year, months.map(({ month }) => month)]),
    [
      [2026, ["December", "November"]],
      [2025, ["December"]],
    ],
  );
});

test("the introduction can be left out", async () => {
  const { intro, current } = await parse(month("May 2026"));
  assert.equal(intro, "");
  assert.equal(current.id, "may-2026");
});

test("the order comes from the date, not the position in the file", async () => {
  const { current, years } = await parse(
    [month("March 2025"), month("April 2026"), month("May 2025")].join("\n"),
  );
  assert.equal(current.id, "april-2026");
  assert.deepEqual(
    years[0].months.map(({ id }) => id),
    ["may-2025", "march-2025"],
  );
});

test("a month works without a place", async () => {
  const { current } = await parse("## May 2026\n\nNo pin here.\n\n- A note");
  assert.equal(current.place, undefined);
  assert.match(current.notes, /^<p>No pin here\.<\/p>/);
});

test("the place needs no blank lines around it", async () => {
  const { current } = await parse("## May 2026\n📍 Cork\nHello there.\n- A note");
  assert.equal(current.place, "Cork");
  assert.match(current.notes, /^<p>Hello there\.<\/p>/);
  assert.doesNotMatch(current.notes, /📍/u);
});

test("a pin elsewhere in the notes stays", async () => {
  const { current } = await parse("## May 2026\n\n- Met at 📍 the pier");
  assert.equal(current.place, undefined);
  assert.match(current.notes, /📍 the pier/u);
});

test("subheadings are kept apart from the notes", async () => {
  const { current } = await parse(`${month("May 2025")}\n### Media\n\n- Andor`);
  assert.doesNotMatch(current.notes, /Media/);
  assert.match(current.extras, /^<h3[^>]*>Media<\/h3>[\s\S]*Andor/);
  assert.match(lowerHeadings(current.extras), /^<h5[^>]*>Media<\/h5>/);
});

test("a heading that is not a month and a year fails with its name", async () => {
  for (const title of ["Januray 2027", "January", "Jan 2027", "2027", "Books"])
    await assert.rejects(
      parse(`${month("May 2026")}\n## ${title}\n\n- A note`),
      (error: Error) => error.message.includes(`"## ${title}"`),
    );
});

test("a duplicate month fails with its name", async () => {
  await assert.rejects(
    parse([month("May 2026"), month("June 2026"), month("May 2026")].join("\n")),
    /"## May 2026" is there twice/,
  );
});

test("a file without months fails", async () => {
  await assert.rejects(parse("Only an introduction."), /there is no month yet/);
});

test("the old divider and Then heading change nothing", async () => {
  const months = [month("May 2026"), month("April 2026")];
  const clean = await parse(months.join("\n"));
  for (const heading of ["# Then", "## Then"])
    assert.deepEqual(
      await parse(
        months.join(`\n---\n\n${heading}\n\nArchival entries.\n\n`),
      ),
      clean,
    );
});

test("notes left under Then are not dropped in silence", async () => {
  await assert.rejects(
    parse(`${month("May 2026")}\n## Then\n\n- A real note`),
    /under the heading "Then"/,
  );
});

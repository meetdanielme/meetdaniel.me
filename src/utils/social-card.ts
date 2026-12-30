import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori, { type Font } from "satori";
import { CARD_HEIGHT, CARD_WIDTH, type SocialCard } from "./social-preview";

// Draws the generated social previews. Only src/pages/og imports this file, at
// build time, so neither the renderer nor the fonts reach a page or a function.
const font = (file: string, name: string, style: "normal" | "italic"): Font => ({
  name,
  style,
  weight: 400,
  data: readFileSync(
    join(process.cwd(), `src/assets/fonts/newsreader-${file}.ttf`),
  ),
});
// Static cuts of Newsreader, because satori cannot read variable fonts or
// WOFF2. The latin-ext files have names of their own, as a fallback family.
const fonts = ["latin", "latin-ext"].flatMap((set) => {
  const suffix = set === "latin" ? "" : " Ext";
  return [
    font(`display-${set}`, `Display${suffix}`, "normal"),
    font(`text-${set}`, `Text${suffix}`, "normal"),
    font(`text-italic-${set}`, `Text${suffix}`, "italic"),
  ];
});
const DISPLAY = "Display, Display Ext";
const TEXT = "Text, Text Ext";

type Element = { type: string; props: Record<string, unknown> };

const el = (
  style: Record<string, unknown>,
  children?: string | Element | Element[],
  type = "div",
  rest: Record<string, unknown> = {},
): Element => ({
  type,
  props: {
    style: type === "div" ? { display: "flex", ...style } : style,
    ...rest,
    children,
  },
});

const arrow = el(
  {},
  el({}, undefined, "path", {
    d: "M3 32h57M38 10l22 22-22 22",
    fill: "none",
    stroke: "#000",
    "stroke-width": 3.5,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  }),
  "svg",
  { width: 64, height: 64, viewBox: "0 0 64 64" },
);

const titleSize = (length: number) =>
  length <= 18 ? 168 : length <= 32 ? 136 : length <= 55 ? 112 : length <= 80 ? 94 : 78;

export async function renderSocialCard({ title, date, tags = [], site }: SocialCard) {
  const meta: Element[] = [];
  if (date) meta.push(el({ marginRight: 30 }, date));
  tags.forEach((tag, index) => {
    if (index)
      meta.push(
        el({ width: 1.5, height: 30, background: "#000", opacity: 0.45, margin: "0 20px" }),
      );
    meta.push(el({ fontStyle: "italic" }, tag));
  });

  const card = el(
    {
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      flexDirection: "column",
      padding: "56px 72px",
      background: "#eaaa00",
      color: "#000",
      fontFamily: TEXT,
      fontSize: 36,
      lineHeight: 1.2,
    },
    [
      el({ flexDirection: "column" }, [
        ...(meta.length ? [el({ alignItems: "center", marginBottom: 22 }, meta)] : []),
        el(
          {
            display: "block",
            fontFamily: DISPLAY,
            fontSize: titleSize(title.length),
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            textWrap: "balance",
            marginLeft: -4,
            lineClamp: 4,
            maxWidth: 1056,
          },
          title,
        ),
      ]),
      el(
        {
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 50,
          justifyContent: "space-between",
          alignItems: "center",
        },
        site ? [el({}, "meetdaniel.me")] : [el({}, "Daniel Marcinkowski"), arrow],
      ),
    ],
  );

  const svg = await satori(card as Parameters<typeof satori>[0], {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    fonts,
  });
  return new Resvg(svg).render().asPng();
}

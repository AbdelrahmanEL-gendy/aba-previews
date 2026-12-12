/**
 * The last stretch of every page (steps, FAQ, contact, footer) comes in several designs, so two
 * previews opened side by side never end the same way. Each tenant gets its own combination here;
 * a tenant missing from the table gets one picked from its slug.
 */
export type Endings = {
  /** stairs = dark staircase cards, timeline = sticky title beside a vertical line, rail = centred row on a line, ledger = big-number rows on the brand colour */
  how: "stairs" | "timeline" | "rail" | "ledger";
  /** split = title beside the accordion, cards = centred accordion of white cards, open = every answer visible in two columns on the accent tint, aside = accordion beside a contact card */
  faq: "split" | "cards" | "open" | "aside";
  /** band = brand band with the form, panel = rounded brand card on white, deep = form first on the deep colour with next steps, center = centred form on the soft tint */
  start: "band" | "panel" | "deep" | "center";
  /** deep, light or brand background */
  footer: "deep" | "light" | "brand";
  /** which FAQ heading and intro to use (0 to 4) */
  faqCopy: number;
};

export const FAQ_COPY: [string, string][] = [
  ["Questions families ask us", "Starting therapy comes with a lot of questions. If yours isn't here, we're always happy to talk."],
  ["What parents ask us first", "The questions we hear most on a first call, answered plainly."],
  ["Before you call, a few answers", "Most families ask us the same handful of things. Here they are, and we're a phone call away for the rest."],
  ["Good questions, straight answers", "If something here doesn't cover your situation, call us and someone on our team will walk you through it."],
  ["You probably have questions", "Here are the ones we hear most. No question is too small, so ask us anything else."],
];

// Filled by scripts/assign-endings.mjs, which checks that no two tenants share a combination and that
// no two neighbouring sections share a background.
export const ENDINGS: Record<string, Endings> = {
  "aba-path": {how: "rail", faq: "cards", start: "panel", footer: "brand", faqCopy: 1},
  "aba-therapy-partners": {how: "ledger", faq: "open", start: "deep", footer: "light", faqCopy: 2},
  "admire-aba": {how: "stairs", faq: "aside", start: "center", footer: "light", faqCopy: 3},
  "ahead-aba": {how: "ledger", faq: "cards", start: "band", footer: "deep", faqCopy: 4},
  "amaze-aba": {how: "rail", faq: "open", start: "center", footer: "deep", faqCopy: 0},
  "arches-aba": {how: "stairs", faq: "cards", start: "deep", footer: "brand", faqCopy: 1},
  "avenues-aba": {how: "timeline", faq: "split", start: "center", footer: "brand", faqCopy: 2},
  "best-buds-aba": {how: "rail", faq: "open", start: "band", footer: "light", faqCopy: 3},
  "beyond-aba": {how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0},
  "brightside-aba": {how: "ledger", faq: "aside", start: "deep", footer: "brand", faqCopy: 4},
  "compass-aba": {how: "timeline", faq: "cards", start: "panel", footer: "deep", faqCopy: 0},
  "connect-aba": {how: "stairs", faq: "open", start: "panel", footer: "deep", faqCopy: 1},
  "edenpath-aba": {how: "rail", faq: "cards", start: "deep", footer: "light", faqCopy: 2},
  "epicenter-aba": {how: "timeline", faq: "split", start: "band", footer: "light", faqCopy: 3},
  "evergreen-aba": {how: "ledger", faq: "open", start: "panel", footer: "brand", faqCopy: 4},
  "magnet-aba": {how: "timeline", faq: "aside", start: "center", footer: "deep", faqCopy: 0},
  "monark-aba": {how: "stairs", faq: "cards", start: "band", footer: "light", faqCopy: 1},
  "next-level-aba": {how: "stairs", faq: "open", start: "center", footer: "brand", faqCopy: 2},
  "rightway-aba": {how: "ledger", faq: "cards", start: "panel", footer: "deep", faqCopy: 3},
  "sunshine-aba": {how: "rail", faq: "split", start: "deep", footer: "brand", faqCopy: 4},
};

const HOW = ["stairs", "timeline", "rail", "ledger"] as const;
const FAQ = ["split", "cards", "open", "aside"] as const;
const START = ["band", "panel", "deep", "center"] as const;
const FOOTER = ["deep", "light", "brand"] as const;

export function endingsFor(slug: string): Endings {
  if (ENDINGS[slug]) return ENDINGS[slug];
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { how: HOW[h % 4], faq: FAQ[(h >> 3) % 4], start: START[(h >> 6) % 4], footer: FOOTER[(h >> 9) % 3], faqCopy: (h >> 12) % 5 };
}

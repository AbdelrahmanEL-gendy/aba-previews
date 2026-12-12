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
  "aba-helps": {how: "ledger", faq: "open", start: "center", footer: "light", faqCopy: 1},
  "aba-path": {how: "rail", faq: "cards", start: "panel", footer: "brand", faqCopy: 1},
  "aba-therapy-partners": {how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0},
  "admire-aba": {how: "timeline", faq: "open", start: "deep", footer: "light", faqCopy: 2},
  "ahead-aba": {how: "ledger", faq: "open", start: "center", footer: "brand", faqCopy: 3},
  "amaze-aba": {how: "ledger", faq: "cards", start: "band", footer: "light", faqCopy: 4},
  "arches-aba": {how: "ledger", faq: "cards", start: "deep", footer: "brand", faqCopy: 0},
  "avenues-aba": {how: "timeline", faq: "aside", start: "center", footer: "deep", faqCopy: 1},
  "basics-aba": {how: "timeline", faq: "cards", start: "panel", footer: "brand", faqCopy: 2},
  "belay-on-aba": {how: "timeline", faq: "aside", start: "deep", footer: "deep", faqCopy: 3},
  "best-buds-aba": {how: "rail", faq: "open", start: "center", footer: "light", faqCopy: 2},
  "beyond-aba": {how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0},
  "breakthrough-aba": {how: "rail", faq: "aside", start: "band", footer: "light", faqCopy: 4},
  "brightside-aba": {how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0},
  "brite-aba": {how: "stairs", faq: "cards", start: "deep", footer: "light", faqCopy: 0},
  "compass-aba": {how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0},
  "connect-aba": {how: "rail", faq: "cards", start: "deep", footer: "light", faqCopy: 3},
  "crown-aba": {how: "rail", faq: "split", start: "center", footer: "brand", faqCopy: 1},
  "edenpath-aba": {how: "rail", faq: "open", start: "deep", footer: "brand", faqCopy: 4},
  "enc-aba": {how: "ledger", faq: "aside", start: "deep", footer: "light", faqCopy: 2},
  "epicenter-aba": {how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0},
  "evergreen-aba": {how: "stairs", faq: "open", start: "panel", footer: "brand", faqCopy: 0},
  "hidden-light-aba": {how: "ledger", faq: "cards", start: "panel", footer: "deep", faqCopy: 3},
  "hummingbird-aba": {how: "stairs", faq: "open", start: "center", footer: "brand", faqCopy: 4},
  "key-steps-aba": {how: "timeline", faq: "open", start: "panel", footer: "deep", faqCopy: 0},
  "lama-therapy": {how: "ledger", faq: "cards", start: "band", footer: "light", faqCopy: 1},
  "magnet-aba": {how: "timeline", faq: "aside", start: "deep", footer: "brand", faqCopy: 1},
  "monark-aba": {how: "ledger", faq: "cards", start: "panel", footer: "deep", faqCopy: 2},
  "next-level-aba": {how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0},
  "path-2-potential": {how: "timeline", faq: "open", start: "deep", footer: "light", faqCopy: 2},
  "prince-aba": {how: "rail", faq: "open", start: "panel", footer: "brand", faqCopy: 3},
  "progressive-aba": {how: "rail", faq: "open", start: "center", footer: "deep", faqCopy: 4},
  "seacoast-aba": {how: "timeline", faq: "cards", start: "band", footer: "deep", faqCopy: 0},
  "social-circle-aba": {how: "stairs", faq: "aside", start: "center", footer: "light", faqCopy: 1},
  "social-space-aba": {how: "ledger", faq: "split", start: "deep", footer: "brand", faqCopy: 2},
  "steinberg-aba": {how: "stairs", faq: "open", start: "band", footer: "light", faqCopy: 3},
  "steps-bh": {how: "ledger", faq: "aside", start: "center", footer: "brand", faqCopy: 4},
  "sunshine-aba": {how: "rail", faq: "aside", start: "center", footer: "brand", faqCopy: 4},
  "therapy-smarts": {how: "timeline", faq: "split", start: "center", footer: "deep", faqCopy: 0},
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

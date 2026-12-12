// Five design styles for the previews, so two pages from the same batch never look alike.
// Each style is a set of CSS variables in app/globals.css ([data-style="..."]): radii, type sizes,
// heading weight and tracking, plus a few signature touches. Previews already sent to their
// owners are not listed here: they keep the original look exactly as it was sent.
export type StyleName = "soft" | "editorial" | "playful" | "crisp" | "arch";

export const STYLES: Record<string, StyleName> = {
  "hidden-light-aba": "arch",
  "steps-bh": "soft",
  "crown-aba": "playful",
  "social-circle-aba": "crisp",
  "path-2-potential": "soft",
  "progressive-aba": "crisp",
  "steinberg-aba": "editorial",
  "enc-aba": "soft",
  "seacoast-aba": "arch",
  "belay-on-aba": "crisp",
  "prince-aba": "playful",
  "key-steps-aba": "editorial",
  "breakthrough-aba": "editorial",
  "social-space-aba": "crisp",
  "therapy-smarts": "crisp",
  "lama-therapy": "soft",
  "basics-aba": "soft",
  "aba-helps": "editorial",
  "brite-aba": "playful",
  "hummingbird-aba": "arch",
  // soft: the original rounded look, made consistent
  "admire-aba": "soft",
  "amaze-aba": "soft",
  "aba-path": "soft",
  // editorial: a calm clinic, small corners, hairline rules, a lighter display weight
  "evergreen-aba": "editorial",
  "ahead-aba": "editorial",
  // playful: big round corners, heavy rounded type
  "best-buds-aba": "playful",
  "sunshine-aba": "playful",
  "monark-aba": "playful",
  // crisp: modern clinical, tight type, small corners, square badges
  "magnet-aba": "crisp",
  "edenpath-aba": "crisp",
  // arch: warm and organic, feature photos in arch frames
  "arches-aba": "arch",
  "avenues-aba": "arch",
  "connect-aba": "arch",
};

export const styleFor = (slug: string): StyleName | undefined => STYLES[slug];

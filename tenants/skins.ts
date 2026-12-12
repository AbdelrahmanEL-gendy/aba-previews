/**
 * Per-brand page skins: each one is a whole page design modelled on a reference he picked
 * (Dec 12). A tenant listed here renders app/skins/<skin>.tsx instead of the default template.
 * Sent previews must never be added here: their pages stay exactly as their owners saw them.
 */
export type SkinName = "paedia" | "nestling" | "bloomtalk" | "healyra" | "psychologist" | "atlas" | "action" | "blueberry";

export const SKIN_OF: Record<string, SkinName> = {
  "steps-bh": "healyra",
  "social-circle-aba": "blueberry",
  "path-2-potential": "paedia",
  "steinberg-aba": "psychologist",
  "enc-aba": "atlas",
  "seacoast-aba": "nestling",
  "belay-on-aba": "action",
  "prince-aba": "bloomtalk",
  "breakthrough-aba": "healyra",
  "social-space-aba": "blueberry",
  "therapy-smarts": "action",
  "lama-therapy": "paedia",
  "basics-aba": "atlas",
  "aba-helps": "psychologist",
  "brite-aba": "bloomtalk",
  "hummingbird-aba": "nestling",
  "amaze-aba": "paedia",
  "arches-aba": "nestling",
  "connect-aba": "nestling",
  "best-buds-aba": "bloomtalk",
  "sunshine-aba": "bloomtalk",
  "ahead-aba": "psychologist",
  "aba-path": "atlas",
  "avenues-aba": "atlas",
  "edenpath-aba": "action",
  "monark-aba": "action",
  "magnet-aba": "blueberry",
};

export const skinFor = (slug: string): SkinName | undefined => SKIN_OF[slug];

import type { SkinName } from "./skins";

/**
 * Batch 4 (Dec 14 rework): these unsent previews render the forked skins in app/v2/skins with
 * app/v2/motion. The original app/skins, app/motion and the default template stay exactly as the
 * already-sent previews were built, so nothing done here can change a page an owner has seen.
 * Never add a sent slug to this list.
 */
export const V2_SKIN: Record<string, SkinName> = {
  "breakthrough-aba": "healyra",
  "steps-bh": "healyra",
  "aba-helps": "healyra",
  "social-circle-aba": "blueberry",
  "social-space-aba": "blueberry",
  "key-steps-aba": "paedia",
  "crown-aba": "paedia",
  "lama-therapy": "paedia",
  "path-2-potential": "paedia",
  "steinberg-aba": "psychologist",
  "enc-aba": "atlas",
  "basics-aba": "atlas",
  "seacoast-aba": "nestling",
  "hummingbird-aba": "nestling",
  "progressive-aba": "nestling",
  "belay-on-aba": "action",
  "therapy-smarts": "action",
  "prince-aba": "bloomtalk",
  "brite-aba": "bloomtalk",
  // batch 5 (Dec 16): new tenants on the frozen v2 skins; their skins must not be edited (batch 4 was sent)
  "steady-strides": "healyra",
  "aba-advantage": "nestling",
  "valcor-aba": "atlas",
  "progress-aba": "blueberry",
  "tree-of-life-aba": "bloomtalk",
  "anchor-excelled": "action",
  "neurospace-aba": "psychologist",
  "bright-futures-aba": "healyra",
  "shining-pathway-aba": "atlas",
  "midwest-autism-aba": "nestling",
  "ablekids-aba": "paedia",
  "aba-vibe": "blueberry",
  "westside-behavior": "action",
  "behavioral-dynamics-aba": "paedia",
  // batch 6 (Dec 20): new tenants on the frozen v2 skins; tenant data and photos only, never edit the skins
  "tlc-georgia": "bloomtalk",
  "beachmont-bh": "healyra",
  "sunflower-dc": "nestling",
  "ace-therapies": "action",
  "clarity-aba": "paedia",
  "riley-aba": "atlas",
  "beautiful-minds-aba": "blueberry",
  "improved-dynamics-aba": "psychologist",
  "precision-aba": "healyra",
};

export const v2SkinFor = (slug: string): SkinName | undefined => V2_SKIN[slug];

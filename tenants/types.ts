// One practice = one Tenant. Every fact in a tenant file comes from that practice's own
// website (the source URL and read date sit at the top of each file). Anything we drafted
// for them is flagged with `draft: true` so the preview footer can say so honestly.

export type IconName =
  | "calendar"
  | "clock"
  | "heart"
  | "pin"
  | "users"
  | "home"
  | "school"
  | "trees"
  | "video"
  | "sparkles"
  | "shield"
  | "award";

export type Theme = {
  /** Hero field and other large brand surfaces */
  brand: string;
  /** Text and icons placed on `brand` */
  onBrand: string;
  /** Muted text on `brand` (tinted from the brand, never gray) */
  onBrandMuted: string;
  /** Brand colour dark enough for text and icons on white */
  brandDeep: string;
  /** Pale tinted surface */
  soft: string;
  /** Primary action fill */
  accent: string;
  accentHover: string;
  /** Text on `accent` */
  onAccent: string;
  accentSoft: string;
  /** Body text */
  ink: string;
  ink2: string;
  line: string;
  /** Deep sections (steps band, footer) */
  deep: string;
  onDeepMuted: string;
};

export type Service = {
  id: string;
  short: string;
  title: string;
  body: string;
  photo: string;
  alt: string;
};

export type Step = { title: string; body: string };

export type Person = { name: string; role: string; photo?: string; alt?: string };

export type Tenant = {
  slug: string;
  name: string;
  /** Site the facts were read from */
  source: string;
  readOn: string;

  logo: { src: string; width: number; height: number; alt: string; wordmark?: string };
  /** Visual signature drawn from the practice's own identity */
  /** steps = Next Level's rainbow bars, chalk = ATP's chalkboard, plain = neutral, uses the accent colour */
  motif: "steps" | "chalk" | "plain";
  font: "lexend" | "poppins";
  theme: Theme;

  contact: {
    phone?: string;
    phoneHref?: string;
    email?: string;
    fax?: string;
    address?: string[];
  };
  /** Label of the main action when there is no phone number to call */
  primaryAction: string;

  nav: { href: string; label: string }[];

  hero: {
    lead: string;
    highlight: string;
    tail?: string;
    sub: string;
    /** Full-bleed hero photo; `position` is the CSS object-position that keeps the people in view */
    background: { src: string; alt: string; position?: string; mobilePosition?: string };
    /** Optional muted looping video over the photo (the photo is its poster) */
    video?: string;
    finderTitle: string;
  };

  areas: { name: string }[];
  settings: { icon: IconName; label: string }[];

  proofs: { icon: IconName; label: string }[];

  approach: {
    title: string;
    body: string;
    photo: { src: string; alt: string };
    points: [string, string][];
  };

  services: { title: string; intro: string; items: Service[]; draft?: boolean };

  steps: { title: string; intro: string; items: Step[] };

  where: {
    title: string;
    body: string;
    office?: { label: string; lines: string[] };
    extra?: string;
    photo?: { src: string; alt: string };
  };

  /** Optional: people section with real headshots from the practice's site */
  team?: { title: string; intro: string; people: Person[] };

  /** Optional: a quote from the practice itself (CEO letter, mission) */
  voice?: { quote: string; name: string; role: string };

  /** Optional: values list */
  values?: { title: string; items: string[] };

  faqs: { q: string; a: string }[];

  start: {
    title: string;
    body: string;
    formTitle: string;
    formIntro: string;
    /** Extra select the practice's own contact form uses */
    bestTime?: string[];
  };

  footer: [string, string[]][];
  copyrightName: string;
  /** Shown in the footer, e.g. which photos are placeholders */
  previewNote?: string;
};

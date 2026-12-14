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

export type Person = { name: string; role: string; photo?: string; alt?: string; bio?: string };

/** A real photo from the practice (or a labelled placeholder) with an optional short caption */
export type Photo = { src: string; alt: string; caption?: string; position?: string };

/** Sections that can be reordered per practice so no two previews read the same */
export type SectionKey =
  | "proofs"
  | "approach"
  | "values"
  | "services"
  | "gallery"
  | "story"
  | "how"
  | "voice"
  | "where"
  | "team"
  | "reviews"
  | "faq"
  | "start";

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
  /** lexend/outfit/dmsans = clean, nunito/quicksand = soft and rounded, fredoka = playful, fraunces = warm serif, poppins = geometric */
  font: "lexend" | "poppins" | "nunito" | "fredoka" | "outfit" | "fraunces" | "quicksand" | "dmsans";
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
    background: { src: string; alt: string; position?: string; mobilePosition?: string; /** v2 split hero: frame ratio, e.g. "3 / 2" for a landscape group photo */ aspect?: string };
    /** Optional muted looping video over the photo (the photo is its poster) */
    video?: string;
    finderTitle: string;
    /**
     * full = photo fills the hero behind the copy (default)
     * split = copy on the brand colour, one large framed photo beside it
     * mosaic = copy beside a collage of three of the practice's own photos (`photos`)
     * stage = headline and finder across the top, a wide panoramic photo below with up to two small inset photos (`photos`)
     */
    layout?: "full" | "split" | "mosaic" | "stage";
    photos?: Photo[];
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

  services: {
    title: string;
    intro: string;
    items: Service[];
    draft?: boolean;
    /** stack = sticky stacked photo cards (default), grid = photo cards in a grid */
    layout?: "stack" | "grid";
  };

  steps: { title: string; intro: string; items: Step[] };

  where: {
    title: string;
    body: string;
    office?: { label: string; lines: string[] };
    extra?: string;
    photo?: { src: string; alt: string };
  };

  /** Optional: people section with real headshots from the practice's site */
  team?: {
    title: string;
    intro: string;
    people: Person[];
    /** portrait = 4:5 photo crops (default), round = headshots already designed as circles, shown whole */
    style?: "portrait" | "round";
  };

  /** Optional: a tour of the practice's own space, photos with short captions (5 or 8 work best) */
  gallery?: { eyebrow?: string; title: string; intro: string; items: Photo[] };

  /** Optional: the founders' own story, told in their words from their site */
  story?: { eyebrow?: string; title: string; paragraphs: string[]; photo: Photo; signoff?: { name: string; role: string } };

  /** Optional: reviews or family quotes published on the practice's own site */
  reviews?: { title: string; intro?: string; items: { quote: string; name: string; detail?: string }[] };

  /** Optional section order; anything left out is not shown. Default order is used when absent. */
  order?: SectionKey[];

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

  /** v2 (batch 4): insurers or funders the practice names on its own site, shown as a logo marquee */
  insurance?: {
    title: string;
    intro?: string;
    /** logo: a file under public/t/<slug>/ harvested from their site; without one the name is set as a wordmark */
    items: { name: string; logo?: string }[];
    note?: string;
  };
  /** v2: every social profile linked from their site. Never drop one. */
  socials?: { network: SocialNetwork; href: string }[];
  /** v2: badges, awards, accreditations or memberships shown on their homepage */
  badges?: { name: string; logo?: string; detail?: string }[];
};

export type SocialNetwork = "facebook" | "instagram" | "linkedin" | "youtube" | "tiktok" | "x" | "pinterest" | "google";

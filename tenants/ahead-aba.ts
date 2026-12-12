import type { Tenant } from "./types";

// Facts read from aheadaba.com on Dec 12 2026: home, /about, /faq, /contact and
// /services/in-home-aba-therapy. The server refuses curl, so pages were read in a browser and the images
// fetched through an image proxy (wsrv.nl) from their own wp-content/uploads/2026/06 folder.
// Insurance: the homepage grid marks Maryland Medicaid, CareFirst BCBS and UnitedHealthcare "Accepted" and
// Aetna "Coming Soon"; the hero badge names only Medicaid and CareFirst. Only the three marked Accepted are
// named here, and Aetna is left out.
// Areas: homepage "Now serving" (Montgomery County, Rockville, Gaithersburg, North Bethesda, Potomac) and
// "Areas we serve" (Prince George's, Baltimore and Anne Arundel and Frederick counties, Baltimore City).
// The Owings Mills address is their listed office. Office hours and afternoon/evening sessions: /contact.
// Story and team: /about (Judah Edelstein, Founder & Operator; Sara Guzman, BCBA, Clinical Director).
// Both headshots are their own. Reviews: copied word for word from the homepage and /about, trimmed at the
// dash in Daniel M.'s quote.
// Scene images (hero, approach, three service cards) are the images on their own homepage and About page,
// with the text badges baked into them cropped out. They look illustrative rather than photos of real
// clients. The BCBA supervision card is an Unsplash placeholder (photo-1758687127090-04787973f6dc).
// Hero layout: asked for "full", built as "split" because there is no wide photo of their own; the one
// large site image is portrait and would sit under the headline in a full-bleed hero.

const t = (p: string) => `/t/ahead-aba/${p}`;

export const aheadAba: Tenant = {
  slug: "ahead-aba",
  name: "Ahead ABA",
  source: "https://aheadaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 394, height: 108, alt: "Ahead ABA" },
  motif: "plain",
  font: "dmsans",
  theme: {
    brand: "#264f39",
    onBrand: "#ffffff",
    onBrandMuted: "#d3e2d8",
    brandDeep: "#2f6247",
    soft: "#f4efe4",
    accent: "#d5a86f",
    accentHover: "#c99a5e",
    onAccent: "#1c2b22",
    accentSoft: "#f7ecdc",
    ink: "#1c2620",
    ink2: "#4c5a52",
    line: "#e6e0d3",
    deep: "#1b3828",
    onDeepMuted: "#c6d6cc",
  },

  contact: {
    phone: "(301) 852-5309",
    phoneHref: "tel:+13018525309",
    email: "info@aheadaba.com",
    address: ["9505 Reisterstown Rd", "Owings Mills, MD 21117"],
  },
  primaryAction: "Apply for services",

  nav: [
    { href: "#story", label: "Our story" },
    { href: "#services", label: "Services" },
    { href: "#team", label: "Leadership" },
    { href: "#how", label: "How it works" },
    { href: "#where", label: "Areas" },
  ],

  hero: {
    layout: "split",
    // About page: "helping children move ahead, at their own pace, toward their own goals"
    lead: "Helping kids move",
    highlight: "ahead",
    sub: "In-home ABA therapy for Maryland families. Your child gets a dedicated BCBA and a consistent RBT team, and we keep caseloads small so every family gets real attention.",
    background: {
      src: t("hero-home.jpg"),
      alt: "A smiling young woman and a laughing boy with a dab of paint on his nose, in a plaid shirt",
      position: "62% 30%",
    },
    finderTitle: "Check your area",
  },

  areas: [
    { name: "Montgomery County" },
    { name: "Prince George's County" },
    { name: "Baltimore County" },
    { name: "Baltimore City" },
    { name: "Anne Arundel County" },
    { name: "Frederick County" },
  ],
  settings: [
    { icon: "home", label: "In your home" },
    { icon: "clock", label: "Afternoon and evening sessions" },
  ],

  proofs: [
    { icon: "shield", label: "Medicaid, CareFirst and UnitedHealthcare accepted" },
    { icon: "users", label: "A dedicated BCBA and a consistent RBT team" },
    { icon: "heart", label: "Small caseloads by design" },
    { icon: "home", label: "In-home therapy across Maryland" },
  ],

  // About page: Judah's bio, "Our Clinical Approach" and "About Ahead ABA"
  story: {
    eyebrow: "Why Ahead ABA exists",
    title: "Built on progress, not productivity targets",
    paragraphs: [
      "Judah founded Ahead ABA after seeing how high caseloads and billing-driven models compromise the quality of care children receive.",
      "So he built it on a simple principle: treatment decisions should be guided by a child's progress and the family's goals, not productivity targets. Hours are set by clinical need, and when goals are met, we adjust, including reducing hours when appropriate.",
      "We do things differently: clinical quality over caseload size, family collaboration over cookie-cutter programs, transparency over industry norms. Our name reflects our focus: helping children move ahead, at their own pace, toward their own goals.",
    ],
    photo: {
      src: t("team-judah-edelstein.jpg"),
      alt: "Judah Edelstein, founder of Ahead ABA",
      caption: "Judah Edelstein, founder",
      position: "50% 30%",
    },
    signoff: { name: "Judah Edelstein", role: "Founder & Operator" },
  },

  // Homepage: "Limited Caseloads by Design", "Consistent RBT Support", "Parents Are Part of the Process"
  approach: {
    title: "Limited caseloads by design",
    body: "Our BCBAs carry intentionally small caseloads, so your child's treatment plan gets the time and thought it deserves. Every decision is guided by your child's data, your family's goals and the best available evidence.",
    photo: {
      src: t("approach-high-five.jpg"),
      alt: "A therapist raising her hand for a high five with a boy on a play mat, while his mom watches from the couch",
    },
    points: [
      ["The same familiar faces", "We carefully select and closely supervise our RBTs. Your child works with a consistent team, not a rotating roster of strangers."],
      ["Parents from day one", "We train and involve parents from the start, so progress continues between sessions, not just during them."],
      ["Data in every session", "BCBAs analyze session data to track progress and adjust the plan, so you always know where things stand."],
      ["Honest about fit", "We follow the BACB Ethics Code. If another provider is a better fit for your child, we will tell you."],
    ],
  },

  services: {
    layout: "grid",
    title: "Our ABA therapy services",
    intro: "Family-centered services designed to support your child's development at home.",
    items: [
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA therapy",
        body: "One-on-one sessions with a trained behavior technician in your home, using natural environment teaching so new skills carry over to everyday life.",
        photo: t("svc-in-home.jpg"),
        alt: "A therapist sitting on a living room rug with a little boy in a striped shirt beside a tower of colorful blocks",
      },
      {
        id: "assessment",
        short: "Assessment & planning",
        title: "Assessment and treatment planning",
        body: "A thorough evaluation of your child's strengths and growth areas, followed by an individualized treatment plan built around your family's goals.",
        photo: t("svc-assessment.jpg"),
        alt: "A smiling therapist at a small table holding a tablet that shows a progress chart",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent and caregiver training",
        body: "ABA strategies, hands-on practice and problem-solving for challenging behaviors, so your family can support your child's growth beyond therapy sessions.",
        photo: t("svc-family.jpg"),
        alt: "A father, mother, grandparents and two young children together at a neighborhood park, the girl holding up a drawing",
      },
      {
        id: "supervision",
        short: "BCBA supervision",
        title: "BCBA supervision and program oversight",
        body: "A BCBA is assigned to every case: observing sessions, reviewing data, training RBTs and keeping you informed, so care stays high quality and keeps moving forward.",
        photo: t("svc-supervision.jpg"),
        alt: "A man in a suit jacket sitting on the rug and building a wooden track with a young boy (placeholder photo)",
      },
    ],
  },

  team: {
    title: "Leadership",
    intro: "Led by professionals committed to clinical integrity and family-centered care.",
    style: "portrait",
    people: [
      {
        name: "Judah Edelstein",
        role: "Founder & Operator",
        photo: t("team-judah-edelstein.jpg"),
        alt: "Judah Edelstein, founder of Ahead ABA",
        bio: "Founded Ahead ABA to prioritize ethical practice, family collaboration and meaningful outcomes, with individualized care and transparent communication at the core.",
      },
      {
        name: "Sara Guzman, BCBA",
        role: "Clinical Director",
        photo: t("team-sara-guzman.jpg"),
        alt: "Sara Guzman, BCBA, Clinical Director",
        bio: "Nearly a decade of clinical leadership, including roles as Chief Clinical Officer and Regional Director. She leads quality assurance across all of our clinical services.",
      },
    ],
  },

  // Copied word for word from the homepage and About page ("Family Stories")
  reviews: {
    title: "Real progress, real families",
    intro: "What parents tell us about working with our team.",
    items: [
      {
        quote: "We had such a wonderful experience being onboarded as well as the quickness to get a initial assessment as well as an BT in our house",
        name: "Shay Edelstein",
        detail: "Parent, Rockville MD",
      },
      {
        quote: "They built therapy around our son's love of trains.",
        name: "Daniel M.",
        detail: "Parent, Bethesda MD",
      },
      {
        quote: "The team is responsive, kind, and genuinely invested. I finally feel like someone has our back.",
        name: "Aisha K.",
        detail: "Parent",
      },
    ],
  },

  steps: {
    title: "How it works",
    intro: "Getting started is simple. We guide you through every step and respond within one business day.",
    items: [
      { title: "Reach out", body: "Call, email or use our online form. On a short intake call we talk through your family's needs and answer your questions." },
      { title: "Insurance verification", body: "We verify your benefits and explain your coverage options." },
      { title: "Assessment", body: "A comprehensive evaluation of your child's strengths and growth areas." },
      { title: "Start services", body: "Individualized therapy begins at home, with ongoing support for your family." },
    ],
  },

  where: {
    title: "In-home ABA across Maryland",
    body: "We bring therapy to your home in Montgomery County, including Rockville, Gaithersburg, North Bethesda and Potomac, and in Prince George's, Baltimore, Anne Arundel and Frederick counties and Baltimore City.",
    office: { label: "Our office", lines: ["9505 Reisterstown Rd", "Owings Mills, MD 21117"] },
    extra: "Don't see your area? Contact us to check availability. Sessions are scheduled in the afternoon and evening, after school and work.",
  },

  order: ["proofs", "story", "approach", "services", "team", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "What ages do you serve?",
      a: "We serve children across a range of ages. Contact us to talk through your child's situation and fit.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We accept Maryland Medicaid, CareFirst BlueCross BlueShield and UnitedHealthcare. We help with verification and authorization, so call us to talk through your plan.",
    },
    {
      q: "What does in-home ABA therapy look like?",
      a: "A trained technician works one-on-one with your child at home, using play-based learning and structured activities from your child's treatment plan, with regular oversight from a BCBA.",
    },
    {
      q: "What is the difference between an RBT and a BCBA?",
      a: "An RBT works directly with your child one-on-one, under supervision. A BCBA is a master's-level clinician who conducts assessments, designs the plan and oversees your child's care.",
    },
    {
      q: "How is progress measured?",
      a: "We collect data every session. Your child's BCBA reviews it regularly to track progress and adjust treatment, and you receive regular updates.",
    },
    {
      q: "Do you work with schools?",
      a: "Yes, with your consent. We can coordinate goals, share progress and consult on strategies.",
    },
    {
      q: "Is there a waitlist?",
      a: "Availability varies. We recommend reaching out early so we can give you accurate timing.",
    },
    {
      q: "What is your cancellation policy?",
      a: "We ask for 24 hours' notice when possible. The details are discussed during intake.",
    },
  ],

  start: {
    title: "Let's build a brighter chapter together",
    body: "Apply in under 60 seconds. We'll respond within one business day with next steps tailored to your family.",
    formTitle: "Apply for services",
    formIntro: "Our office is open Monday to Friday, 8 am to 4 pm.",
  },

  footer: [
    ["Services", ["In-home ABA", "Assessment & planning", "Parent training", "BCBA supervision"]],
    ["Service areas", ["Montgomery County", "Prince George's County", "Baltimore County", "Baltimore City", "Anne Arundel County", "Frederick County"]],
    ["Company", ["About us", "Leadership team", "FAQ", "Resources", "Blog", "Careers", "Contact"]],
  ],
  copyrightName: "Ahead ABA",
  previewNote:
    "The leadership photos are your own. The other images are the ones already on your site, with their text badges cropped out, and the BCBA supervision photo is a placeholder.",
};

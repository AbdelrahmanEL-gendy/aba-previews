import type { Tenant } from "./types";

// Facts read from bestbudsaba.com on Dec 12 2026: home, /who-we-are (mission and the eight staff bios),
// /what-we-do, /where-we-are-nevada, /where-we-are-colorado, /aba-insurance-coverage, /contact-us,
// /get-free-assessment, /careers and /resources.
// The site has no founder story and no reviews, so neither section is used. The CEO is not named on the site.
// Hero: the brief asked for "split". Their only own photos are the eight staff headshots (every other image on
// the site is Envato stock, including the Who We Are photo, so none of it is reused). Split still works: its one
// large framed photo is Patrick Gray's headshot (1124x1500), the only male staff photo.
// Headshots are matched by position on /who-we-are: 1001939311 = Jairin, pgheadshot = Patrick,
// Brittany-Archuleta-1 = Brittany, 1002473617 = Candi, 1002499552 = Tatiana, Melissa-Z = Melissa,
// amy-naffa-pic = Amy, Vita-Langston = Vita. Modesty crops to head and hair: Jairin, Brittany, Candi,
// Tatiana, Melissa (see NOTES.md). The approach photo is a strip of three of their own headshots.
// Placeholders (Unsplash, service cards only): 1714646793442-a13d6dee38ba (home), 1758612898716-fa346091b21e
// (school), 1758687126441-faf2b924b390 (parents), 1532330393533-443990a51d10 (early intervention),
// 1758687126981-417a59c589a9 (language), 1764616676739-57db6e5c00ee (play).
// Brand colours from the brief and logo: navy #1F2D44, amber #EFAE42, red #DB4443, blue #11A4D0.

const t = (p: string) => `/t/best-buds-aba/${p}`;

export const bestBudsAba: Tenant = {
  slug: "best-buds-aba",
  name: "Best Buds ABA",
  source: "https://bestbudsaba.com",
  readOn: "Dec 12 2026",

  // Transparent colour logo with the tagline "Supporting growth, celebrating milestones"
  logo: { src: t("logo.png"), width: 742, height: 232, alt: "Best Buds ABA" },
  motif: "plain",
  font: "fredoka",
  theme: {
    brand: "#1f2d44",
    onBrand: "#ffffff",
    onBrandMuted: "#cbd6e8",
    brandDeep: "#0b6f8f",
    soft: "#e8f6fb",
    accent: "#efae42",
    accentHover: "#f5bf62",
    onAccent: "#1f2d44",
    accentSoft: "#fdf2dd",
    ink: "#1f2d44",
    ink2: "#4d5a70",
    line: "#dce4ee",
    deep: "#172236",
    onDeepMuted: "#bac6da",
  },

  contact: {
    phone: "866-487-7789",
    phoneHref: "tel:+18664877789",
    email: "info@bestbudsaba.com",
  },
  primaryAction: "Get a free assessment",

  nav: [
    { href: "#services", label: "What we do" },
    { href: "#team", label: "Who we are" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Where we are" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    // Their mission line, from the homepage and Who We Are
    lead: "Everyone needs a",
    highlight: "Best Bud",
    sub: "In-home ABA therapy for children with autism in Nevada and Colorado, with personalized care, meaningful progress and real support for your whole family. No waitlist.",
    background: {
      src: t("hero-home-r.jpg"),
      alt: "A young boy choosing toys from a shelf in a bright playroom at home (placeholder photo)",
      position: "60% 40%",
      mobilePosition: "62% 40%",
    },
    finderTitle: "Where we provide care",
  },

  areas: [
    { name: "Las Vegas" },
    { name: "Henderson" },
    { name: "North Las Vegas" },
    { name: "Reno" },
    { name: "Carson City" },
    { name: "Denver" },
    { name: "Colorado Springs" },
    { name: "Aurora" },
    { name: "Littleton" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
  ],

  proofs: [
    { icon: "calendar", label: "No waitlist. Now accepting new families" },
    { icon: "home", label: "ABA therapy in your living room" },
    { icon: "users", label: "RBTs and BCBAs working together" },
    { icon: "shield", label: "We handle insurance from start to finish" },
  ],

  approach: {
    // Homepage: "Why should we be friends?"
    title: "Why should we be friends?",
    body: "Because we're friendly. But that's just the beginning. Our team of passionate RBTs and BCBAs is invested in your child's success as much as you are. We're more than providers; we're partners, offering support, encouragement and care for your entire family.",
    photo: {
      src: t("approach-team.jpg"),
      alt: "Headshots of three Best Buds clinicians: Jairin Dela Cruz, Patrick Gray and Amy Naffa",
    },
    points: [
      ["Therapy where they feel safest", "Our team comes to you, so your child learns and practices new skills in their natural environment, the place they feel safest."],
      ["It starts with an assessment", "Our RBTs and BCBAs work together to create the right ABA therapy plan for your child, beginning with a free assessment."],
      ["Every milestone is celebrated", "Every new skill sparks joy. Your child's accomplishments are ours too. That's just how we do things here."],
      ["Support for parents, no matter what", "An ASD diagnosis isn't the end, it's the beginning of a journey. Our guides and resources help you decode the abbreviations and find your way."],
    ],
  },

  services: {
    title: "Something for everyone",
    intro: "Expert ABA therapy in your living room, at school and in everyday life, built around your child's goals.",
    layout: "grid",
    items: [
      {
        id: "home",
        short: "Home-based therapy",
        title: "Home-based therapy",
        body: "Personalized, one-on-one therapy in the comfort of your child's home, so new skills are applied in their natural environment.",
        photo: t("svc-home.jpg"),
        alt: "An adult and a young boy building with colorful blocks on a living room rug (placeholder photo)",
      },
      {
        id: "school",
        short: "School-based therapy",
        title: "School-based therapy",
        body: "Our therapists work directly with your child at school, to help them succeed academically and socially in their educational setting.",
        photo: t("svc-school.jpg"),
        alt: "A boy in glasses writing in a notebook at a desk stacked with books (placeholder photo)",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training",
        body: "We equip parents and caregivers with the tools and strategies they need to support their child's development and manage behaviors effectively.",
        photo: t("svc-parents.jpg"),
        alt: "A father reading at the table while his son writes in a notebook beside him (placeholder photo)",
      },
      {
        id: "early",
        short: "Early intervention",
        title: "Early intervention",
        body: "Intensive support for young children, to build foundational skills and improve developmental outcomes as early as possible.",
        photo: t("svc-early.jpg"),
        alt: "A small child's hands pushing two toy cars across a table (placeholder photo)",
      },
      {
        id: "language",
        short: "Language acquisition",
        title: "Language acquisition",
        body: "Programs that help children develop both receptive (understanding) and expressive (using) language skills.",
        photo: t("svc-language.jpg"),
        alt: "A father and son reading a book together on the couch (placeholder photo)",
      },
      {
        id: "play",
        short: "Play and social skills",
        title: "Play and social skills",
        body: "We help children play with others, share, take turns and build friendships, through structured instruction and practice.",
        photo: t("svc-play.jpg"),
        alt: "A man and a boy building a tower of wooden blocks together (placeholder photo)",
      },
    ],
  },

  team: {
    title: "The smiles behind the success",
    intro: "We're like that one person you love spending time with. Except it's not just one person: we're a full team of passionate RBTs, BCBAs and operations staff that thrive when you do.",
    style: "portrait",
    people: [
      {
        name: "Jairin Dela Cruz, BCBA, LBA, DBH-C",
        role: "Clinical Director, Nevada",
        photo: t("jairin.jpg"),
        alt: "Jairin Dela Cruz",
        bio: "A BCBA since 2015, with a medical degree earned in the Philippines. A family member's autism diagnosis led her to ABA.",
      },
      {
        name: "Patrick Gray, MA, CAS, BCBA",
        role: "Clinical Director, Colorado",
        photo: t("patrick.jpg"),
        alt: "Patrick Gray",
        bio: "Working with children with disabilities since 2011, specializing in social skills training and school-based collaboration.",
      },
      {
        name: "Brittany Archuleta",
        role: "Operations Manager",
        photo: t("brittany.jpg"),
        alt: "Brittany Archuleta",
        bio: "Began in ABA over six years ago as an RBT, and now builds the teams and systems that make that care possible.",
      },
      {
        name: "Candice Delto-Alambatin, M.S., BCBA, LBA",
        role: "Board Certified Behavior Analyst",
        photo: t("candi.jpg"),
        alt: "Candice Delto-Alambatin",
        bio: "Since 2017 has worked with individuals ages 2 through 21 across home, clinic, school and community settings in Nevada.",
      },
      {
        name: "Tatiana Amort, MS, BCBA, LBA",
        role: "Board Certified Behavior Analyst",
        photo: t("tatiana.jpg"),
        alt: "Tatiana Amort",
        bio: "In ABA for more than 10 years, focused on supporting the whole family, not only the client.",
      },
      {
        name: "Melissa Zuniga, M.S., BCBA, LBA",
        role: "Board Certified Behavior Analyst",
        photo: t("melissa.jpg"),
        alt: "Melissa Zuniga",
        bio: "A bilingual BCBA in education and behavioral health since 2006, specializing in early childhood intervention.",
      },
      {
        name: "Amy Naffa, MA, BCBA, LBA",
        role: "Board Certified Behavior Analyst",
        photo: t("amy.jpg"),
        alt: "Amy Naffa",
        bio: "Experienced across home, school and clinical settings, with an emphasis on family partnership and data-driven care.",
      },
      {
        name: "Vita Langston, M.S., BCBA, LBA",
        role: "Board Certified Behavior Analyst",
        photo: t("vita.jpg"),
        alt: "Vita Langston",
        bio: "Focuses on toddler and preschool age kiddos: school readiness, skill-building and parent coaching.",
      },
    ],
  },

  values: {
    // Who We Are, "Our Mission in a Nutshell"
    title: "Our mission in a nutshell",
    items: [
      "Progress your child can feel",
      "Parents who feel comfortable trusting us",
      "Evidence-based ABA",
      "Every milestone celebrated",
      "We support you. No matter what.",
    ],
  },

  steps: {
    title: "As simple as it sounds",
    intro: "Here's how to get started with Best Buds ABA. Our team responds quickly.",
    items: [
      { title: "Connect with us", body: "Reach out with some basic information so our team can start building your child's plan. We'll be in touch right away." },
      { title: "Verify paperwork", body: "We handle insurance and documentation to make things simple and stress-free. This process goes quickly too." },
      { title: "Begin ABA therapy at home", body: "You'll be assigned a dedicated client coordinator to help with scheduling. This is where real progress happens." },
    ],
  },

  where: {
    title: "Home-based ABA across Nevada and Colorado",
    body: "Our team is located throughout both states, making ABA services more accessible where your child is most comfortable: right in your own home. From Southern Nevada to Reno and Elko, and from Denver to Colorado Springs.",
    office: {
      label: "Nevada office",
      lines: ["11500 S Eastern Ave", "Henderson, NV 89052", "702.789.0788"],
    },
    extra: "Colorado office: 1001 Bannock St., Denver, CO 80204, 720.900.4541.",
  },

  order: ["proofs", "approach", "services", "team", "values", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "Do you have a waitlist?",
      a: "No. We're now accepting new families in Nevada and Colorado.",
    },
    {
      q: "Where do therapy sessions happen?",
      a: "In your home, so your child can learn and thrive in the place they feel safest. Our therapists can also work directly with your child at school.",
    },
    {
      q: "Do you take insurance?",
      a: "Yes. In Nevada we work with Aetna, Anthem BCBS, Ambetter, Nevada Medicaid, Molina, SilverSummit and TRICARE. In Colorado we work with Anthem BCBS, Cigna, Kaiser Permanente, Colorado Medicaid and TRICARE. We handle insurance from start to finish: verifying benefits, getting approvals and answering your questions.",
    },
    {
      q: "What will it cost?",
      a: "Your plan may include deductibles, copays or coinsurance, and coverage can vary. Many families in Nevada and Colorado receive significant coverage for ABA therapy, and we guide you through it all.",
    },
    {
      q: "How does ABA therapy work?",
      a: "ABA therapy teaches new skills by breaking them down into small, easy steps and rewarding the behaviors we want to see more of. Therapists carefully watch how your child is doing and change the plan as needed.",
    },
    {
      q: "How do we get started?",
      a: "Contact us and ask for a free assessment. Our team will help verify your insurance and guide you through the next steps.",
    },
  ],

  start: {
    title: "It gets easier from here",
    body: "We know the first step is the hardest. Reach out today. We're here when you're ready, and we'll be with you every step of the way. That's what Best Buds do.",
    formTitle: "Get a free assessment",
    formIntro: "Our team will help verify your insurance and guide you through the next steps.",
  },

  footer: [
    ["What we do", ["Home-based therapy", "School-based therapy", "Parent training", "Early intervention", "Language acquisition"]],
    ["Where we are", ["Nevada", "Colorado", "Insurance"]],
    ["Who we are", ["Our team", "Parent resources", "Careers", "Contact us"]],
  ],
  copyrightName: "Best Buds ABA",
  previewNote: "The team headshots, logo and words are your own. The opening photo and the six service photos are placeholder stock images until we use photos of your own sessions.",
};

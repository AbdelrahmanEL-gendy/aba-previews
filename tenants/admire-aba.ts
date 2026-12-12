import type { Tenant } from "./types";

// Facts read from admireabatherapy.com on Dec 12 2026: home, /about-us, /services and its six service
// pages (/in-home-aba-therapy, /diagnostic-services, /early-intervention, /weekend-aba-therapy,
// /daycare-aba-therapy, /parent-training), /locations, /insurance-coverage (and its Maryland Medicaid,
// CareFirst and UnitedHealthcare pages), /careers, /contact-us, /blog and the nine city pages the
// homepage lists (Baltimore, Severn, Ellicott City, Laurel, Rockville, Dundalk, Silver Spring,
// Frederick, Annapolis). Email decoded from the site's Cloudflare-protected mailto.
// Their About page is a headline, a few lines and three promises (listening, taking progress
// personally, following through), with no founder story or team, so `story` and `team` are left out.
// Reviews are left out on purpose: the site carries three different sets of family quotes whose names
// and towns don't match each other, plus theme demo leftovers ("Sacred Flow, Bali"), so none can be
// relied on as real families' words.
// Photos: every image on their site is stock with the brand's lime swirl baked into it (or blog
// covers with the logo on them), and the three blog-author headshots are stock too. So every photo
// here is an Unsplash placeholder, labelled as such in its alt text and in previewNote. Unsplash IDs:
// hero photo-1729188180247-236c39e8200e (was 1d37rZPIYsE, same shoot as EdenPath), approach sjSOXEV_kmY, in-home y9pMx9QwaP8, daycare LgPGzbVmD-o, weekend
// TciuHvwoK0k, early Xz7MMD5tZwA, diagnostic PvLTvQBu58c, school j2SfdG8rR2Y, where 4wjfQS6_Svs.
// Logo: their own Admire-ABA-Therapy-Color.png (transparent). Colours are theirs: #00413d green,
// #b3d0ce sage, #f8f3ed cream, #d2e51f lime.

const t = (p: string) => `/t/admire-aba/${p}`;

export const admireAba: Tenant = {
  slug: "admire-aba",
  name: "Admire ABA Therapy",
  source: "https://admireabatherapy.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 1600, height: 630, alt: "Admire ABA Therapy" },
  motif: "plain",
  font: "fraunces",
  theme: {
    brand: "#00413d",
    onBrand: "#ffffff",
    onBrandMuted: "#c9dfdd",
    brandDeep: "#00413d",
    soft: "#f8f3ed",
    accent: "#d2e51f",
    accentHover: "#c2d512",
    onAccent: "#00413d",
    accentSoft: "#eef5cf",
    ink: "#0f2523",
    ink2: "#45595a",
    line: "#e6dfd5",
    deep: "#002e2b",
    onDeepMuted: "#b3d0ce",
  },

  contact: {
    phone: "410-575-3396",
    phoneHref: "tel:+14105753396",
    email: "info@admireabatherapy.com",
    address: ["400 East Pratt Street, 8th Floor", "Baltimore, MD 21202"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Locations" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    // Homepage headline: "We show up like family"
    lead: "We show up",
    highlight: "like family",
    sub: "Personalized ABA therapy for children with autism across Maryland, at home, at daycare, out in the community and on weekends.",
    background: {
      src: t("hero-beach.jpg"),
      alt: "A father and his young son exploring rock pools together at the beach (placeholder photo)",
      position: "62% 60%",
      mobilePosition: "70% 60%",
    },
    finderTitle: "Find your Maryland community",
  },

  // The nine communities the homepage lists under "ABA therapy across Maryland"
  areas: [
    { name: "Baltimore" },
    { name: "Severn" },
    { name: "Ellicott City" },
    { name: "Laurel" },
    { name: "Rockville" },
    { name: "Dundalk" },
    { name: "Silver Spring" },
    { name: "Frederick" },
    { name: "Annapolis" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At daycare" },
    { icon: "trees", label: "Out in the community" },
    { icon: "calendar", label: "On weekends" },
  ],

  proofs: [
    { icon: "shield", label: "In network with Maryland Medicaid and CareFirst" },
    { icon: "award", label: "A BCBA oversees every child's care" },
    { icon: "calendar", label: "Weekend and evening sessions" },
    { icon: "pin", label: "From Baltimore to Bethesda, all of Maryland" },
  ],

  // About page: "Let us take care of the details."
  approach: {
    title: "Let us take care of the details",
    body: "Insurance forms, coverage checks, endless paperwork. We know that side of therapy can feel overwhelming, so we take it off your plate. Our team manages approvals, billing and communication with your provider, so you can stay focused on your child's progress.",
    photo: { src: t("approach-table.jpg"), alt: "A girl working at a small table with two adults, one reading through a blue folder (placeholder photo)" },
    points: [
      ["A BCBA on every case", "Every child has a Board Certified Behavior Analyst overseeing their care, with regular check-ins and data-driven progress tracking. If something isn't working, we adjust."],
      ["Parent training", "We share the strategies, language and tools your child's team uses, so you can respond with confidence in the moments that catch you off guard."],
      ["School advocacy", "We stand with you through IEP meetings, evaluations and conversations with teachers, from Montgomery County to Baltimore City."],
      ["Your family's language", "Many Maryland families speak Spanish, Amharic, Tigrinya, Korean, Vietnamese or other languages at home. We support communication in the language your child actually uses."],
    ],
  },

  services: {
    layout: "grid",
    title: "Built around your child and your week",
    intro: "Every family in Maryland is different. Every child is different. We build our services around that.",
    items: [
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA therapy",
        body: "Home is where your child feels most like themselves, so that's where we start. Sessions happen in real moments: mealtime, getting dressed, playing with a sibling.",
        photo: t("svc-in-home.jpg"),
        alt: "A smiling toddler in a blue hoodie sitting on a patterned rug in front of a sofa (placeholder photo)",
      },
      {
        id: "daycare",
        short: "Daycare-based ABA",
        title: "Daycare-based ABA",
        body: "We bring therapy to the daycare your child already attends. An RBT works alongside caregivers on social skills, communication and routines, with BCBA oversight. No extra trips.",
        photo: t("svc-daycare.jpg"),
        alt: "Young children sitting on small wooden chairs at a table in a daycare room (placeholder photo)",
      },
      {
        id: "weekend",
        short: "Weekend ABA",
        title: "Weekend ABA therapy",
        body: "For families who can't fit therapy into the weekday routine. The same BCBA-supervised sessions on Saturdays and Sundays, during breakfast, park trips and errands.",
        photo: t("svc-weekend.jpg"),
        alt: "Three children playing with toy trucks in a sandbox at a park (placeholder photo)",
      },
      {
        id: "early",
        short: "Early intervention",
        title: "Early intervention",
        body: "For children often between 18 months and 5 years, when the brain is most ready to grow. We focus on the foundations: communication, connection and independence.",
        photo: t("svc-early.jpg"),
        alt: "A toddler stacking colorful letter blocks into a tower (placeholder photo)",
      },
      {
        id: "diagnostic",
        short: "Diagnostic services",
        title: "Help getting a diagnosis",
        body: "Not sure where to start? We connect Maryland families with trusted clinicians for autism evaluations and walk you through what to expect, so you're never figuring it out alone.",
        photo: t("svc-diagnostic.jpg"),
        alt: "A little boy sitting at a table and stacking wooden word blocks (placeholder photo)",
      },
      {
        id: "school",
        short: "School advocacy",
        title: "School support and advocacy",
        body: "With BCBA supervision, we help you communicate with teachers and school staff, join IEP meetings and work on classroom strategies so your child is fully supported.",
        photo: t("svc-school.jpg"),
        alt: "A boy in glasses sitting at his desk in a classroom with a pencil in his hand (placeholder photo)",
      },
    ],
  },

  where: {
    title: "ABA therapy across Maryland",
    body: "From Baltimore to Bethesda, from Hagerstown to the Eastern Shore. Our team meets children at home, at school, in daycare and out in the places where everyday life happens: the grocery store, the playground, the library.",
    office: {
      label: "Our office",
      lines: ["400 East Pratt Street, 8th Floor", "Baltimore, MD 21202"],
    },
    extra: "We also serve Towson, Bethesda, Gaithersburg, Germantown, Columbia, Bowie, College Park, Glen Burnie, Hagerstown, Salisbury and more. Don't see your city? Contact us. We cover all of Maryland. Indiana and North Carolina are coming soon.",
    photo: { src: t("where-grocery.jpg"), alt: "A father pushing his son in a shopping cart down a supermarket aisle (placeholder photo)" },
  },

  // About page and Locations page: "What families can count on"
  values: {
    title: "What families can count on",
    items: ["We start by listening", "We take progress personally", "We follow through", "We keep adjusting until it works"],
  },

  // About page headline
  voice: {
    quote: "We don’t just care. We commit.",
    name: "Admire ABA Therapy",
    role: "our promise to every Maryland family",
  },

  steps: {
    title: "Getting started with ABA therapy in Maryland",
    intro: "We make the first steps simple, so you can focus on your child.",
    items: [
      { title: "Reach out", body: "Call 410-575-3396 or send a message. We answer your questions and walk you through what to expect, with no pressure." },
      { title: "Verify your coverage", body: "We check your insurance benefits and handle the paperwork, so you know what's covered before anything begins." },
      { title: "Initial assessment", body: "A BCBA meets your child, gets to know their strengths and needs, and builds a personalized treatment plan." },
      { title: "Begin therapy", body: "Your child starts in the setting that fits your family, with regular progress tracking and check-ins along the way." },
    ],
  },

  order: ["proofs", "approach", "services", "where", "values", "voice", "how", "faq", "start"],

  faqs: [
    {
      q: "Does insurance cover ABA therapy in Maryland?",
      a: "We are in network with Maryland Medicaid and CareFirst BlueCross BlueShield. Plans in network include Aetna Better Health of Maryland, CareFirst Community Health Plan Maryland, Jai Medical Systems, Kaiser Permanente, Maryland Physicians Care, MedStar Family Choice, Priority Partners, UnitedHealthcare Community Plan and Wellpoint Maryland. Other commercial plans are reviewed one at a time, and we give you an honest answer before you commit to anything.",
    },
    {
      q: "Do I need an autism diagnosis first?",
      a: "Most insurance plans require one to authorize ABA therapy. If your child doesn't have one yet, that's okay. We walk you through the evaluation process and connect you with the right clinicians.",
    },
    {
      q: "Where does therapy take place?",
      a: "Wherever your child is most comfortable: at home, at daycare, at school and out in the community across Maryland. Weekend and evening sessions are available too.",
    },
    {
      q: "How many hours will my child need?",
      a: "It depends on your child. Many children benefit from somewhere between 10 and 25 hours per week, and your BCBA recommends a specific number based on your child's goals and what insurance authorizes.",
    },
    {
      q: "How soon can my child start?",
      a: "Once your coverage is approved and the initial assessment is complete, most families begin within a few weeks.",
    },
    {
      q: "What ages do you work with?",
      a: "Children and young people from early childhood through age 21, including early intervention for the youngest, often starting around 18 months.",
    },
    {
      q: "How involved are parents?",
      a: "Very. You know your child best. We keep you updated, show you what's working and teach simple ways to help at home. Therapy works best when we work together.",
    },
  ],

  start: {
    title: "Get in touch with a team that never gives up",
    body: "Tell us a little about your child. Our team will reach out to answer your questions, check your coverage and explain the next steps.",
    formTitle: "Start ABA therapy",
    formIntro: "Whatever your child needs, we find the way to make it happen.",
  },

  footer: [
    ["Services", ["In-home ABA", "Parent training", "Daycare-based ABA", "Weekend ABA", "Early intervention", "Diagnostic services"]],
    ["Insurance", ["Maryland Medicaid", "CareFirst", "UnitedHealthcare"]],
    ["About", ["About us", "Locations", "Blog", "Careers", "Contact us"]],
  ],
  copyrightName: "Admire ABA Therapy",
  previewNote: "Every photo here is an Unsplash placeholder (hero, the table photo, the six service cards and the grocery store), because the images on your current site are stock with the swirl built in. The words, services, insurance list and steps come from your own pages.",
};

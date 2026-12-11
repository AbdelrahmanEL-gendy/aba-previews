import type { Tenant } from "./types";

// Facts read from abatherapypartners.com (home, /our-approach-1, /the-team-1, /about-us and the
// homepage meta description) on Dec 12 2026. Team headshots are from their team page.
// Their site has no photos of clients, so the activity photos here are free Unsplash images,
// marked as placeholders in the footer. Service descriptions beyond their own bullet list are
// our draft copy for them to review.

const t = (p: string) => `/t/aba-therapy-partners/${p}`;

export const abaTherapyPartners: Tenant = {
  slug: "aba-therapy-partners",
  name: "ABA Therapy Partners",
  source: "https://abatherapypartners.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo-can.png"), width: 392, height: 400, alt: "", wordmark: "ABA Therapy Partners" },
  motif: "chalk",
  font: "poppins",
  theme: {
    brand: "#171918",
    onBrand: "#f7f6f2",
    onBrandMuted: "#c9cdca",
    brandDeep: "#b0182f",
    soft: "#f1f3f2",
    accent: "#d22a3f",
    accentHover: "#b81f33",
    onAccent: "#ffffff",
    accentSoft: "#fbe9eb",
    ink: "#151716",
    ink2: "#4b5150",
    line: "#dfe3e1",
    deep: "#171918",
    onDeepMuted: "#c9cdca",
  },

  contact: {
    phone: "661-418-5396",
    phoneHref: "tel:+16614185396",
    email: "info@abatherapypartners.com",
    fax: "323-596-0031",
    address: ["26893 Bouquet Canyon Road #C121", "Santa Clarita, California 91350"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Service area" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "Empowering all persons to live their",
    highlight: "purpose",
    tail: "with dignity and joy",
    sub: "Human-centered ABA therapy for children, teens and adults, at home and by telehealth across California.",
    photos: [
      { src: t("blocks-dad.webp"), alt: "A father and son building a tower of colorful blocks on the floor (placeholder photo)" },
      { src: t("coloring.webp"), alt: "An adult and a child coloring together at a small table (placeholder photo)" },
      { src: t("rainbow.webp"), alt: "Two young girls fitting wooden rainbow arches into a frame (placeholder photo)" },
    ],
    finderTitle: "Find care in your area",
  },

  areas: [
    { name: "Santa Clarita Valley" },
    { name: "San Fernando Valley" },
    { name: "Ventura County" },
    { name: "Santa Barbara County" },
    { name: "Bay Area" },
    { name: "Sacramento" },
    { name: "Antelope Valley" },
    { name: "San Bernardino" },
    { name: "High Desert" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "video", label: "By telehealth, when appropriate" },
  ],

  proofs: [
    { icon: "users", label: "All ages welcome, children to adults" },
    { icon: "home", label: "In-home and telehealth services" },
    { icon: "award", label: "70+ years of experience" },
    { icon: "pin", label: "Nine regions across California" },
  ],

  approach: {
    title: "We believe everyone has something special to offer",
    body: "We get to know you, your loved one, and your hopes and dreams for them. We help them recognize their purpose, so they can share it with the world. Your loved one deserves that opportunity, and your family deserves the peace of mind.",
    photo: { src: t("parents.webp"), alt: "Parents sitting on the floor watching their child play with wooden blocks (placeholder photo)" },
    points: [
      ["Human-centered client focus", "Every program is tailored to the individual, to achieve goals that are meaningful to them."],
      ["A team-centric culture", "A talented group of people with the intention to make a difference, focused on a common goal."],
      ["Continuity of care", "We support our clinicians with the best culture and tools. That retention means better continuity of care and long-term results."],
      ["Clinical and operational expertise", "Clinical best practices and robust technology, so care runs smoothly for families."],
    ],
  },

  services: {
    title: "Human-centered services for every stage of life",
    intro: "All programs are tailored to each individual client, to achieve meaningful goals.",
    draft: true,
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "ABA therapy, standard and complex cases",
        body: "Individualized Applied Behavior Analysis for children ages 3 to 17, transitional age groups and adults, at home or by telehealth, for standard and complex cases alike.",
        photo: t("coloring.webp"),
        alt: "An adult and a child coloring together at a small table (placeholder photo)",
      },
      {
        id: "assess",
        short: "Assessments",
        title: "Assessments that start with your hopes",
        body: "Every program begins by getting to know your loved one: their strengths, their needs and the goals your family has for them.",
        photo: t("assessment.webp"),
        alt: "A young boy exploring a tray of wooden objects at a table (placeholder photo)",
      },
      {
        id: "adaptive",
        short: "Adaptive skills training",
        title: "Adaptive skills for everyday life",
        body: "Practical skills for daily living, practiced in the setting where they are used, so independence grows at home first.",
        photo: t("drawing.webp"),
        alt: "A mother and son drawing together on the sofa (placeholder photo)",
      },
      {
        id: "coaching",
        short: "Life skills coaching",
        title: "Life skills coaching with behaviorally trained coaches",
        body: "One-on-one coaching from coaches trained in behavioral methods, focused on the skills that matter most to each client.",
        photo: t("kitchen.webp"),
        alt: "A woman preparing food in a kitchen while a girl watches (placeholder photo)",
      },
      {
        id: "adulthood",
        short: "Preparing for Adulthood",
        title: "The Preparing for Adulthood program",
        body: "A program for teens and young adults, building toward the independence and confidence that adult life asks for.",
        photo: t("baking.webp"),
        alt: "Two girls baking together in a kitchen (placeholder photo)",
      },
      {
        id: "living",
        short: "Supported living",
        title: "Supported living services",
        body: "Support for adults living as independently as possible, built around their own goals and routines.",
        photo: t("parents.webp"),
        alt: "A family playing together on the floor at home (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "Getting started is simple",
    intro: "We get to know you first. Here is what happens after you reach out.",
    items: [
      { title: "Reach out", body: "Call 661-418-5396 or send an inquiry. Our intake team will walk you through the next steps." },
      { title: "We get to know you", body: "Your loved one, your family, and your hopes and dreams for them." },
      { title: "A program built for them", body: "A tailored program with meaningful goals, delivered at home or by telehealth." },
    ],
  },

  where: {
    title: "Serving clients all across California",
    body: "In-home services across nine regions, with telehealth available when appropriate.",
    office: {
      label: "Main office",
      lines: ["26893 Bouquet Canyon Road #C121", "Santa Clarita, California 91350"],
    },
  },

  team: {
    title: "The people behind your care",
    intro: "A clinical and operations team led by founders with healthcare workforce and clinical backgrounds.",
    people: [
      { name: "Paul Borda", role: "Founding Partner and CEO", photo: t("paul.webp"), alt: "Paul Borda" },
      { name: "Vanessa Angulo, BCBA", role: "Clinical Director", photo: t("vanessa.webp"), alt: "Vanessa Angulo" },
      { name: "Sharon Clark, BCBA", role: "Associate Clinical Director", photo: t("sharon.webp"), alt: "Sharon Clark" },
      { name: "Jason Chafik Abou-Samra", role: "Founding Partner, Growth", photo: t("jason.webp"), alt: "Jason Chafik Abou-Samra" },
    ],
  },

  values: {
    title: "What we live by",
    items: [
      "Do no harm",
      "Be kind",
      "Be honest (even when it's hard)",
      "Keep your promises",
      "Be persistent",
      "Support the growth of clients and teammates",
      "Show integrity",
      "Show your gratitude",
      "Model empathy and dignity for all",
      "Share the credit",
      "Have fun!",
    ],
  },

  faqs: [
    {
      q: "Who do you work with?",
      a: "All ages are welcome: children ages 3 to 17, transitional age groups and adults, with standard and complex cases.",
    },
    {
      q: "Where do services take place?",
      a: "All services are provided in-home and/or by telehealth, across Santa Clarita Valley, San Fernando Valley, Ventura County, Santa Barbara County, the Bay Area, Sacramento, Antelope Valley, San Bernardino and the High Desert.",
    },
    {
      q: "What services do you offer?",
      a: "ABA therapy, assessments, adaptive skills training, life skills coaching with behaviorally trained coaches, supported living services, and our Preparing for Adulthood program for teens and young adults.",
    },
    {
      q: "What makes ABA Therapy Partners different?",
      a: "Our team-centric culture. We support our clinicians with the best culture and tools so they can do their work efficiently and with joy, which means better continuity of care and long-term results for your family.",
    },
    {
      q: "How do we get started?",
      a: "Call 661-418-5396, email info@abatherapypartners.com or request a call back below.",
    },
  ],

  start: {
    title: "Your loved one deserves that opportunity",
    body: "Tell us a little about who you're looking for care for, and our team will call you to talk through services, availability and next steps.",
    formTitle: "Request a call back",
    formIntro: "Leave your details and someone from our team will contact you shortly.",
  },

  footer: [
    ["Services", ["ABA therapy", "Assessments", "Adaptive skills training", "Life skills coaching", "Preparing for Adulthood", "Supported living"]],
    ["Service area", ["Santa Clarita Valley", "San Fernando Valley", "Ventura County", "Santa Barbara County", "Bay Area", "Sacramento"]],
    ["Company", ["Our approach", "The team", "About us", "Join us", "Blog", "Contact us"]],
  ],
  copyrightName: "ABA Therapy Partners",
  previewNote: "Activity photos are placeholders until we use your own. Team photos are from your current site.",
};

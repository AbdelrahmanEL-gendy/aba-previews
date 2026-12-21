import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from clarityaba.com (WordPress.com), the South Hadley and Holyoke, Massachusetts
// practice's own site: home, /about-clarity-aba (Our Team), /services, /in-home-aba, /social-groups,
// /parent-coaching-services, /school-consultation-services, /precision-teaching, /locations-we-serve, /careers and
// /contact-us. Every fact and photo is logged with its page URL in aba-previews-src/clarity-aba/NOTES.md.
// Photos: the headshots are their own (Our Team). The hero, values, intro, service and area photos are the images
// already on their site (the header photo, home "Our Mission" photo and the service page images, mostly stock).
// Team: their page shows 17 people. Kelley St. Clair leads the story with her own letter; the grid shows the five
// other BCBAs and the three RBT supervisors and lead RBT, and the intro names the rest of the team. Only Kelley,
// Olivia and Nicole have written bios, so the grid shows roles and credentials, not bios.
// The site names no insurers (only that children diagnosed with autism or Down syndrome are eligible for
// insurance-funded services), so there is no insurance section. No reviews are published.
// The homepage waitlist sentence is missing a word ("in home ABA for who are available"); it is written whole here.
// Logo: their own wordmark banner (untitled-design10.png, the home header image), keyed out of its pale aqua
// background to a transparent PNG and trimmed. Colours: the logo navy (#21569d), teal (#57cbcf) and pale aqua.

const t = (p: string) => `/t/clarity-aba/${p}`;

export const clarityAba: Tenant = {
  slug: "clarity-aba",
  name: "Clarity ABA",
  source: "https://clarityaba.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 1204, height: 263, alt: "Clarity ABA, precision teaching and autism care" },
  motif: "plain",
  font: "fraunces",
  theme: {
    brand: "#21569d",
    onBrand: "#ffffff",
    onBrandMuted: "#d3e2f4",
    brandDeep: "#21569d",
    soft: "#e6f6f7",
    accent: "#57cbcf",
    accentHover: "#43bdc2",
    onAccent: "#0d2a4d",
    accentSoft: "#d5f3f5",
    ink: "#14233a",
    ink2: "#4a5a70",
    line: "#d6e6ea",
    deep: "#143a6b",
    onDeepMuted: "#c2d6ee",
  },

  contact: {
    phone: "(413) 537-3194",
    phoneHref: "tel:+14135373194",
    email: "kelley@clarityaba.com",
    fax: "(413) 345-2400",
    address: ["27 E Red Bridge Lane", "South Hadley, MA 01075"],
  },
  primaryAction: "Start new client intake",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our team" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // /services and /in-home-aba: "We help your child build real skills for real life at home and in the community."
    lead: "Real skills for",
    highlight: "real life",
    sub: "Neurodiversity-affirming, assent-based ABA and Precision Teaching for children, families and schools in western Massachusetts. Now accepting new clients for daytime in-home ABA.",
    background: {
      src: t("hero-piggyback.jpg"),
      alt: "A laughing mother carrying her daughter piggyback outdoors",
      position: "72% 30%",
      mobilePosition: "70% 30%",
    },
    finderTitle: "Find your town",
    // Set beside the values list
    photos: [{ src: t("values-hug.jpg"), alt: "A smiling mother hugging her young son", position: "45% 40%" }],
  },

  // /locations-we-serve, "within a 20-30 minute driving radius"
  areas: [
    { name: "South Hadley" },
    { name: "Holyoke" },
    { name: "Chicopee" },
    { name: "Springfield" },
    { name: "West Springfield" },
    { name: "Agawam" },
    { name: "Westfield" },
    { name: "Longmeadow" },
    { name: "East Longmeadow" },
    { name: "Ludlow" },
    { name: "Granby" },
    { name: "Belchertown" },
    { name: "Amherst" },
    { name: "Hadley" },
    { name: "Northampton" },
    { name: "Easthampton" },
    { name: "Southampton" },
    { name: "Hatfield" },
    { name: "Sunderland" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At daycare" },
    { icon: "users", label: "Social groups in Holyoke" },
  ],

  proofs: [
    { icon: "calendar", label: "Accepting new clients for daytime in-home ABA" },
    { icon: "heart", label: "Founded by a mom and BCBA" },
    { icon: "award", label: "Programs designed by licensed BCBAs" },
    { icon: "sparkles", label: "Many plans include Precision Teaching" },
  ],

  // Home "Welcome"
  approach: {
    title: "A practice that affirms neurodiversity",
    body: "We support children in an environment of acceptance, appreciation and curiosity. We assume competence, build from strengths, respect all communication and promote autonomy, so ABA feels fun, comfortable and supportive, and focuses on meaningful life outcomes.",
    photo: { src: t("approach-laughing.jpg"), alt: "A laughing boy in a yellow shirt lying in green leaves" },
    // /in-home-aba
    points: [
      ["Happy, relaxed and engaged", "We practice Today's ABA. Each child's comfort comes first, we avoid aversive experiences, and we reject approaches built on compliance."],
      ["Connection first", "Our first step is a strong personal connection with each child and family. Kids who are happy and relaxed are ready to learn."],
      ["Precision Teaching", "We chart learning on the Standard Celeration Chart, so we know quickly whether a program is working or needs a change."],
      ["Small caseloads", "Licensed BCBAs design and supervise every program, and trained RBTs work one-on-one with your child."],
    ],
  },

  services: {
    layout: "grid",
    title: "How we help",
    intro: "Every plan is individualized, driven by data and peer-reviewed research, and guided by kindness.",
    items: [
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA and Precision Teaching",
        body: "One-on-one sessions at home or at your child's daycare, Monday to Friday, mixing structured and naturalistic teaching with a balance of child-led and adult-led activities.",
        photo: t("svc-in-home.jpg"),
        alt: "A therapist and a smiling boy share a high five at a table",
      },
      {
        id: "social-groups",
        short: "Social groups",
        title: "Social groups in Holyoke",
        body: "Clinician-guided afterschool groups built around children's interests: communication, joining in or opting out, turn taking, flexibility and perspective taking.",
        photo: t("svc-social-groups.jpg"),
        alt: "Four children crouching together outdoors under a tree, smiling",
      },
      {
        id: "parent-coaching",
        short: "Parent coaching",
        title: "Parent coaching and the Balance Program",
        body: "In person or virtual coaching from a BCBA, plus Balance, a 12 to 16 week program for parents of young children with emerging challenging behavior. Start with a free initial consultation.",
        photo: t("svc-parent-coaching.jpg"),
        alt: "Parents and their child talking with a clinician in a bright living room",
      },
      {
        id: "school",
        short: "School consultation",
        title: "School consultation",
        body: "BCBA assessment, consultation, behavior support plans, social group facilitation and 1:1 RBT support for public and private schools and early childhood centers.",
        photo: t("svc-school.jpg"),
        alt: "A woman and a young girl building with wooden blocks at a coffee table",
      },
    ],
  },

  // /in-home-aba, "Common goal areas include..."
  values: {
    title: "Goals we often work on together",
    items: [
      "Communication and language",
      "Safety and self-advocacy",
      "Friendships and play dates",
      "Flexibility and cooperation",
      "Frustration tolerance and self-regulation",
      "Daily routines and activities",
    ],
  },

  // /in-home-aba (eligibility, team) and /contact-us (intake form)
  steps: {
    title: "Getting started",
    intro: "New client intake starts with one short form. We will be in touch as quickly as possible.",
    items: [
      { title: "Complete the intake form", body: "Fill out the new client intake and waitlist request, or call or text us with questions." },
      { title: "Get to know each other", body: "We start by building a strong personal connection with your child and family, so learning feels warm, friendly and fun." },
      { title: "A plan made for your child", body: "A licensed BCBA designs an individualized plan around your child's strengths and your family's goals, often with Precision Teaching." },
      { title: "One-on-one sessions", body: "A trained RBT works with your child at home or daycare, supervised by the BCBA, with schedules built around your family." },
    ],
  },

  where: {
    title: "Serving western Massachusetts",
    body: "We are based in South Hadley and generally serve families within a 20 to 30 minute drive, across Hampden and Hampshire counties. Don't see your town? Contact us to check availability.",
    office: { label: "Our Holyoke office", lines: ["130 Race St.", "Holyoke, MA 01040", "Open by appointment only"] },
    photo: { src: t("where-kids.jpg"), alt: "A circle of laughing children lying on the grass with their heads together" },
  },

  // /about-clarity-aba, Kelley's letter and "About Kelley"
  story: {
    eyebrow: "Our story",
    title: "I founded Clarity ABA to help families like yours and mine",
    paragraphs: [
      "As a mom to a child, now a young man, who has received life-long ABA, and as a BCBA, I've seen great ABA and not-so-good ABA. Too many families are waiting for help, and there is not enough high-quality ABA for all the children in need.",
      "When done well, the science of ABA and the compassion of ABA providers helps children in ways that can seem miraculous. I've seen it help a 5-year-old speak his first words, help one child learn to read and another to play and make friends.",
      "We are here for your family with kindness, empathy, creativity and a powerful science, and to celebrate each child as an individual, perfectly imperfect, just like each and every one of us.",
    ],
    photo: { src: t("team-kelley.jpg"), alt: "Kelley St. Clair, owner and CEO of Clarity ABA", caption: "Kelley St. Clair, founder", position: "50% 20%" },
    signoff: {
      name: "Kelley St. Clair, MA, BCBA, LABA",
      role: "Mom, BCBA since 2012, Owner and CEO",
    },
  },

  // Home "Our Mission"
  voice: {
    quote: "Our mission is to bring exceptional, compassionate ABA and precision teaching to as many children and families as possible.",
    name: "Kelley St. Clair",
    role: "Mom, BCBA, Owner and CEO",
  },

  team: {
    title: "Meet the Clarity team",
    intro: "Our BCBAs and RBT leads, alongside RBTs and behavior technicians Natalie Martinez, Erika Flannery, Amber Brueshaber, Shani Ofray, Eva Przezdziecki, Alison Merrick, Dani Wagner and Gala Sullivan.",
    style: "portrait",
    people: [
      { name: "Olivia Aseltine", role: "Assistant Clinical Director, M.Ed., BCBA, LABA", photo: t("team-olivia.jpg") },
      { name: "Nicole Bosse", role: "Assistant Clinical Director, MA, BCBA, LABA", photo: t("team-nicole.jpg") },
      { name: "Matt Kidrick", role: "Behavior Analyst, MA, BCBA, LABA", photo: t("team-matt.jpg") },
      { name: "Gabrielle Cook", role: "Behavior Analyst, MA, BCBA, LABA", photo: t("team-gabrielle.jpg") },
      { name: "Emily Walker", role: "Behavior Analyst and Consulting Special Education Teacher, M.Ed., BCBA, LABA", photo: t("team-emily.jpg") },
      { name: "Maya Damiano", role: "RBT Supervisor", photo: t("team-maya.jpg") },
      { name: "Rachel Bogert", role: "RBT Supervisor", photo: t("team-rachel.jpg") },
      { name: "Sydney Appel", role: "Lead RBT", photo: t("team-sydney.jpg") },
    ],
  },

  // Footer icons on every page
  socials: [
    { network: "facebook", href: "https://www.facebook.com/profile.php?id=100091197740113" },
    { network: "instagram", href: "https://www.instagram.com/clarityaba/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/93620869/" },
  ],

  faqs: [
    {
      q: "Are you accepting new clients?",
      a: "Yes. We are accepting new clients for in-home ABA who are available for daily sessions at home or at their childcare center between 8:30 AM and 3 PM, Monday through Friday, for 8 to 30 hours a week. Our waitlist for afterschool sessions (3 PM and later) is currently full and closed.",
    },
    {
      q: "Who is eligible for in-home ABA?",
      a: "Any child who needs help learning important life skills, or who is struggling with behaviors that get in the way of safe, successful days. Children diagnosed with autism or Down syndrome are eligible for insurance-funded services.",
    },
    {
      q: "Where do sessions happen?",
      a: "In your home, at your child's daycare and at some afterschool programs in Hampden and Hampshire counties. Social groups meet in person in Holyoke.",
    },
    {
      q: "Can I get help while we wait?",
      a: "Yes. Parent consultation and coaching are available in person or virtually, weekly to monthly, through private payment or insurance for those who qualify. Call or text us, or email Kelley, to ask about availability.",
    },
    {
      q: "What is Precision Teaching?",
      a: "An approach to teaching and data analysis built on the Standard Celeration Chart. It tells us quickly, and with confidence, whether a program is working or needs an adjustment, so every minute of learning counts.",
    },
    {
      q: "Do you work with schools?",
      a: "Yes. We provide BCBA consultation, assessments, social group facilitation and 1:1 RBT support to public and private schools and early childhood centers throughout western Mass. School professionals can reach Kelley at (413) 366-1016.",
    },
    {
      q: "Do you offer coaching for BCBAs?",
      a: "Yes. We provide professional mentorship to BCBAs and fieldwork supervision to ABA graduate students. Contact us to learn more.",
    },
  ],

  start: {
    title: "We can't wait to meet your child",
    body: "Start with our new client intake and waitlist request, or call or text us. Please do not share private health information in this form.",
    formTitle: "New client intake",
    formIntro: "Share your details and we will be in touch as quickly as possible.",
  },

  footer: [
    ["Services", ["In-home ABA", "Social groups", "Parent coaching", "School consultation"]],
    ["Families", ["Service areas", "Our team", "FAQ", "Contact us"]],
  ],
  copyrightName: "St. Clair ABA LLC dba Clarity ABA",
  previewNote: "The logo, team headshots and words are your own. The other photos are the images already on your current site, until we add photos of your own sessions and groups.",
};

import type { Tenant } from "./types";

// Facts read from socialspaceaba.com on Dec 12 2026: home, /day-program-little-explorers (Autism Day
// Program), /teen-social-space (In-School ABA), /careers, /team and the five team pages (Brandon
// Sikes's full bio and quote are on /team/brian-chung). /about, /treatments, /plans-and-pricing, /jobs
// and /parent-aba-training are unedited Wix template pages or empty, so nothing was taken from them.
// No family reviews are published on the site (the careers page quotes staff only), so there is no
// reviews section. The site lists no insurers, so none are named here.
// Photos: the team headshots are their own (from /team, cropped to head and shoulders). Every other
// photo on their site is stock or clip art, so the hero, approach and three service photos are Unsplash
// placeholders, labelled in their alt text and in previewNote. The logo is their own ring logo
// (the colored rings cropped away so the wordmark reads at header size).
// Service descriptions are condensed from their home, day program and in-school pages for them to review.

const t = (p: string) => `/t/social-space-aba/${p}`;

export const socialSpaceAba: Tenant = {
  slug: "social-space-aba",
  name: "Social Space ABA Therapy",
  source: "https://www.socialspaceaba.com",
  readOn: "Dec 12 2026",

  // Black lettering with their red, orange and blue dots, transparent: light backgrounds only
  logo: { src: t("logo.png"), width: 900, height: 152, alt: "Social Space ABA Therapy" },
  motif: "plain",
  font: "quicksand",
  // Their site palette: navy #1A2F44, blue #4F8DCB, orange #FBB040, raspberry #D82B58
  theme: {
    brand: "#1a2f44",
    onBrand: "#ffffff",
    onBrandMuted: "#bdd5ee",
    brandDeep: "#2c64a0",
    soft: "#eaf2fa",
    accent: "#fbb040",
    accentHover: "#fcc163",
    onAccent: "#1a2f44",
    accentSoft: "#fef0d9",
    ink: "#17222e",
    ink2: "#4a5868",
    line: "#d6e2ee",
    deep: "#1a2f44",
    onDeepMuted: "#bdd5ee",
  },

  contact: {
    phone: "479-222-1082",
    phoneHref: "tel:+14792221082",
    email: "info@socialspaceaba.com",
    address: ["Paragould: 1707 Linwood Drive, Suite D", "Springdale: 105 S Blair St"],
  },
  primaryAction: "Get in touch",

  nav: [
    { href: "#services", label: "Programs" },
    { href: "#how", label: "Getting started" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "Where every kid",
    highlight: "shines like a star",
    sub: "ABA therapy in Paragould and Springdale, Arkansas: a fun day program for ages 2 to 8, one-on-one support at school, and training for parents and families.",
    background: {
      src: t("hero-playroom.jpg"),
      alt: "Young children playing with toys on a bright blue rug in a playroom (placeholder photo)",
      position: "38% 62%",
    },
    finderTitle: "Choose your clinic",
  },

  areas: [{ name: "Paragould" }, { name: "Springdale" }],
  settings: [
    { icon: "home", label: "At our clinic" },
    { icon: "school", label: "At school" },
  ],

  proofs: [
    { icon: "users", label: "A one-on-one therapist for every child, all day" },
    { icon: "heart", label: "ABA and family mental health counseling together" },
    // "No Waitlist!" is the title of their home page
    { icon: "clock", label: "No waitlist" },
    { icon: "shield", label: "Locally owned in Arkansas, not a national chain" },
  ],

  approach: {
    title: "Kids learn best while having fun",
    body: "At Social Space, we believe that when kids learn while having fun, the best results can happen. Our mix of ABA therapy, mental health counseling and fun-filled activities helps children reach their fullest potential. We are proud to be the first clinic in Arkansas specializing in both ABA and family mental health counseling.",
    photo: {
      src: t("approach-playmat.jpg"),
      alt: "A toy car on a play mat with young children playing in the background (placeholder photo)",
    },
    points: [
      ["Make friends", "Your child plays alongside other kids all day, each with their own one-on-one therapist, so many good social moments happen every day. Sometimes a child makes a friend for the first time."],
      ["Learning how to learn", "We use your child's interests to build the skills school asks for: staying seated, raising hands, focus and responding to directions."],
      ["Belong", "Every kid is treated with empathy, love and understanding. Our goal is not to change who your child is, but to expand their interests and abilities."],
      ["Fewer challenging behaviors", "Our BCBAs find out why a behavior happens, then teach your child better ways to communicate, and practice them at home, at school and out in the community."],
    ],
  },

  services: {
    title: "Three ways we help your child grow",
    intro: "Everyone on the autism spectrum is unique and has their own interests. That's why every therapy plan at Social Space is built around your child.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "day-program",
        short: "Autism Day Program",
        title: "Autism Day Program",
        body: "For ages 2 to 8: circle time, group social games, art, music and active play around a monthly theme, with a one-on-one therapist beside your child all day.",
        photo: t("svc-day-program.jpg"),
        alt: "Children holding hands and playing a circle game on a sunny lawn (placeholder photo)",
      },
      {
        id: "in-school",
        short: "In-school ABA",
        title: "In-school ABA therapy",
        body: "Our Registered Behavior Technicians work with your child one-on-one in the classroom, to stay engaged, make friends and learn during group instruction. Kids can join our social clubs too: Video Games, Art and Design, Sports and Fitness, Board Games and more.",
        photo: t("svc-in-school.jpg"),
        alt: "A boy in glasses drawing at a classroom desk beside a classmate (placeholder photo)",
      },
      {
        id: "family",
        short: "Parent and family training",
        title: "Parent and family training",
        body: "Support from Board Certified Behavior Analysts and Licensed Professional Counselors, so your family understands autism and has strategies that work at home.",
        photo: t("svc-family.jpg"),
        alt: "A father and his young son laughing together on a couch (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "Getting started is simple",
    intro: "Have a question first? Call 479-222-1082 or email info@socialspaceaba.com and we will talk it through with you.",
    items: [
      { title: "Choose your clinic", body: "Tell us whether Paragould or Springdale suits your family, and share your child's date of birth." },
      { title: "Tell us about the diagnosis", body: "Let us know if your child has a current autism diagnosis. If you need help tracking down the paperwork, or getting a diagnosis appointment scheduled, we can help." },
      { title: "A plan built around your child", body: "Our Board Certified Behavior Analysts build an individualized plan around your child's interests." },
      { title: "Therapy begins", body: "Your child joins our Autism Day Program, or gets one-on-one support in the classroom at school." },
    ],
  },

  where: {
    title: "Two clinics across Arkansas",
    body: "Visit us in Paragould in Northeast Arkansas or in Springdale in Northwest Arkansas. Skills learned at the clinic are practiced at home, at school, at the park, at restaurants, and even at doctor, dentist and haircut visits.",
    office: {
      label: "Our clinics",
      lines: ["1707 Linwood Drive, Suite D", "Paragould, AR 72450", "105 S Blair St", "Springdale, AR 72764"],
    },
    extra: "Each skill your child learns is practiced in other places, with other people, in the real situations where it is needed.",
  },

  story: {
    eyebrow: "Our story",
    title: "Built by someone who grew up here",
    paragraphs: [
      "Brandon Sikes grew up in Fayetteville, Arkansas. He played soccer at John Brown University on an athletic scholarship, then earned his master's in ABA at Northeastern University in Boston.",
      "As a Board Certified Behavior Analyst with over a decade of experience, he has helped start six successful ABA programs in Arkansas, including the first comprehensive ABA clinic in Fort Smith in 2017.",
      "He founded Social Space ABA Therapy in 2023 to bring modern clinics and high quality in-school programs to Northwest Arkansas, Northeast Arkansas and the Fort Smith region.",
      "Our model is built on empowering therapists, with low caseloads, strong mentorship and a workplace that values mental wellness, so children and families get the best care.",
    ],
    photo: {
      src: t("story-brandon.jpg"),
      alt: "Brandon Sikes, founder and CEO of Social Space ABA Therapy, standing by a brick wall",
      position: "center 30%",
    },
    signoff: { name: "Brandon Sikes, MS, BCBA", role: "CEO and Founder" },
  },

  team: {
    // Brandon (CEO) is left out here because his photo already leads the founder story above
    title: "Meet the leadership team",
    intro: "Alongside founder Brandon Sikes, these are the people leading operations, clinical care and outreach.",
    style: "portrait",
    people: [
      { name: "Jason Weatherford", role: "COO", photo: t("team-jason-weatherford.jpg"), alt: "Jason Weatherford" },
      { name: "Paige Sikes, MS, BCBA", role: "Clinical Director", photo: t("team-paige-sikes.jpg"), alt: "Paige Sikes" },
      { name: "Tamela Hedrick, LMSW", role: "CMO", photo: t("team-tamela-hedrick.jpg"), alt: "Tamela Hedrick" },
      { name: "Kerri Garrison, LPC", role: "Clinical Outreach", photo: t("team-kerri-garrison.jpg"), alt: "Kerri Garrison" },
    ],
  },

  voice: {
    quote: "We know that when our clinicians feel fulfilled, supported, and motivated, they create the best possible outcomes for the clients we serve.",
    name: "Brandon Sikes",
    role: "MS, BCBA, CEO",
  },

  values: {
    title: "Goals for today",
    items: ["Unlock potential", "Have fun", "Make friends", "Learn to love learning", "Be loved for being you"],
  },

  order: ["proofs", "approach", "services", "how", "where", "story", "team", "voice", "values", "faq", "start"],

  faqs: [
    {
      q: "What ages is the day program for?",
      a: "Our Autism Day Program is designed for children ages 2 to 8, as a structured pre-school and elementary prep program.",
    },
    {
      q: "Will my child have their own therapist?",
      a: "Yes. Every child has an assigned one-on-one therapist all day, even during group activities.",
    },
    {
      q: "What does a typical day look like?",
      a: "Monthly themes taught in a natural setting: circle time, play and learning centers, art projects, active play, toy play, music and social group games. When a skill needs more focus, a one-on-one session happens in a calm space built around your child's interests.",
    },
    {
      q: "Do you offer therapy at school?",
      a: "Yes. If your child is struggling with behavior at school or finds group instruction hard, our Registered Behavior Technicians can work with your child one-on-one in the classroom.",
    },
    {
      q: "What if my child does not have a diagnosis yet?",
      a: "Tell us when you get in touch. We can help you get a diagnosis appointment scheduled, or help track down diagnostic paperwork you already have.",
    },
    {
      q: "Do you support parents too?",
      a: "Yes. Our parent and family training is led by Board Certified Behavior Analysts and Licensed Professional Counselors who are experts in autism.",
    },
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis is a scientific approach to understanding behavior. It looks at how behavior relates to the environment and uses that to build effective, evidence-based ways of teaching new skills.",
    },
    {
      q: "Where are your clinics?",
      a: "1707 Linwood Drive, Suite D, Paragould, AR 72450, and 105 S Blair St, Springdale, AR 72764.",
    },
  ],

  start: {
    title: "Let's help your child shine",
    body: "Tell us which clinic suits your family and a little about your child, and our team will reach out about next steps.",
    formTitle: "Get in touch",
    formIntro: "Leave your details and our team will contact you.",
  },

  // Footer links on every page of their site
  socials: [
    { network: "facebook", href: "https://www.facebook.com/profile.php?id=100090497711463" },
    { network: "instagram", href: "https://www.instagram.com/socialspaceaba/" },
  ],

  footer: [
    ["Programs", ["Autism Day Program", "In-school ABA", "Parent and family training"]],
    ["Clinics", ["Paragould", "Springdale", "Contact us"]],
    ["About", ["Our team", "FAQ"]],
  ],
  copyrightName: "Social Space ABA Therapy",
  previewNote:
    "The team photos, logo and words are your own. The opening photo, the play mat photo and the three program photos are Unsplash placeholders until we use photos of your own clinics.",
};

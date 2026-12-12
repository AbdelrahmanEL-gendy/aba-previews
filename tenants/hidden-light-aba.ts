import type { Tenant } from "./types";

// Facts read from hiddenlightaba.com on Dec 12 2026: home, /about, /services, /locations, /contact,
// /careers, /texas and the sitemap. The site is a WordPress (Elementor) build: the off-canvas "About Us"
// Lorem ipsum, the "Flawing Street, Liverpool, UK" address, the "Name Here / Position" team cards and the
// "warning: this section below needs to be figured out" block are all in the markup but hidden from
// visitors, so nothing is used from them. No founder, owner or staff names appear on the site except in
// the parent reviews, so team and story are left out.
// The hero line is their own homepage H1. Service, approach, skills and FAQ copy is condensed from their
// home, About and Services pages; the steps are the "Our Process" block on /texas. Reviews are copied
// exactly from the homepage testimonials (Tori Cranford's is cut at a sentence end, before a dash).
// Phone: the page source lists (713) 769-9321 for Texas; a call-tracking script swaps the number shown
// in the browser, so the listed source number is used here.
// Photos: every image on their site is a stock cut-out on brand shapes or an AI render (the /texas hero
// and "BCBA working with a child and parent"); the three women in Hidden Light shirts on /careers are a
// stock mockup. None shows their own staff or families, so every photo here is an Unsplash placeholder.
// Unsplash IDs (short / image): hero yICK0Ww4-Eg (photo-1756982477446-a3c331dc4f40), approach
// kVz1GbspvTU (photo-1636213206024-e64fd51f5a4c), home ySkpkLGEn4A (photo-1558576996-7031b5757e31),
// school hXLkFpvKRys (photo-1636202339022-7d67f7447e3a), world 9FXzsc6HYb0
// (photo-1709086566123-3a1dbe86292f), parents dBiIcdxMWfE (photo-1510022079733-8b58aca7c4a9).
// Logo: their own "New-logo-dark-scaled.png" (transparent). Colours are their Elementor globals:
// navy #053253, blue #0347AB, light blue #7BB1FF, pale #F3F7FF and #E3EEFF.

const t = (p: string) => `/t/hidden-light-aba/${p}`;

export const hiddenLightAba: Tenant = {
  slug: "hidden-light-aba",
  name: "Hidden Light ABA Therapy",
  source: "https://www.hiddenlightaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 900, height: 185, alt: "Hidden Light ABA" },
  motif: "plain",
  font: "quicksand",
  theme: {
    brand: "#053253",
    onBrand: "#ffffff",
    onBrandMuted: "#c6dafa",
    brandDeep: "#0347ab",
    soft: "#f3f7ff",
    accent: "#7bb1ff",
    accentHover: "#a3c8ff",
    onAccent: "#053253",
    accentSoft: "#e3eeff",
    ink: "#1c2633",
    ink2: "#4a5566",
    line: "#dfe8f5",
    deep: "#04263f",
    onDeepMuted: "#b9cde6",
  },

  contact: {
    phone: "(713) 769-9321",
    phoneHref: "tel:+17137699321",
    email: "info@hiddenlightaba.com",
    address: ["6575 West Loop S, Suite 500", "Bellaire, TX 77401"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // Their homepage H1: "You don't have to navigate this alone."
    lead: "You don’t have to",
    highlight: "navigate this",
    tail: "alone",
    sub: "High-quality ABA therapy in Texas and North Carolina for your child with autism, at home, at school or in daycare. With clear guidance for parents, your family is supported from day one.",
    background: {
      src: t("hero.jpg"),
      alt: "A smiling father giving his young son a piggyback ride outdoors at sunset (placeholder photo)",
      position: "55% 30%",
    },
    finderTitle: "Find care near you",
  },

  // A sample of the cities on their Locations page; the full list is in where.extra
  areas: [
    { name: "Houston, TX" },
    { name: "Dallas, TX" },
    { name: "Austin, TX" },
    { name: "San Antonio, TX" },
    { name: "Charlotte, NC" },
    { name: "Raleigh, NC" },
    { name: "Greensboro, NC" },
    { name: "Wilmington, NC" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school or daycare" },
    { icon: "trees", label: "Out in the community" },
  ],

  proofs: [
    { icon: "clock", label: "No waitlist" },
    { icon: "shield", label: "Medicaid and most major insurance accepted" },
    { icon: "heart", label: "Parents coached directly by your BCBA" },
    { icon: "pin", label: "Serving Texas and North Carolina, rural areas too" },
  ],

  // About page: "Support that feels personal. Because it is." and "The Hidden Light approach"
  approach: {
    title: "Support that feels personal, because it is",
    body: "We know every child is unique, and so is every family. That’s why our therapists work closely with you from the start, creating a collaborative, comforting environment where your child can learn new skills, practice them, and thrive.",
    photo: {
      src: t("approach-chair.jpg"),
      alt: "A little boy in a grey outfit sitting on a small wooden chair, holding a toy, with an alphabet book open at his feet (placeholder photo)",
    },
    points: [
      ["Family partnership", "We involve you in every session and decision, so therapy is a true collaboration with your child’s best interests at the center."],
      ["Clear guidance", "We walk with you through each step, so you always know what your child is working on and how they are doing."],
      ["Skilled care", "Every session is led by highly trained BCBAs and RBTs who bring expertise, patience and genuine connection."],
      ["Easy access", "No waitlists, simple insurance support, and service for rural families, so your child gets care without barriers."],
    ],
  },

  services: {
    layout: "stack",
    // Homepage "Our ABA Services" and the Services page
    title: "ABA therapy where your child’s life happens",
    intro: "Each session is led by a caring, highly qualified RBT and BCBA. You take part in sessions and plan every step with us.",
    items: [
      {
        id: "home",
        short: "In home",
        title: "In-home ABA therapy",
        body: "At home, learning flows more naturally. Our therapists join your child in whatever they are already doing, playing, getting ready for an outing or eating lunch, and gently weave in the skills they need. City, suburb or rural, we come right to your door, and you can observe, join in and ask questions.",
        photo: t("svc-home.jpg"),
        alt: "A little boy sitting on the floor of a blanket fort at home, playing a toy xylophone (placeholder photo)",
      },
      {
        id: "school",
        short: "In school",
        title: "Support at school and daycare",
        body: "We work with your child’s teachers and school team to strengthen academic skills, build social confidence and support the behaviors that help your child feel comfortable and included throughout the school day.",
        photo: t("svc-school.jpg"),
        alt: "A boy turning around in his seat to smile, in a busy classroom full of children (placeholder photo)",
      },
      {
        id: "world",
        short: "In the world",
        title: "Real-world learning",
        body: "Our therapists teach practical skills out in the community, helping your child stay safe, regulate their behavior and handle everyday social situations with more confidence and independence.",
        photo: t("svc-world.jpg"),
        alt: "A man and a small child walking hand in hand out of a shaded street into the sunlight (placeholder photo)",
      },
      {
        id: "parents",
        short: "For parents",
        title: "One-to-one parent support",
        body: "Bring any concern to your experienced BCBA and get guidance specific to your child and your family. You learn simple, practical strategies for everyday moments, and a clear plan for what to do when challenges come up.",
        photo: t("svc-parents.jpg"),
        alt: "A father and his son sitting together on a step and laughing, a soccer ball at their feet (placeholder photo)",
      },
    ],
  },

  // Homepage, "Skills we help your child build"
  values: {
    title: "Skills we help your child build",
    items: ["Communication and speech", "Independence", "Behavior regulation", "Flexibility and transitions", "Social skills", "Safety skills"],
  },

  // /texas, "Our Process"
  steps: {
    title: "A clear path to follow",
    intro: "No waitlist, and your child can begin therapy within a few weeks. We handle the insurance verification and paperwork with you.",
    items: [
      { title: "Reach out to us", body: "Call or send us a message. Our intake coordinator listens to your needs, gathers details and verifies your insurance." },
      { title: "Initial assessment", body: "A Board Certified Behavior Analyst visits your home to assess your child’s unique skills and developmental needs." },
      { title: "A personalized plan", body: "Your BCBA builds a treatment plan and schedule with your family, then submits it for insurance approval." },
      { title: "Therapy begins", body: "Sessions start as soon as they are authorized, with a 1-on-1 RBT and your BCBA overseeing the program." },
    ],
  },

  where: {
    // Homepage, "ABA wherever you are"
    title: "ABA wherever you are",
    body: "We provide services across Texas and North Carolina, including rural and hard-to-reach areas. If your family needs support, we’ll do our best to come to you.",
    office: {
      label: "Texas office",
      lines: ["6575 West Loop S, Suite 500", "Bellaire, TX 77401"],
    },
    extra: "Our North Carolina office is at 525 N Tryon St, Suite 1600, Charlotte, NC 28202, (252) 431-0352. We list 17 cities in Texas, from El Paso to Corpus Christi, and 15 in North Carolina, from Asheville to Wilmington. Don’t see your area? Contact us. We may still be able to help, and we keep expanding.",
  },

  // Copied exactly from the homepage testimonials
  reviews: {
    title: "Hear from Hidden Light families",
    items: [
      {
        quote: "Hidden Light ABA has been a blessing for our family. Despite living in a rural area, they were able to accommodate us with in-home ABA services when others couldn’t. Our BCBA is extremely knowledgeable, responsive, and truly understands our daughter’s needs.",
        name: "Tori Cranford",
      },
      {
        quote: "Hidden Light has worked extremely hard to help me in a very long and hard insurance process. They got it done due to the exceptional service of Zev. The current ABA therapist, NY, has bonded and helped with our child improving her responses, eye contact, matching, sharing, and following instructions. The B.C.B.A. Adrianny has done an excellent job in her lesson plans and quick responses to any questions and concerns I address to her. I've researched several and this company has been great.",
        name: "Julie Macleod-Michel",
      },
      {
        quote: "One thing that I really admire is the support that I receive when in doubt or need assistance with something. Thanks to Zach, Zev, Malka, Caitlin, & Faye. I'm so grateful. Blessings to each of you.",
        name: "Lois Glasker",
      },
    ],
  },

  // Homepage, "Welcome to Hidden Light ABA"
  voice: {
    quote: "We’re here to give your child the best therapy possible and to give you the clarity, support, and guidance you need along the way.",
    name: "Hidden Light ABA",
    role: "Welcome to Hidden Light",
  },

  order: ["proofs", "approach", "services", "values", "reviews", "how", "where", "voice", "faq", "start"],

  // Condensed from the About page FAQ, the homepage and /texas
  faqs: [
    {
      q: "Is there a waitlist?",
      a: "No. In many places, Medicaid waitlists can be up to two years long. Not here. We move quickly because every day counts, and your child can begin therapy within a few weeks.",
    },
    {
      q: "Which insurance do you accept?",
      a: "Medicaid, Blue Cross Blue Shield, Anthem, Aetna, Cigna, UnitedHealthcare and TRICARE. Don’t see your plan? Reach out, we may still be able to help. In Texas, Medicaid covers ABA therapy for eligible children age 20 and under, with no waiver interest list needed.",
    },
    {
      q: "Does my child need an autism diagnosis?",
      a: "ABA can help children who need support with communication, behavior, routines or social skills, but an official diagnosis is necessary for insurance and Medicaid coverage.",
    },
    {
      q: "What is a BCBA, and what is an RBT?",
      a: "Your BCBA is the clinical expert who assesses your child, designs the treatment plan, oversees progress and coaches you. Your RBT is the therapist who works directly with your child in each session, following the BCBA’s plan.",
    },
    {
      q: "Do I stay during sessions?",
      a: "It’s your choice. Some families stay nearby to watch and learn, others use the time for things at home or other children. Sessions work either way, and your therapist always keeps you updated.",
    },
    {
      q: "What if my child doesn’t connect with their therapist right away?",
      a: "That’s completely normal. Our therapists use gentle pairing, joining your child in fun activities to build trust. If needed, we adjust strategies or even staff so your child feels comfortable.",
    },
    {
      q: "How long will my child need ABA?",
      a: "Every child is different. Some benefit from short-term support, others need ongoing learning and practice. Your BCBA reviews progress regularly and adjusts as your child grows.",
    },
  ],

  start: {
    title: "Together, we’ll figure out the best way forward",
    body: "Tell us about your child and your insurance, and we’ll take care of authorizations, paperwork and all the back-and-forth with your plan.",
    formTitle: "Tell us about your child",
    formIntro: "Our intake team will call you back within 24 hours.",
  },

  footer: [
    ["Services", ["In-home ABA", "School support", "Real-world learning", "Parent support"]],
    ["Locations", ["Texas", "North Carolina"]],
    ["About", ["About", "Careers", "Blog", "FAQ", "Contact"]],
  ],
  copyrightName: "Hidden Light ABA Therapy",
  previewNote: "Every photo here is an Unsplash placeholder (the hero, the approach photo and the four service photos): the images on your current site are stock cut-outs and AI renders, with no photos of your own team or families. The words, steps, skills and insurance list come from your own pages, and the parent quotes are copied exactly from your homepage.",
};

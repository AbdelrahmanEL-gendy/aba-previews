import type { Tenant } from "./types";

// Facts read from compassaba.org on Dec 12 2026: home (and its meta description), /services,
// /aboutus, /locations, /contact, /jobs and /jobinquiry (empty form page). Those are every page in
// their sitemap; the site has no separate insurance, FAQ or team page (the team is on /aboutus).
// Their site lists four states (New Jersey, New York, New Mexico and Idaho), so all four are here.
// The FAQ answers and process steps are written only from facts on those pages.
// Logo: their own lockup (the og:image PNG, white on blue), unmixed from its blue background and
// with the white wordmark set in their brand blue so it reads on light backgrounds.
// Every photo is from their own site: the hero (boy in glasses) and therapy (girl reading) from
// /home and /services, the hands photo from /jobs, the map from /locations, and the four team
// headshots from /aboutus. The headshots are Wix files with no larger original (465 x 333 is the
// full size). Michelle's was matched by its Wix filename (Michelle.jpg) and its position directly
// above her name and bio. Joseph's, Rocio's and Kristel's are all named "Untitled (465 x 333 px)"
// on Wix, so they were matched by position alone: each sits directly above that person's name.
// Rocio's is cropped to head and hair to keep within the imagery rule.

const t = (p: string) => `/t/compass-aba/${p}`;

export const compassAba: Tenant = {
  slug: "compass-aba",
  name: "Compass ABA Therapy",
  source: "https://compassaba.org",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 720, height: 222, alt: "Compass ABA" },
  motif: "plain",
  font: "lexend",
  theme: {
    brand: "#285a84",
    onBrand: "#ffffff",
    onBrandMuted: "#d6e4f0",
    brandDeep: "#285a84",
    soft: "#eef4f9",
    accent: "#5ea669",
    accentHover: "#70b47a",
    onAccent: "#0f2235",
    accentSoft: "#e8f3ea",
    ink: "#13263a",
    ink2: "#4a5a6b",
    line: "#d8e2eb",
    deep: "#12304a",
    onDeepMuted: "#bfd2e3",
  },

  contact: {
    phone: "201-477-0079",
    phoneHref: "tel:+12014770079",
    email: "hello@compassaba.org",
    fax: "201-477-5524",
  },
  primaryAction: "Request a free consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "How it works" },
    { href: "#where", label: "Locations" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "ABA therapy",
    highlight: "in your home",
    sub: "Compassionate, high quality ABA for children with autism, at home or by telehealth, in New Jersey, New York, New Mexico and Idaho. Planned around your whole family. Se habla Español.",
    layout: "split",
    background: {
      src: t("hero-boy.webp"),
      alt: "A smiling boy in glasses holds up four fingers during a session with his therapist",
      position: "30% 50%",
    },
    finderTitle: "Find care in your state",
  },

  areas: [{ name: "New Jersey" }, { name: "New York" }, { name: "New Mexico" }, { name: "Idaho" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "video", label: "By telehealth" },
  ],

  proofs: [
    { icon: "shield", label: "In network with most major insurance plans and Medicaid" },
    { icon: "calendar", label: "Free phone consultations" },
    { icon: "award", label: "Founded, owned and operated by a BCBA" },
    { icon: "users", label: "Se habla Español" },
  ],

  approach: {
    title: "Compassionate care, built around your family",
    body: "We believe everyone in need of ABA therapy should have access to compassionate, high quality, client-centered services. Compass ABA was founded by Joseph O'Keefe, BCBA, LBA, who has over twenty years of experience working with people with autism. Our top priority is a meaningful and lasting impact on the lives of the families we serve.",
    photo: { src: t("together.webp"), alt: "A small circle of people resting their hands on top of one another" },
    points: [
      ["A whole-picture assessment", "A Board Certified Behavior Analyst looks at your child's development and behavior, and at everything else in your child's life."],
      ["Built for the whole family", "Therapy is designed to improve your child's behavior and skills, and customized to meet the needs of your entire family."],
      ["A careful match", "We take your child's and family's needs into careful consideration when choosing the therapist and BCBA who work with you."],
      ["Help with insurance", "We can work with your insurance company to help find out what your coverage is for ABA therapy."],
    ],
  },

  services: {
    title: "Services shaped around your child",
    intro: "From a free phone consultation to therapy in your home, every step is client-centered and individualized for your child and family.",
    items: [
      {
        id: "consult",
        short: "Free consultations",
        title: "A free consultation to start",
        body: "Our team is happy to talk through your needs and help decide whether ABA is the right approach for your child. We can also work with your insurance company to find out what your coverage is for ABA therapy.",
        photo: t("consultation.webp"),
        alt: "A therapist holding a clipboard, talking with a parent",
      },
      {
        id: "assess",
        short: "Behavior assessments",
        title: "Comprehensive behavior assessments",
        body: "Therapy starts with an initial ABA assessment completed by a Board Certified Behavior Analyst. We evaluate your child's development and behavior, and take a whole-picture approach to understanding everything in your child's life.",
        photo: t("assessment.webp"),
        alt: "Hands placing picture cards on a colorful visual schedule",
      },
      {
        id: "therapy",
        short: "Treatment plans and therapy",
        title: "Individualized treatment plans and therapy",
        body: "Based on the assessment, the BCBA develops a plan to improve your child's behavior and skills, customized to meet the needs of the entire family. Our Behavior Technicians provide therapy in partnership with the BCBA.",
        photo: t("therapy.webp"),
        alt: "A girl in a pink top reading a book alongside her teacher",
      },
      {
        id: "social",
        short: "Virtual social skills groups",
        title: "Virtual social skills groups",
        body: "Fun, engaging and supportive online groups where your child can build social and emotional skills with peers, led by our therapists trained in ABA.",
        photo: t("social-skills.webp"),
        alt: "A young child's hands typing on a laptop keyboard",
      },
    ],
  },

  steps: {
    title: "How getting started works",
    intro: "Every step is individualized, and your family is part of each one.",
    items: [
      { title: "A free phone consultation", body: "Talk with our team about your needs and whether ABA is right for your child. We can check your insurance coverage too." },
      { title: "An assessment with a BCBA", body: "A Board Certified Behavior Analyst evaluates your child's development and behavior, with the whole picture of your child's life in mind." },
      { title: "An individualized plan", body: "The BCBA builds a treatment plan for your child, customized to meet the needs of your whole family." },
      { title: "Therapy with your team", body: "Behavior Technicians provide therapy in partnership with the BCBA, matched with care to your child and family." },
    ],
  },

  where: {
    title: "In-home ABA across four states",
    body: "New Jersey: Bergen, Essex, Hudson, Middlesex, Morris, Passaic, Sussex and Union counties. New York: Albany, Dutchess, Putnam, Rensselaer and Westchester counties. New Mexico: Albuquerque, Las Cruces, Santa Fe and surrounding areas. Idaho: Boise, Ada, Canyon and surrounding areas.",
    office: {
      label: "New Jersey and New York",
      lines: ["West Orange, New Jersey", "White Plains, New York"],
    },
    extra: "New Mexico, from Las Cruces: 575-915-3775. Idaho: 208-204-0030. Telehealth is available too, and se habla Español.",
    photo: { src: t("map.webp"), alt: "A map of the United States with a compass resting on it" },
  },

  team: {
    title: "Meet the people behind Compass",
    intro: "Compass ABA is founded, owned and operated by a Board Certified Behavior Analyst. A few of the people your family may hear from, in English or Spanish:",
    style: "portrait",
    people: [
      {
        name: "Joseph O'Keefe, BCBA, LBA",
        role: "Founder/CEO and Chief Clinical Officer",
        photo: t("joseph.webp"),
        alt: "Joseph O'Keefe, smiling, in a gray suit and blue tie",
        bio: "Over twenty years working with people with autism and a former graduate professor of ABA, he founded Compass on highly individualized, high quality therapy.",
      },
      {
        name: "Michelle L. Zube, MA, BCBA, LBA",
        role: "Vice President of Clinical Excellence",
        photo: t("michelle.webp"),
        alt: "Michelle L. Zube, smiling with her arms folded, in a rust-colored blouse",
        bio: "A licensed BCBA (NY, NJ, MN) and dual-certified teacher who has developed programs for children for over 20 years.",
      },
      {
        name: "Rocio Jover, RBT",
        role: "Client Care Coordinator",
        photo: t("rocio.webp"),
        alt: "Rocio Jover, smiling, with long fair hair and hoop earrings",
        bio: "Fluent in Spanish, she works with families in local communities so our therapy is accessible and tailored to each family's needs.",
      },
      {
        name: "Kristel Davison, M.S.",
        role: "Client Care Coordinator",
        photo: t("kristel.webp"),
        alt: "Kristel Davison, smiling, in a black top",
        bio: "Ten years in ABA and fluent in Spanish, she is excited to play a key role in supporting the Hispanic community at Compass ABA.",
      },
    ],
  },

  voice: {
    quote: "Our top priority is to make a meaningful and lasting impact on the lives of the families we serve. Our greatest measure of success is seeing our clients grow and thrive.",
    name: "Compass ABA",
    role: "founded, owned and operated by Joseph O'Keefe, BCBA, LBA",
  },

  order: ["proofs", "approach", "where", "services", "team", "how", "voice", "faq", "start"],

  faqs: [
    {
      q: "Is ABA therapy right for my child?",
      a: "Our team is happy to discuss your needs and help determine whether ABA is the right approach for your child. Contact us for a free phone consultation.",
    },
    {
      q: "Do you take insurance?",
      a: "We are in network with most major insurance plans and Medicaid. We can also work with your insurance company to help determine what your coverage is for ABA therapy.",
    },
    {
      q: "Where do you provide therapy?",
      a: "In your home in New Jersey, New York, New Mexico and Idaho, with telehealth as well. The counties and cities we serve in each state are listed under Locations above.",
    },
    {
      q: "Who will work with my child?",
      a: "A Board Certified Behavior Analyst completes the assessment and builds the treatment plan. Our Behavior Technicians provide therapy in partnership with the BCBA, and we consider your child's and family's needs carefully when choosing who works with you.",
    },
    {
      q: "Do you offer social skills groups?",
      a: "Yes. Our virtual social skills groups help children grow socially and emotionally with their peers, led by our therapists trained in ABA.",
    },
    {
      q: "Do you have Spanish-speaking staff?",
      a: "Yes, se habla Español. Members of our client care team are fluent in Spanish.",
    },
    {
      q: "Which number should I call?",
      a: "In New Jersey and New York, call 201-477-0079. In New Mexico, call 575-915-3775. In Idaho, call 208-204-0030. You can also email hello@compassaba.org.",
    },
  ],

  start: {
    title: "Start with a free consultation",
    body: "Tell us a little about your child and where you live. Our team will call to talk through your needs, whether ABA is a good fit, and your insurance coverage.",
    formTitle: "Request a free consultation",
    formIntro: "Someone from our team will be in touch with you shortly.",
  },

  footer: [
    ["Services", ["Free consultations", "Behavior assessments", "Treatment plans and therapy", "Virtual social skills groups"]],
    ["Locations", ["New Jersey", "New York", "New Mexico", "Idaho"]],
    ["Company", ["Our approach", "FAQ", "Join our team", "Contact us"]],
  ],
  copyrightName: "Compass ABA",
  previewNote: "Every photo here is from your current site, including the team headshots from your About Us page.",
};

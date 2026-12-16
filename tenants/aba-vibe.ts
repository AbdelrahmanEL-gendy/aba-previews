import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from abavibe.com (WordPress + Elementor), the Mesquite, Texas clinic's own site:
// home (including the "New ABA Clinic Now Open" flyer), /about-us (About The Founders), /about (What is ABA),
// /what-we-do, /montessori, /what-to-expect, /faq, /contact and /careers (the 7 core values). Every fact and
// photo is logged with its page URL in aba-previews-src/aba-vibe/NOTES.md.
// Photos: every photo here is one ABA Vibe already uses on its own site (licensed stock, there are no photos
// of their own clinic or team), cropped so no face meets a frame edge. The logo is their own, with the white
// background removed. The site has no staff headshots, so there is no team section; the founders appear in
// the story instead, paraphrased closely from /about-us. No reviews are published, so no reviews section.
// Insurers: BCBS, Anthem and Medicaid from the home page, plus Optum | UnitedHealthcare from the /faq and
// /contact pages.

const t = (p: string) => `/t/aba-vibe/${p}`;

export const abaVibe: Tenant = {
  slug: "aba-vibe",
  name: "ABA Vibe",
  source: "https://abavibe.com",
  readOn: "Dec 16 2026",

  // Their own logo: teal, yellow, magenta and green "AV" with the figure and leaves, transparent
  logo: { src: t("logo.png"), width: 1028, height: 461, alt: "ABA Vibe" },
  motif: "plain",
  font: "poppins",
  // From their logo and site: teal #22BAC3 (nav #20C6C9), blue #276DA7, yellow #ECC51A, ink #1C252E.
  // Teal deepened so white text and buttons pass contrast.
  theme: {
    brand: "#0b6a73",
    onBrand: "#ffffff",
    onBrandMuted: "#c4ecef",
    brandDeep: "#0a6b74",
    soft: "#e2f5f6",
    accent: "#ecc51a",
    accentHover: "#f1d24a",
    onAccent: "#1c252e",
    accentSoft: "#fbf3cf",
    ink: "#1c252e",
    ink2: "#4b5963",
    line: "#d4e6e8",
    deep: "#0a4a51",
    onDeepMuted: "#bfe6e9",
  },

  contact: {
    phone: "(214) 817-2457",
    phoneHref: "tel:+12148172457",
    email: "admin@abavibe.com",
    address: ["5115 N Galloway Ave, Suite 303", "Mesquite, TX 75150"],
  },
  primaryAction: "Book a free consultation",

  nav: [
    { href: "#services", label: "What we do" },
    { href: "#how", label: "What to expect" },
    { href: "#story", label: "Our story" },
    { href: "#insurance", label: "Insurance" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "Big steps for",
    highlight: "little learners",
    sub: "One-on-one ABA therapy at our Mesquite clinic for children ages 1 to 8. No waiting list, and your first consultation is free.",
    background: {
      src: t("hero-floor-play.jpg"),
      alt: "A boy and a therapist drawing with chalk together on a play rug",
      position: "50% 45%",
    },
    photos: [
      { src: t("hero-family.jpg"), alt: "A smiling father with his young son", position: "center 30%" },
    ],
    finderTitle: "Where do you live?",
  },

  // The in-person service areas listed on /faq ("Greater East Dallas area")
  areas: [
    { name: "Mesquite" },
    { name: "Garland" },
    { name: "Dallas" },
    { name: "Rowlett" },
    { name: "Sachse" },
    { name: "Balch Springs" },
    { name: "Sunnyvale" },
    { name: "Seagoville" },
    { name: "Forney" },
    { name: "Heartland" },
    { name: "Heath" },
    { name: "Rockwall" },
    { name: "Fate" },
  ],
  settings: [
    { icon: "pin", label: "At our Mesquite clinic" },
    { icon: "users", label: "Parent coaching" },
  ],

  proofs: [
    { icon: "clock", label: "No waiting list, start right away" },
    { icon: "calendar", label: "Free consultation with a BCBA" },
    { icon: "sparkles", label: "Early intervention for ages 1 to 8" },
    { icon: "heart", label: "Founded by parents of a neurodiverse child" },
  ],

  approach: {
    title: "Why our clinic works for young children",
    body: "Your child gets individualized one-on-one therapy in a calm, structured setting built for learning, with a team that knows them well.",
    photo: {
      src: t("approach-session.jpg"),
      alt: "A therapist holding up a letter card while a smiling boy gives her a high five",
    },
    points: [
      ["Structured and calm", "A consistent setting with fewer distractions helps your child focus, and lets us monitor progress closely."],
      ["The right materials", "Our clinic has resources and materials made for therapy that are usually not available at home."],
      ["Friends to learn with", "Group sessions and structured play give your child safe chances to practice social skills with peers."],
      ["One therapist they trust", "Pairing your child with a consistent therapist builds trust and keeps them engaged."],
    ],
  },

  services: {
    title: "Three ways we help your child grow",
    intro: "Each plan is built around your child's needs, interests and pace, because one-size-fits-all approaches do not work.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "early-intervention",
        short: "Early Intervention ABA",
        title: "Early Intervention ABA",
        body: "Focused therapy for ages 1 to 8, up to 40 hours a week, building communication, play, social skills, emotional regulation and self-help during the years that matter most.",
        photo: t("svc-early-intervention.jpg"),
        alt: "A boy in a yellow shirt matching picture cards at a small table",
      },
      {
        id: "parent-coaching",
        short: "Parent Coaching",
        title: "Parent Coaching",
        body: "You are the expert on your child. We coach you in ABA principles so progress lasts at home, and help with the stress that can come with it.",
        photo: t("svc-parent-coaching.jpg"),
        alt: "A mother and father sitting on a sofa talking with a consultant",
      },
      {
        id: "montessori",
        short: "Montessori Meets ABA",
        title: "Montessori Meets ABA",
        body: "Child-led choices, a calm sensory-friendly space and practical life skills, joined with ABA's structure and one-on-one support.",
        photo: t("svc-montessori.jpg"),
        alt: "A smiling teacher helping a girl with her writing at a classroom table",
      },
    ],
  },

  // The three steps on /what-to-expect, in their words
  steps: {
    title: "Getting started is easy",
    intro: "We reply to contact forms within one to two hours during business hours, Monday to Friday, 8:00 am to 4:30 pm.",
    items: [
      { title: "Reach out", body: "Fill out our contact form. Our Enrollment Advisor will get back to you, answer your questions and help you see if ABA Vibe is a good fit for your child." },
      { title: "Free consultation", body: "A Licensed Board Certified Behavior Analyst meets your child, learns about their strengths and challenges and your family, then builds an individualized behavior plan with you." },
      { title: "Begin treatment", body: "Your child's therapist carries out the plan under BCBA supervision, and the BCBA coaches you so you can work alongside the therapist." },
    ],
  },

  where: {
    title: "Serving the Greater East Dallas area",
    body: "Our clinic is at 5115 N Galloway Ave, Suite 303 in Mesquite, conveniently located at the intersection of I-30 and 635.",
    office: {
      label: "Our clinic",
      lines: ["5115 N Galloway Ave, Suite 303", "Mesquite, TX 75150", "Monday to Friday, 8:00 am to 4:30 pm", "Saturday by appointment"],
    },
  },

  story: {
    eyebrow: "Our story",
    title: "Founded by parents who have been there",
    paragraphs: [
      "Charity and Alain Maashe are parents of a neurodiverse child with hyperlexia and other unique learning abilities. ABA is very personal to them, and they have seen how much it helps a child's social and emotional development.",
      "Charity is a Board Certified Behavior Analyst, Licensed Behavior Analyst and International Behavior Analyst. Her work with developmentally disabled individuals began in 1998, and she found her calling in ABA while volunteering as a teacher in a special needs ministry at her church.",
      "Alain brings a background in IT consulting and Christian higher education, and a passion for exceptional service.",
      "Their Christian faith and the Golden Rule are the cornerstone of how they work: treating children, parents and therapists the way they would want to be treated, with the quality, integrity and compassion they would expect for their own child.",
    ],
    photo: {
      src: t("story-toddlers.jpg"),
      alt: "Two toddlers playing with toys together on a colorful foam mat",
      position: "center",
    },
    signoff: { name: "Charity and Alain Maashe", role: "Co-founders of ABA Vibe" },
  },

  voice: {
    quote: "At ABA Vibe, success is achieved when we are out of a job because children have become independent and do not need us any longer.",
    name: "ABA Vibe",
    role: "on parent training",
  },

  // From /careers: "ABA Vibe's 7 Core Values"
  values: {
    title: "The seven values our team lives by",
    items: [
      "Unmistakable passion for those we serve",
      "Empathy and a caring heart",
      "Commitment and resilience",
      "Character",
      "Accountability",
      "Team player",
      "Teachable and willing to grow",
    ],
  },

  order: ["proofs", "approach", "services", "how", "story", "voice", "values", "where", "faq", "start"],

  insurance: {
    title: "Insurance we accept",
    intro: "ABA Vibe works with these plans, and private pay is welcome too.",
    items: [
      { name: "Blue Cross Blue Shield of Texas" },
      { name: "Anthem" },
      { name: "Optum | UnitedHealthcare" },
      { name: "Medicaid" },
    ],
    note: "Share a copy of your insurance card on our contact form and we will check your eligibility and benefits.",
  },

  faqs: [
    {
      q: "Do you have a waiting list?",
      a: "No. We are available to begin working with your child right away.",
    },
    {
      q: "What ages do you work with?",
      a: "Children from 1 to 8 years old with behavioral, social and communication challenges. Our areas of expertise include autism, ADHD, gifted or advanced learners, parent training and social skills training.",
    },
    {
      q: "Does my child need a diagnosis first?",
      a: "Yes. Insurance needs a comprehensive autism diagnostic evaluation, for example with the ADOS-2, ADI-R, CARS-2 or GARS-3, made or reconfirmed within the last 3 years. Screenings and school evaluations are not accepted. If you are not sure, say so on our contact form.",
    },
    {
      q: "How many hours of therapy will my child need?",
      a: "Every child is different. We start with an initial assessment and observations, and a medical necessity assessment guides your child's care plan.",
    },
    {
      q: "Which methods do you use?",
      a: "Naturalistic Teaching, Pivotal Response Training, Verbal Behavior and Discrete Trial Training, chosen to fit your child.",
    },
    {
      q: "Can I learn to do ABA with my child?",
      a: "Yes, and we strongly encourage it. Parent training is part of every program, so you can take ownership and get the most out of treatment.",
    },
    {
      q: "What insurance do you accept?",
      a: "Blue Cross Blue Shield of Texas, Anthem, Optum | UnitedHealthcare and Medicaid. We also accept private pay, and grants from many agencies can help with out-of-pocket costs.",
    },
  ],

  start: {
    title: "Book your free consultation",
    body: "Tell us a little about your child and our Enrollment Advisor will be in touch, usually within one to two hours during business hours.",
    formTitle: "Make an appointment",
    formIntro: "Leave your details and we will call you back.",
  },

  // The footer links on every page of their site
  socials: [
    { network: "facebook", href: "https://www.facebook.com/abavibe" },
    { network: "instagram", href: "https://www.instagram.com/aba_vibe_tribe/" },
    { network: "x", href: "https://www.twitter.com/ABA_Vibe" },
  ],

  footer: [
    ["What we do", ["Early Intervention ABA", "Parent Coaching", "Montessori Meets ABA"]],
    ["Areas", ["Mesquite", "Garland", "Rowlett", "Rockwall"]],
    ["About", ["Our story", "Insurance", "FAQ", "Contact us"]],
  ],
  copyrightName: "ABA Vibe Ltd. Company",
  previewNote: "The photos, logo and words are the ones on your current site, rearranged.",
};

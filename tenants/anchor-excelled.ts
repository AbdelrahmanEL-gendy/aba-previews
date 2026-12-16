import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from anchorexcelledlearners.com (Squarespace), the Fuquay-Varina, North Carolina
// practice's own site: home, /aboutus, /services, /autismtherapy, /home-2 (Autism Evaluation), /new-page
// (Resources) and /contact. Every fact and photo is logged with its page URL in
// aba-previews-src/anchor-excelled/NOTES.md.
// The site has no photos of its own sessions: every activity image on it is Unsplash stock. The evaluation,
// classroom, reading, painting, playground and puzzle-wall photos below are those same images from their own
// pages. Three are Unsplash placeholders, labelled in their alt text and previewNote: the hero (ypBx6JOJfDg),
// early intervention (5PLuvm3pors) and home and weekend (lGGuf8LSxa4). Skipped: their other stock images that
// other tenants already use (7fF0iei80AQ, RO5MpEcLPow, cjOXmi-AFpU, eJVnBi25Xms), 9rBmRhysF9Y (modesty) and
// 3EuPcI31MQU (girl in shorts).
// The two headshots are their own (About page). Vannah's is cropped to head and shoulders.
// Reviews are copied exactly from "What parents are saying" on /services, which names no one, so each is
// attributed to "A parent". The fourth review there is left out (it has a dash we cannot keep).
// Logo: their teal-and-yellow anchor, cut from their header logo into a square icon, with the name set beside it.

const t = (p: string) => `/t/anchor-excelled/${p}`;

export const anchorExcelled: Tenant = {
  slug: "anchor-excelled",
  name: "Anchor Excelled Learners",
  source: "https://www.anchorexcelledlearners.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo-icon.png"), width: 400, height: 400, alt: "Anchor Excelled Learners", wordmark: "Anchor Excelled Learners ABA Therapy" },
  motif: "plain",
  font: "fraunces",
  // Logo teal #008898 and anchor yellow #f9e01f, deepened where text sits on them
  theme: {
    brand: "#055c66",
    onBrand: "#ffffff",
    onBrandMuted: "#cdeaee",
    brandDeep: "#00788a",
    soft: "#e2f3f5",
    accent: "#f7d730",
    accentHover: "#ecc916",
    onAccent: "#1b2a2c",
    accentSoft: "#fdf5cf",
    ink: "#13292d",
    ink2: "#475d61",
    line: "#d4e5e8",
    deep: "#063a41",
    onDeepMuted: "#b5d4d8",
  },

  contact: {
    phone: "(919) 449-6669",
    phoneHref: "tel:+19194496669",
    email: "Operations@aelaba.com",
    fax: "(855) 437-1520",
    address: ["Fuquay-Varina, NC 27526"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Where we work" },
    { href: "#team", label: "Our team" },
    { href: "#insurance", label: "Insurance" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their own call to action, "Ready to help your child Excel?", and the homepage ticker
    lead: "Help your child",
    highlight: "excel",
    sub: "One-to-one ABA therapy at home, at school, at daycare and in the community, for learners up to age 20 across Wake and Harnett counties. Now accepting new clients, with no wait list.",
    background: {
      src: t("hero.jpg"),
      alt: "A smiling boy in a red sweater working at a table while his therapist guides his hand (placeholder photo)",
      position: "50% 12%",
    },
    photos: [
      { src: t("hero-reading.jpg"), alt: "A young girl reading a Dr. Seuss book at a table", position: "40% 30%" },
      { src: t("hero-puzzle-wall.jpg"), alt: "A wall painted as big colorful puzzle pieces", position: "50% 50%" },
    ],
    finderTitle: "Serving Wake and Harnett counties",
  },

  // Resources page, "Areas We Service"
  areas: [
    { name: "Fuquay-Varina" },
    { name: "Holly Springs" },
    { name: "Apex" },
    { name: "Cary" },
    { name: "Garner" },
    { name: "Raleigh" },
    { name: "Angier" },
    { name: "Willow Spring" },
    { name: "Duncan" },
    { name: "Lillington" },
    { name: "Mebane" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school or daycare" },
    { icon: "trees", label: "In the community" },
    { icon: "calendar", label: "Weekends too" },
  ],

  proofs: [
    { icon: "calendar", label: "New clients welcome, no wait list" },
    { icon: "shield", label: "Medicaid and most tailored plans" },
    { icon: "award", label: "Plans written by a BCBA" },
    { icon: "heart", label: "Help getting a diagnosis" },
  ],

  // /autismtherapy, "What Are the Goals of ABA Therapy?"; home, "Parent Education"
  approach: {
    title: "What ABA works on at Anchor",
    body: "Every treatment plan is individualized, and the goal is always the same: to help your child build the skills they need to thrive at home, in school and in their community, with meaningful, lasting change for the whole family.",
    photo: { src: t("approach-painting.jpg"), alt: "A child's painting of bright red, pink and blue flowers on white paper" },
    points: [
      ["Communication", "Functional language, expressive and receptive skills, and other ways to communicate when they are needed."],
      ["Social skills", "Positive interactions with peers, siblings and adults, practiced where your child really spends time."],
      ["Independence and life skills", "Daily living skills such as self-care, following routines and adaptive behaviors."],
      ["Emotional regulation", "Coping strategies and self-management skills that take the place of tantrums, aggression or self-injury."],
      ["Parents learn too", "Parent education gives you the tools to support your child in the way they need, at home and between sessions."],
    ],
  },

  services: {
    layout: "grid",
    // Home "How Does It Work With Us?", /services and /home-2 (Autism Evaluation)
    title: "ABA services for every age",
    intro: "From a first evaluation to one-to-one support in the classroom, our therapists work with your child in the places they already learn and play. A center-based program is coming soon.",
    items: [
      {
        id: "evaluation",
        short: "Autism evaluations",
        title: "Autism evaluations",
        body: "The gold-standard ADOS-2, with the Vineland and BPI-S, in a calm session that feels more like guided play than a test. A licensed pediatrician reviews the findings, and you get a detailed report with next steps.",
        photo: t("svc-evaluation.jpg"),
        alt: "A clinician talking with a young boy and his mother at a desk",
      },
      {
        id: "school",
        short: "In-school support",
        title: "One-to-one in school and daycare",
        body: "A trained therapist works alongside your child in their own classroom or daycare, building communication, following directions, peer interaction and independence, and supporting them through play time and routines.",
        photo: t("svc-school.jpg"),
        alt: "A teacher and a young girl drawing together at a bright classroom table",
      },
      {
        id: "early",
        short: "Early intervention",
        title: "Early intervention from age 2.5",
        body: "Early intervention ABA for children from 2.5 to 8 years old, when skills like following directions, communicating and socializing can form a strong foundation for future growth.",
        photo: t("svc-early.jpg"),
        alt: "A young boy with his hands on his head looking into the camera (placeholder photo)",
      },
      {
        id: "home",
        short: "In-home and weekend ABA",
        title: "At home, in the community and on weekends",
        body: "Support in your child's natural environment and in real places like stores, afterschool programs and camps. Weekend sessions keep progress going during family time, and learners aged 8 to 20 build social, living and vocational skills.",
        photo: t("svc-home.jpg"),
        alt: "An older man helping a boy with his writing at a table (placeholder photo)",
      },
    ],
  },

  // Home "Starting with Services" and the "Therapy Roadmap" graphic on /autismtherapy
  steps: {
    title: "Your path through ABA therapy",
    intro: "Our Therapy Roadmap guides your family step by step, from checking your coverage to preparing for graduation.",
    items: [
      { title: "Get a diagnosis", body: "ABA needs a diagnosis from a licensed psychiatrist, psychologist or neurologist. We help with this, and we offer ADOS-2 evaluations." },
      { title: "Check your coverage", body: "Fill out the intake paperwork and we confirm your child's insurance benefits, so ABA is accessible with little to no surprises." },
      { title: "ABA assessment", body: "A Board Certified Behavior Analyst assesses your child's strengths, challenges and needs, and recommends the number of treatment hours." },
      { title: "A personalized plan", body: "Using the assessment results, we design an individualized treatment plan with clear goals for your child." },
      { title: "Start services", body: "Our trained team works with your child at home, at school or in the community, involving you every step of the way." },
      { title: "Plan for graduation", body: "As your child reaches their goals, we prepare a transition plan, whether that means stepping down services or moving on to the next stage." },
    ],
  },

  where: {
    title: "Therapy in the places your child knows",
    body: "We bring care directly to your door, and into your child's school, daycare and community, across Wake and Harnett counties. A center-based program, with one-on-one therapy and group learning, is coming soon.",
    office: { label: "Based in Fuquay-Varina", lines: ["Fuquay-Varina, NC 27526", "Serving Wake and Harnett counties"] },
    extra: "We also list Clayton, Sanford, Morrisville, Dunn, Pittsboro and Fayetteville among our in-home areas. If you do not see your town, reach out and we will help.",
  },

  // About page, "Our Why?"; /services, "How We Help Families Access Care"; home, "Parent Education"
  story: {
    eyebrow: "Our why",
    title: "Why we started Anchor",
    paragraphs: [
      "Anchor Excelled Learners was created to bring the utmost exceptional care directly to the doors of families with special needs.",
      "We believe quality care should be available to everyone. So we help families reach it: we connect you with trusted professionals for your child's diagnosis, provide financial support, and handle eligibility checks so there are no hiccups.",
      "And therapy does not stop with your child. Parents learn too, so the whole family can work toward the same goals.",
    ],
    photo: { src: t("story-playground.jpg"), alt: "Children climbing on a tall green playground tower on a sunny day", position: "50% 30%" },
  },

  // About page, Chiemeka Anunkor's bio
  voice: {
    quote: "I believe every child deserves individualized support that meets them where they are developmentally, emotionally, and behaviorally.",
    name: "Chiemeka Anunkor",
    role: "Clinical Director, BCBA",
  },

  // About page, "Meet Your Team"
  team: {
    title: "Meet your team",
    intro: "The two leaders behind every plan and every schedule at Anchor Excelled Learners.",
    style: "portrait",
    people: [
      {
        name: "Chiemeka Anunkor",
        role: "Clinical Director, M.A., LBA, BCBA",
        photo: t("team-chiemeka.jpg"),
        bio: "A Board Certified Behavior Analyst with over 11 years in ABA. He specializes in play-based interventions and Pivotal Response Treatment to build communication, social skills and independence.",
      },
      {
        name: "Vannah Anunkor",
        role: "Operations Director",
        photo: t("team-vannah.jpg"),
        bio: "With a background in ABA, education and HR, she oversees staffing, training, scheduling, insurance coordination and compliance, so therapists can focus on helping children thrive.",
      },
    ],
  },

  // /services, "What parents are saying ...", copied exactly (unnamed on their site)
  reviews: {
    title: "What parents are saying",
    items: [
      {
        quote: "Anchor Excelled Learners has been life-changing for our family. My son went from daily meltdowns to being able to use his words when he’s frustrated. The team really listens to us and tailors therapy to what he needs, not a one-size-fits-all approach.",
        name: "A parent",
      },
      {
        quote: "We had tried other ABA services before, but what stood out at Anchor is how much they value the whole family. They gave us tools we could use at home, and I finally feel like we’re all working together toward the same goals.",
        name: "A parent",
      },
      {
        quote: "At first, I was nervous about in-home therapy, but the therapists made my son feel comfortable right away. Now he looks forward to his sessions, and I’ve noticed huge progress in his communication and play skills.",
        name: "A parent",
      },
    ],
  },

  // About page, "What We Stand For" (A, E, L)
  values: {
    title: "What we stand for",
    items: ["Acknowledge every accomplishment", "Excellent, evidence-based care", "Leadership built on respect"],
  },

  // Home: "We accept Medicaid along with most tailored plans!" and the "Networking Providers" logos
  // (Optum, Medicaid, Aetna, Cigna, BCBS); /services and /autismtherapy for the benefits check
  insurance: {
    title: "We accept Medicaid and most tailored plans",
    intro: "We handle eligibility verification and every detail of your benefits check, and we offer financial assistance, because quality care should be available to every family.",
    items: [
      { name: "Medicaid" },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Blue Cross Blue Shield", logo: t("ins-bcbs.png") },
      { name: "Cigna", logo: t("ins-cigna.png") },
      { name: "Optum" },
    ],
    note: "In most cases private insurance pays for ABA therapy. Not sure about your plan? Ask us and we will check it for you.",
  },

  // Header and footer icons on every page
  socials: [
    { network: "facebook", href: "https://www.facebook.com/p/Anchor-Excelled-Learners-61570030360476/" },
    { network: "instagram", href: "https://www.instagram.com/anchorexcelledlearners/" },
  ],

  order: ["proofs", "services", "where", "approach", "story", "voice", "team", "how", "reviews", "values", "start", "faq"],

  faqs: [
    {
      q: "Does ABA work?",
      a: "Yes. ABA is widely recognized as an effective therapy for many people with autism. Research shows it can reduce challenging behaviors, teach new skills and improve overall functioning. It works best when it is tailored to the person and started early, but it can help at any age.",
    },
    {
      q: "Will my insurance pay for therapy?",
      a: "In most cases private insurance will pay for ABA therapy, and Medicaid covers it for children with autism in many states. Most plans need a formal autism diagnosis and a treatment plan from a BCBA. We accept Medicaid along with most tailored plans, and we check your eligibility for you.",
    },
    {
      q: "What age range do you work with?",
      a: "We accept all clients, but most are between 3 and 20 years old. Early intervention, typically between ages 2 and 5, is considered the most effective, and ABA still helps school-aged children, teenagers and adults build skills and independence.",
    },
    {
      q: "Do you offer autism evaluations?",
      a: "Yes. We use the ADOS-2, the Vineland and the BPI-S together to understand your child's social communication, everyday skills and behavior. The assessment feels like guided play or conversation, and a licensed pediatrician reviews the findings and provides the diagnostic confirmation if appropriate.",
    },
    {
      q: "What will therapy look like?",
      a: "Therapy is one-on-one with a trained therapist, often a Registered Behavior Technician supervised by a BCBA. A session might start with a warm-up your child enjoys, then skill practice, then play or break time. Therapists record data during sessions to track progress, and parents are involved so the work carries on at home.",
    },
    {
      q: "Is there a wait list?",
      a: "No. We are accepting new clients now, with no wait list. Fill out the contact form and a member of our team will call you within 48 hours.",
    },
    {
      q: "Where do you provide services?",
      a: "Throughout the greater Wake and Harnett County areas, including Fuquay-Varina, Holly Springs, Apex, Cary, Garner, Raleigh, Angier, Willow Spring, Duncan, Lillington and Mebane. If you are nearby and unsure, reach out and we will talk through coverage with you.",
    },
    {
      q: "Do you have a therapy center?",
      a: "Center-based ABA therapy is coming soon, with one-on-one therapy and group learning in a structured, play-based setting. Ask us to add you to the interest list.",
    },
  ],

  start: {
    title: "Ready to help your child excel?",
    body: "Whether you have questions about our services, want to schedule a consultation or just need more information, fill out the form and a member of our team will call you directly within 48 hours.",
    formTitle: "Contact us today",
    formIntro: "Tell us a little about your child and we will call you back within 48 hours.",
  },

  footer: [
    ["Services", ["Autism evaluations", "In-school support", "Early intervention", "In-home and weekend ABA"]],
    ["Families", ["Service areas", "Our team", "FAQ", "Contact us"]],
  ],
  copyrightName: "Anchor Excelled Learners",
  previewNote: "The logo, team headshots and words are your own, and the evaluation, classroom, reading, painting, playground and puzzle-wall photos are the stock images already on your current site. The top photo and the early intervention and at-home service photos are Unsplash placeholders, until we use photos of your own sessions.",
};

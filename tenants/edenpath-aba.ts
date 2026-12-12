import type { Tenant } from "./types";

// Facts read from edenpathaba.com on Dec 12 2026: home, /about-us, /services, /location, /faq,
// /contact, /blog, and two blog posts (/about-us/blog/aba-therapy-at-home-a-guide-for-parents,
// /about-us/blog/what-happens-before-aba-therapy-begins-a-step-by-step-guide-for-parents).
// The /programmes, /events and /about-us/team pages in their sitemap are leftover Webflow template
// items (Jane Smith, John Doe and so on), so nothing from them is used. No team, founder or story
// is named anywhere on the site, so team, story, gallery, reviews and voice are left out.
// Phone: their header call button shows 301-673-3575 but its tel: link dials +1(845)263-7341; the
// footer, contact page and second header link all use 301-673-3575, so that is used for both here.
// Photos: every image on their site is stock (Unsplash cut-outs, one ChatGPT-made stacked logo), so
// every photo here is an Unsplash placeholder, labelled in its alt text and in previewNote.
// Unsplash IDs (short / image): hero gMy9KkI9vng (photo-1758687126668-770815a22b65), approach
// FV3H8tTuCXE (photo-1758687126058-742cf8befacd), assessment wC3ptwSTkvc
// (photo-1758687127126-c7f3a536da09), play cjOXmi-AFpU (photo-1758687126165-15540f06288b), family
// RO5MpEcLPow (photo-1758687126676-ad9f9ada0d19), life skills 7AVkws3Ka8Q
// (photo-1580377968131-bac075a9a3d7).
// Logo: their own "Logo horizontal.png" (transparent). Colours are theirs: #01395d navy (site and
// wordmark), #01b3aa teal and #f89e31 orange from the logo.

const t = (p: string) => `/t/edenpath-aba/${p}`;

export const edenpathAba: Tenant = {
  slug: "edenpath-aba",
  name: "EdenPath ABA",
  source: "https://edenpathaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 702, height: 165, alt: "EdenPath ABA" },
  motif: "plain",
  font: "dmsans",
  theme: {
    brand: "#01395d",
    onBrand: "#ffffff",
    onBrandMuted: "#cde6f5",
    brandDeep: "#0a6e69",
    soft: "#e8f6f5",
    accent: "#f89e31",
    accentHover: "#f08c17",
    onAccent: "#01395d",
    accentSoft: "#fff1df",
    ink: "#0f2433",
    ink2: "#475866",
    line: "#d7e6e8",
    deep: "#012a45",
    onDeepMuted: "#b9d3e3",
  },

  contact: {
    phone: "301-673-3575",
    phoneHref: "tel:+13016733575",
    email: "office@edenpathaba.com",
    address: ["400 E Pratt Street", "Baltimore, MD 21202"],
  },
  primaryAction: "Start ABA therapy",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "How it works" },
    { href: "#where", label: "Location" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // Home page: "provide personalized, evidence-based therapy right in your home"
    lead: "ABA therapy,",
    highlight: "right at home",
    sub: "Personalized, evidence-based ABA therapy for children across Maryland, with no waitlist. We partner closely with your family to build confidence, skills and lasting success.",
    background: {
      src: t("hero-shirt.jpg"),
      alt: "A father buttoning his young son's plaid shirt in their living room (placeholder photo)",
      position: "47% 40%",
    },
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "Maryland" }, { name: "Baltimore" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "clock", label: "No waitlist" },
    { icon: "home", label: "In-home ABA therapy across Maryland" },
    { icon: "award", label: "Board-certified BCBAs and trained RBTs" },
    { icon: "shield", label: "Most major insurances accepted, Medicaid included" },
  ],

  approach: {
    // Home page, "Why Families Trust EdenPath ABA"
    title: "Why families trust EdenPath ABA",
    body: "We don't just provide therapy. We build relationships, foster trust and drive measurable progress, with a plan that is as unique as the child receiving it and a team that treats you as a partner.",
    photo: {
      src: t("approach-floor.jpg"),
      alt: "A father and his son lying on the living room rug, smiling and talking face to face (placeholder photo)",
    },
    points: [
      ["Custom treatment plans", "Every child begins with a full assessment of strengths, challenges and learning style. The plan then evolves with progress, targeting milestones, behavior goals and communication needs."],
      ["Heart-led therapists", "Board-certified and highly trained, and deeply caring. A focus on consistency, trust and connection helps children feel safe, supported and motivated in their sessions."],
      ["Parents as partners", "Regular updates and structured training sessions help you understand the why behind every technique, so you can reinforce learning at home with confidence."],
      ["Skills for real life", "Requesting help, following routines, playing with peers. We focus on functional skills that carry over to home, school and everyday life."],
    ],
  },

  services: {
    layout: "stack",
    // Services page: "Personalized ABA Services for Real-Life Progress"
    title: "Personalized ABA for real-life progress",
    intro: "Personalized care, real-life results and support for your whole family, delivered in your home, at school and out in the community.",
    items: [
      {
        id: "assessment",
        short: "Assessment and goals",
        title: "Comprehensive assessment and goal setting",
        body: "Our BCBAs start with a detailed evaluation, using observations, caregiver interviews and standardized assessments, to understand your child's strengths, challenges and needs. From there we set clear, achievable goals.",
        photo: t("svc-assessment.jpg"),
        alt: "A father and son working side by side at a desk with a laptop and notebooks (placeholder photo)",
      },
      {
        id: "therapy",
        short: "Play-based therapy",
        title: "Engaging, play-based sessions at home",
        body: "Games, structured play and hands-on activities make sessions fun and motivating, while your child learns important skills in a natural way. Plans are rooted in assessment data, individual goals and your family's input.",
        photo: t("svc-play.jpg"),
        alt: "A father and son building with colorful plastic blocks on a striped rug (placeholder photo)",
      },
      {
        id: "family",
        short: "Family coaching",
        title: "Collaborative family coaching",
        body: "We involve parents and caregivers at every stage. Through guided training and daily strategy support, you become a confident partner in your child's development.",
        photo: t("svc-family.jpg"),
        alt: "A father and son drawing together with markers at a table (placeholder photo)",
      },
      {
        id: "life-skills",
        short: "Real-life skills",
        title: "Skills that work beyond the session",
        body: "Communication, social interaction and self-care, practiced where life happens: at home, at school and in the community. We make sure progress sticks and carries into everyday routines.",
        photo: t("svc-life-skills.jpg"),
        alt: "A boy washing his hands at the kitchen sink at home (placeholder photo)",
      },
    ],
  },

  // About page, "Our Approach"
  values: {
    title: "Rooted in respect, powered by progress",
    items: ["Personalized care", "Play-based learning", "Ongoing progress monitoring", "Professional excellence"],
  },

  steps: {
    title: "From first assessment to meaningful progress",
    intro: "Fill out the form and a member of our care team will reach out within one business day.",
    items: [
      { title: "Discovery", body: "A detailed evaluation of your child's strengths, challenges and needs, and clear goals built around them." },
      { title: "Planning", body: "An individualized therapy plan using evidence-based ABA methods, matched to how your child learns." },
      { title: "Learning", body: "Fun, motivating, play-based sessions where your child builds important skills in a natural way." },
      { title: "Progress", body: "We review outcomes regularly and adjust the plan, so therapy keeps evolving with your child." },
    ],
  },

  where: {
    title: "ABA therapy across Maryland",
    body: "EdenPath ABA provides compassionate, family-centered ABA therapy to children across Maryland. Therapy takes place at home, at school and in community settings, wherever your child can learn most effectively.",
    office: { label: "Our office", lines: ["400 E Pratt Street", "Baltimore, MD 21202"] },
    extra: "We help families with step-by-step guidance on insurance and enrollment, and we'll help you understand your coverage clearly and simply.",
  },

  order: ["proofs", "approach", "services", "values", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "How do I know if ABA therapy is right for my child?",
      a: "If your child has been diagnosed with Autism Spectrum Disorder, or shows signs of developmental or behavioral challenges, ABA therapy can be a powerful support. We begin with a full assessment to see whether our approach fits your child's needs and goals, and guide you through every step.",
    },
    {
      q: "Is there a waitlist?",
      a: "No. EdenPath ABA has no waitlist. Fill out the form or call 301-673-3575, and a member of our care team will reach out within one business day.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We accept most major insurances, including Aetna, CareFirst, Jai Medical Systems, UnitedHealthcare, Fidelis Care, Kaiser Permanente, Horizon, Medicaid, Wellpoint and Priority Partners. Have questions about your plan? We'll help you understand your options.",
    },
    {
      q: "Where does therapy take place?",
      a: "In your home, at school and in community settings, wherever your child can learn most effectively. We work closely with your family to choose the right environment.",
    },
    {
      q: "How many hours per week does ABA therapy require?",
      a: "It depends on your child's age, goals and needs. Most children receive between 10 and 40 hours per week, and our BCBAs will guide you on the schedule that will work best.",
    },
    {
      q: "Who provides the therapy?",
      a: "Experienced Board Certified Behavior Analysts (BCBAs) oversee care, and Registered Behavior Technicians (RBTs) carry out the sessions. All staff are trained, certified and committed to your child's progress and well-being.",
    },
    {
      q: "Do parents take part in therapy?",
      a: "Yes. Parent involvement is a core part of our model. We offer training and coaching to help you apply strategies at home and feel confident supporting your child's development.",
    },
    {
      q: "When will we see progress?",
      a: "Every child's timeline is different. Some families notice positive changes in a few weeks, others see gradual progress over months. Many families notice improvements in behavior, communication and independence within a few months, and we keep tracking and adjusting the plan.",
    },
  ],

  start: {
    title: "Start your child's path to growth today",
    body: "Every child deserves the chance to thrive. Whether it's communication, routines or emotional strength, we're ready to support you.",
    formTitle: "Take the first step",
    formIntro: "Complete the form and a member of our care team will reach out within one business day.",
  },

  footer: [
    ["Services", ["Assessment and goals", "Play-based therapy", "Family coaching", "Real-life skills"]],
    ["Families", ["How it works", "Insurance", "FAQ", "Contact us"]],
    ["About", ["About us", "Location", "Blog", "We are hiring"]],
  ],
  copyrightName: "EdenPath ABA",
  previewNote: "Every photo here is an Unsplash placeholder (the hero, the approach photo and the four service photos), because the images on your current site are stock. The words, steps, FAQs and insurance list come from your own pages.",
};

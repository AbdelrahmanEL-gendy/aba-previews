import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from behavioraldynamicsaba.com (GoDaddy Airo builder), the Fort Collins, Colorado
// practice's own site: home, /about, /about-1 (services), /youth-services, /adult-services, /insurance, /faqs,
// /caregiver-resources, /general-questions and /request-for-services. Every fact and photo is logged with its page
// URL in aba-previews-src/behavioral-dynamics-aba/NOTES.md.
// Their own images: the logo, the two team headshots from /about and the five insurer logos from /insurance.
// Amanda Wellendorf's headshot is cropped to head and hair (modesty rule). The only other photo on their site is
// GoDaddy stock (a puzzle), so the hero, approach, service and values photos are Unsplash placeholders:
// hero photo-1660155043077-2575b0f9be80, approach photo-1562801529-cc2207711da6,
// youth photo-1612769017821-ef1d212d5c00, adults photo-1753354868590-81ed82047c4f,
// caregivers photo-1758687125866-6b9d86d41cc5, resources photo-1687660187066-dc7e95eb3c5e,
// values photo-1498252538543-fc27aee78db2. The hero file has a light dark-to-clear wash baked into its left side so
// the headline keeps its contrast, and its top is extended with a blurred stretch of the street background (150px) so heads
// clear the hero's hidden parallax margin. Accent is the tan of the "D" in their logo, brand the orange.
// The site names no owner and publishes no founder story or reviews, so there is no story or reviews section.
// The values are their ten core values from /about, the lines trimmed. LinkedIn is the one social linked
// (on /general-questions).

const t = (p: string) => `/t/behavioral-dynamics-aba/${p}`;

export const behavioralDynamicsAba: Tenant = {
  slug: "behavioral-dynamics-aba",
  name: "Behavioral Dynamics ABA",
  source: "https://behavioraldynamicsaba.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo.png"), width: 1200, height: 206, alt: "Behavioral Dynamics" },
  motif: "plain",
  font: "lexend",
  theme: {
    brand: "#a9532f",
    onBrand: "#ffffff",
    onBrandMuted: "#f6e1d6",
    brandDeep: "#a24c2a",
    soft: "#fbf3ec",
    accent: "#e0b26a",
    accentHover: "#e8c283",
    onAccent: "#1f1713",
    accentSoft: "#f8ecd6",
    ink: "#1f1a17",
    ink2: "#5a514b",
    line: "#eadfd6",
    deep: "#2a1f1a",
    onDeepMuted: "#dccbbf",
  },

  contact: {
    phone: "(970) 632-7252",
    phoneHref: "tel:+19706327252",
    email: "Mail@BehavioralDynamicsABA.com",
    fax: "(970) 456-1996",
  },
  primaryAction: "Contact us",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#approach", label: "Our approach" },
    { href: "#team", label: "Our team" },
    { href: "#values", label: "Core values" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Fun, supportive ABA for",
    highlight: "youth and adults",
    sub: "Compassionate, evidence-based ABA therapy at home and throughout the community, from a Fort Collins team that tailors every plan to the person.",
    background: {
      src: t("hero-community.jpg"),
      alt: "A teenage boy and a man sharing a milkshake on a city street (placeholder photo)",
      position: "center 0%",
      mobilePosition: "52% 0%",
    },
    finderTitle: "Where therapy happens",
    photos: [
      { src: t("values-trail.jpg"), alt: "A man and a boy walking a trail through green foothills below the mountains (placeholder photo)", position: "48% center" },
    ],
  },

  areas: [{ name: "Fort Collins" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "trees", label: "In the community" },
    { icon: "users", label: "At day programs and work" },
  ],

  proofs: [
    { icon: "users", label: "BCBAs, BCaBAs and RBTs on one team" },
    { icon: "heart", label: "ABA for school-aged children, teens and adults" },
    { icon: "shield", label: "Medicaid and most private insurance accepted" },
    { icon: "award", label: "Every staff member trained in HIPAA, crisis management, first aid and safety" },
  ],

  approach: {
    title: "What makes Behavioral Dynamics unique",
    body: "We specialize in ABA for people with diverse diagnoses, including autism, Down syndrome and intellectual disabilities. Our personalized treatment plans, grounded in ABA research, aim to improve communication, social skills and behavior at home and in the community. We also help families and caregivers by streamlining intake, managing data and conducting assessments efficiently.",
    photo: {
      src: t("approach-basketball.jpg"),
      alt: "A smiling teenage boy holding a basketball under an outdoor hoop (placeholder photo)",
    },
    points: [
      ["Assessments first", "Functional behavior, preference and skills assessments show why behaviors happen, what motivates the person and where to begin."],
      ["One-on-one sessions", "Personalized sessions use naturalistic teaching in everyday activities, with Discrete Trial Training for structured skill-building."],
      ["Caregivers in the loop", "We train parents and caregivers to use the plan between sessions, so new skills carry into everyday life."],
      ["Data you can see", "Therapists track progress in Central Reach and review it with you, adjusting the plan together when needed."],
    ],
  },

  services: {
    title: "ABA for every stage of life",
    intro: "Evidence-based ABA for individuals with diverse diagnoses, in-home and in the community, with close collaboration with interdisciplinary teams so the process stays smooth.",
    layout: "grid",
    items: [
      {
        id: "youth",
        short: "Youth services",
        title: "ABA for children and teens",
        body: "For school-aged children, adolescents and teenagers: assessments, 1:1 sessions and targeted interventions for daily living, communication and social skills, at home and in the community.",
        photo: t("svc-youth.jpg"),
        alt: "A boy shooting a basketball on an outdoor court (placeholder photo)",
      },
      {
        id: "adults",
        short: "Adult services",
        title: "ABA for adults",
        body: "Reducing challenging behaviors, building life skills and joining in community activities, with support at home, at day programs, at work and wherever it is needed.",
        photo: t("svc-adults.jpg"),
        alt: "A smiling man in an apron holding a crate of tomatoes in a grocery store (placeholder photo)",
      },
      {
        id: "caregivers",
        short: "Caregiver training",
        title: "Parent and caregiver training",
        body: "Consultation and training on behavior and treatment plans, so you can reinforce new skills between sessions with confidence.",
        photo: t("svc-caregivers.jpg"),
        alt: "A father and his son talking and laughing on the living room sofa (placeholder photo)",
      },
      {
        id: "resources",
        short: "Caregiver resources",
        title: "Resources beyond ABA",
        body: "Local support such as The Arc of Larimer County and Foothills Gateway, plus respite, housing and vocational resources to continue the journey beyond ABA.",
        photo: t("svc-resources.jpg"),
        alt: "An adult and two children sitting together on red rocks looking out over the hills (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "How to get started",
    intro: "A referral from your physician comes first. From there, we take it step by step with you.",
    items: [
      { title: "Get a referral", body: "We need an ABA referral letter from your physician before assessment. We are happy to answer any questions about this process." },
      { title: "Request services", body: "Send us your details, the city you live in, diagnosis, insurance and whether you would like services at home, in the community or both." },
      { title: "Meet with us", body: "An initial intake meeting with you and your individual helps us learn about their behaviors and skills." },
      { title: "Assessments and a plan", body: "Functional behavior, preference and skills assessments shape a personalized treatment plan, and 1:1 sessions begin." },
    ],
  },

  team: {
    title: "Meet the team",
    intro: "Our Board Certified Behavior Analysts, Assistant Behavior Analysts and Registered Behavior Technicians are dedicated to delivering the highest quality of care and support.",
    style: "portrait",
    people: [
      {
        name: "Rosie Weigel, B.S., BCaBA",
        role: "Board Certified Assistant Behavior Analyst",
        photo: t("team-rosie.jpg"),
        alt: "Rosie Weigel",
        bio: "With over 15 years in ABA, Rosie began in early-intervention clinics and worked as an RBT across age groups before earning her BCaBA in 2019. She lives in Fort Collins with her husband, Nate, and their two daughters.",
      },
      {
        name: "Amanda Wellendorf, M.S., BCBA",
        role: "Board Certified Behavior Analyst",
        photo: t("team-amanda.jpg"),
        alt: "Amanda Wellendorf",
        bio: "Amanda found ABA through her older sister, also a BCBA. She moved to Colorado in 2020 as an RBT, earned her Master of Science from St. Cloud State University in 2022 and her BCBA shortly after. She values full team involvement for every individual.",
      },
    ],
  },

  voice: {
    quote: "Our goal is to deliver high-quality, ethical care that supports growth and lasting skills for a diverse range of clients.",
    name: "Behavioral Dynamics",
    role: "Our mission",
  },

  values: {
    title: "We believe in our core values",
    items: [
      "Client-centered care: The unique needs and goals of each individual come first, with personalized and compassionate care.",
      "Evidence-based practices: Interventions that are scientifically validated and effective.",
      "Professionalism and integrity: The highest standards in every interaction, with transparency and accountability.",
      "Continuous improvement: Staying current with ABA research and technology to keep improving our services.",
      "Collaboration and partnership: Working closely with clients, families, caregivers and stakeholders, because teamwork drives outcomes.",
      "Community impact: Promoting inclusion, independence and quality of life for people with disabilities.",
      "Ethical responsibility: Protecting the well-being and dignity of our clients and their families.",
      "Diversity and inclusivity: Respecting and celebrating individual differences among our clients and staff.",
      "Innovation: Seeking new ways to enhance our services and outcomes.",
      "Commitment to excellence: Striving for the highest quality of care in every part of our practice.",
    ],
  },

  where: {
    title: "At home and out in the community",
    body: "Our therapists come to you, at home and throughout the community, including day programs, work and other places where support is needed. Tell us the city you live in when you request services.",
    office: {
      label: "Office hours",
      lines: ["Monday to Thursday: 8:30 am to 5:00 pm", "Friday: 8:30 am to 4:00 pm", "Mailing address: 2519 S. Shields St. Suite 1K #567, Fort Collins, CO 80526"],
    },
    extra: "We schedule therapists in 1.5-hour blocks from 7:00 am to 6:00 pm. After-school hours, 2:30 to 6:00 pm, are in high demand, so a few flexible time options help.",
  },

  faqs: [
    {
      q: "What is ABA?",
      a: "Applied Behavior Analysis uses methods from learning science to improve important behaviors that affect how we interact with others. ABA therapy identifies the reasons behind challenging behaviors and develops strategies to replace them with more appropriate ones, using techniques such as positive reinforcement, prompting and shaping, and functional behavior assessments.",
    },
    {
      q: "Who can benefit from ABA?",
      a: "People of all ages, from toddlers to adults. It is particularly effective for autism spectrum disorder and intellectual and developmental disabilities, and it can also help with ADHD, anxiety disorders, developmental delays and behavioral challenges.",
    },
    {
      q: "Do I need a referral?",
      a: "Yes. We must have an ABA referral letter from your physician before assessment. We are happy to answer any questions you have about this process.",
    },
    {
      q: "What does the first part of the process look like?",
      a: "We start with an intake meeting with both the caregiver and the individual. Then we conduct a functional behavior assessment to learn why challenging behaviors occur, preference assessments to find what motivates the individual, and skills assessments to pinpoint strengths and areas to work on.",
    },
    {
      q: "Are your therapists certified?",
      a: "Yes. Our team includes BCBAs, BCaBAs and RBTs, and every staff member is certified and trained in HIPAA compliance, crisis management, first aid and safety protocols.",
    },
    {
      q: "How long does ABA therapy usually last?",
      a: "It depends on the individual's progress, goals and funding. It can range from several months to a few years, with sessions typically scheduled several times a week.",
    },
    {
      q: "How do you involve parents and caregivers?",
      a: "We provide training and support on therapy strategies and teach caregivers to use behavior plans outside of sessions, with ongoing consultations and resources so progress stays consistent.",
    },
    {
      q: "How can I track progress?",
      a: "Our therapists use the Central Reach data system to track targeted behaviors and skills over time, and they review the data with you regularly so you can decide on plan changes together.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We accept Medicaid and most private insurance, including Aetna, Anthem Blue Cross Blue Shield, Cigna Healthcare, UnitedHealthcare and Health First Colorado. If you don't see your insurance, let us know.",
    },
  ],

  start: {
    title: "Request ABA services",
    body: "Tell us a little about your individual and our team will reach out. Please note that we need a referral from your physician before evaluation.",
    formTitle: "Contact us",
    formIntro: "Leave your details and we will be in touch about next steps.",
  },

  footer: [
    ["Services", ["Youth services", "Adult services", "Caregiver training", "Caregiver resources"]],
    ["Help", ["FAQ", "Contact us"]],
    ["Areas we serve", ["Fort Collins"]],
  ],
  copyrightName: "Behavioral Dynamics ABA",

  insurance: {
    title: "Insurance we accept",
    intro: "We accept Medicaid and most private insurance. If you don't see your insurance, let us know.",
    items: [
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Anthem Blue Cross Blue Shield", logo: t("ins-anthem-bcbs.png") },
      { name: "Cigna Healthcare", logo: t("ins-cigna.png") },
      { name: "UnitedHealthcare", logo: t("ins-unitedhealthcare.png") },
      { name: "Health First Colorado, Colorado's Medicaid program", logo: t("ins-health-first-colorado.png") },
    ],
  },
  socials: [{ network: "linkedin", href: "https://www.linkedin.com/company/behavioral-dynamics-aba/about" }],

  previewNote: "The logo, the team headshots and the insurer logos are from your own website. The hero, approach, service and values photos are placeholders from Unsplash.",
};

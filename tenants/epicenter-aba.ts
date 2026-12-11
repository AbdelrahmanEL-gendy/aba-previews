import type { Tenant } from "./types";

// Facts read from epicenteraba.com on Dec 12 2026: home, /why-epicenter, /services,
// /aba-therapy-services, /speech-language-services, /academics, /diagnosis, /school,
// /aba-therapy-covered-by-insurance, /faq, /about-aba-therapy, /contact-us, /parent-training,
// /career-opportunities-applied-behavior-analysis-jobs, /practicum-program, /refer-a-family,
// /community, /marniekatz and the team bios (Marnie Katz, Mark Shankman, Frankie Haupricht).
// The logo, the Town Center photo and the team headshots are from their site. Their clinic
// photos are only 768px wide, so the activity photos are free stock images, marked as
// placeholders. Service descriptions are condensed from their pages for them to review.

const t = (p: string) => `/t/epicenter-aba/${p}`;

export const epicenterAba: Tenant = {
  slug: "epicenter-aba",
  name: "Epicenter ABA Therapy",
  source: "https://www.epicenteraba.com",
  readOn: "Dec 12 2026",

  // Black lettering: usable on light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 278, height: 103, alt: "Epicenter ABA Therapy" },
  motif: "plain",
  font: "lexend",
  theme: {
    brand: "#1d5c66",
    onBrand: "#ffffff",
    onBrandMuted: "#d3eaee",
    brandDeep: "#1a6470",
    soft: "#eaf5f5",
    accent: "#5ad88d",
    accentHover: "#46c87b",
    onAccent: "#0d2b1c",
    accentSoft: "#e2f7ea",
    ink: "#12292d",
    ink2: "#475d61",
    line: "#d4e5e6",
    deep: "#0f3237",
    onDeepMuted: "#b8d5d9",
  },

  contact: {
    phone: "216.508.4050",
    phoneHref: "tel:+12165084050",
    email: "Intake@EpicenterABA.com",
    address: ["6565 Davis Industrial Parkway", "Solon, OH 44139"],
  },
  primaryAction: "Request services",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Where we work" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "Where play meets",
    highlight: "progress",
    sub: "Play-based, individualized ABA and speech-language therapy for children, in our Solon clinic, at school or at home across Northeast Ohio.",
    background: {
      src: t("hero.webp"),
      alt: "A young boy listening to his teddy bear's heartbeat with a toy stethoscope (placeholder photo)",
      position: "75% 35%",
      mobilePosition: "68% 30%",
    },
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "Solon" }, { name: "Greater Cleveland" }, { name: "Northeast Ohio" }],
  settings: [
    { icon: "pin", label: "In our Solon clinic" },
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school or daycare" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "sparkles", label: "An 11,000 sq. ft. clinic with a full indoor gym" },
    { icon: "users", label: "A BCBA, case manager and RBTs for every child" },
    { icon: "heart", label: "ABA, speech and tutoring under one roof" },
    { icon: "shield", label: "Aetna, Anthem, CareSource, Medical Mutual and more" },
  ],

  approach: {
    title: "More than a space. Therapy reimagined.",
    body: "Through compassion, patience and support, we reduce the behaviors that block learning, teach socially appropriate replacement behaviors and build skills where your child needs them. Our Solon clinic has a full indoor gym, sensory rooms, an imaginative Town Center, art and lunch rooms and school-ready classrooms, so new skills are practiced in places that feel like real life.",
    photo: {
      src: t("town-center.webp"),
      alt: "The Town Center play area inside Epicenter's Solon clinic, under a hanging Epicenter Town Center sign",
    },
    points: [
      ["A dedicated team", "Every child has a Board Certified Behavior Analyst, a case manager and Registered Behavior Technicians working in tandem, all overseen by our Clinical Director."],
      ["Customized treatment", "Recommended hours are based on what is medically necessary for your child to succeed, and on research about the intensity that produces strong outcomes."],
      ["Play-based and natural", "We combine Discrete Trial Training with Natural Environment Teaching, so your child's day looks like school, home and the community."],
      ["Families at the center", "Your family's values and feedback are built into your child's plan, and you meet with your BCBA for at least one hour of family training each month."],
    ],
  },

  services: {
    title: "All-in-one support for your child",
    intro: "ABA therapy, speech-language therapy and tutoring, coordinated under one roof or in the comfort of your home.",
    draft: true,
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "ABA therapy at the clinic, at home and at school",
        body: "An individualized plan for your child's developmental and behavioral needs, supervised by a Board Certified Behavior Analyst, with parent and teacher training. We build on your child's strengths and practice each new skill with different people and in different places.",
        photo: t("aba.webp"),
        alt: "A father and son building a colorful tower together on a living room rug (placeholder photo)",
      },
      {
        id: "speech",
        short: "Speech-language therapy",
        title: "Speech-language therapy, with or without ABA",
        body: "Play-based therapy with our Speech-Language Pathologist for speech clarity, language, social communication, AAC and more. Speech-only appointments are available, and when your child has both, speech and ABA goals are planned together.",
        photo: t("speech.webp"),
        alt: "A man and a boy reading a book aloud together on the couch (placeholder photo)",
      },
      {
        id: "evaluations",
        short: "Autism evaluations",
        title: "Autism evaluations with no waitlist",
        body: "Comprehensive evaluations for children ages 3 to 21, led by licensed psychologists and developmental specialists. On average, families receive the full written report within 4 weeks, with clear recommendations for next steps.",
        photo: t("assessment.webp"),
        alt: "A young boy working on a jigsaw puzzle at the kitchen table (placeholder photo)",
      },
      {
        id: "tutoring",
        short: "Autism tutoring",
        title: "Academic tutoring alongside therapy",
        body: "Through our partnership with North Coast Tutoring Services, licensed tutors bring multi-sensory reading and math support into our clinic or your home, scheduled around your child's ABA and speech sessions.",
        photo: t("tutoring.webp"),
        alt: "A man helping a boy with his schoolwork at a desk (placeholder photo)",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training and family support",
        body: "Our Parent Training Series helps you understand why behaviors happen and what your child may be trying to communicate, in person or virtually. Strategies carry over from therapy into everyday life at home.",
        photo: t("parents.webp"),
        alt: "A father lying on the floor building a wooden train track with his son (placeholder photo)",
      },
      {
        id: "schools",
        short: "School support",
        title: "Support for schools and daycares",
        body: "Consultation and assessment, on-site ABA classroom support and staff training, with therapists certified through Epicenter who follow each student's IEP and behavior plan, from 1:1 support toward independence.",
        photo: t("schools.webp"),
        alt: "Three children working on a laptop and tablets at a library table (placeholder photo)",
      },
    ],
  },

  steps: {
    title: "Getting started with Epicenter",
    intro: "Our intake team walks you through each step, and you can ask questions at every one.",
    items: [
      { title: "Reach out", body: "Call our Client Service Coordinator at 216.508.4050 or email Intake@EpicenterABA.com." },
      { title: "We check your coverage", body: "We make sure you're covered before therapy begins, and explain other funding options if you need them." },
      { title: "Meet a clinician", body: "We schedule a time for you to meet one of our clinicians, who answers your questions about Epicenter and ABA." },
      { title: "A plan for your child", body: "Treatment begins with an individualized plan, with hours based on what is medically necessary for your child." },
    ],
  },

  where: {
    title: "Serving families across Northeast Ohio",
    body: "Therapy takes place in our Solon clinic, in your home, at school or daycare and out in the community, across the Greater Cleveland area.",
    office: {
      label: "Office and clinic",
      lines: ["6565 Davis Industrial Parkway", "Solon, OH 44139"],
    },
    extra: "Clinical hours are Monday to Friday, 8:00 am to 5:30 pm. Weekends are by appointment only, and after hours are available as clinically appropriate.",
    photo: { src: t("outdoor-play.webp"), alt: "Three young boys playing with toy trucks outdoors (placeholder photo)" },
  },

  team: {
    title: "The people behind your child's care",
    intro: "A family-owned practice, founded in Cleveland by Board Certified Behavior Analyst Marnie Katz.",
    people: [
      { name: "Mara 'Marnie' Katz, M.A., BCBA, COBA", role: "Founder and Owner", photo: t("marnie.webp"), alt: "Marnie Katz" },
      { name: "Mark Shankman", role: "Owner", photo: t("mark.webp"), alt: "Mark Shankman" },
      { name: "Frankie Haupricht, M.A., BCBA, COBA", role: "Clinical Director", photo: t("frankie.webp"), alt: "Frankie Haupricht" },
      { name: "Katie Kuhlmann, M.S., CCC-SLP", role: "Speech-Language Pathologist", photo: t("katie.webp"), alt: "Katie Kuhlmann" },
    ],
  },

  voice: {
    quote: "Our mission is simple: provide individualized treatment that allows every child to reach their maximum potential and independence.",
    name: "Marnie and Mark",
    role: "Founders",
  },

  faqs: [
    {
      q: "What is ABA?",
      a: "Applied Behavior Analysis is a scientifically proven approach that reduces problem behaviors and makes socially significant changes in a person's life. Our clinicians find what motivates your child and use it to teach new skills, in a natural and creative environment, with your family's values built into the plan.",
    },
    {
      q: "Is ABA therapy covered by insurance?",
      a: "ABA is covered by most insurances. We currently accept Aetna, Anthem BlueCross BlueShield, CareSource and CareSource Marketplace plans, Cleveland Clinic insurance plans, Medical Mutual, and UnitedHealthcare and UnitedHealthcare Community Plan. Call 216.508.4050 to ask about the Autism Scholarship, the Jon Peterson Grant, Payer of Last Resort, Ohio Early Intervention, out-of-pocket payment or a single case agreement.",
    },
    {
      q: "Can my child have speech therapy without ABA?",
      a: "Yes. Speech-only appointments are available. If your child also receives ABA with us, our Speech-Language Pathologist works with the ABA team so goals and strategies line up.",
    },
    {
      q: "How long is a typical ABA session?",
      a: "Every child has an individualized plan. Typically each session lasts two to four hours, five days a week, and most of our clients have two to three sessions per day.",
    },
    {
      q: "How often will I see my BCBA?",
      a: "Our BCBAs are present for at least 10% of the direct therapy your child receives each week, and you meet with your BCBA for at least one hour of family training each month.",
    },
    {
      q: "Can my ABA therapist attend school with my child?",
      a: "We work with your child's school whenever possible. Epicenter delivers therapy in home, school, daycare, clinic and community settings.",
    },
    {
      q: "Do you offer autism evaluations?",
      a: "Yes. Our Autism Assessment Program is for children ages 3 to 21, with no waitlist. Assessments are currently self-pay, and we review fees with you before scheduling. You are never required to enroll in ABA with us afterwards.",
    },
    {
      q: "How do I get started?",
      a: "Contact our Client Service Coordinator at 216.508.4050 or Intake@EpicenterABA.com. We will walk you through intake and schedule a time for you to meet one of our clinicians.",
    },
  ],

  start: {
    title: "One goal: your child's success",
    body: "Tell us a little about your child, and our intake team will reach out to talk through services, availability and next steps.",
    formTitle: "Request services",
    formIntro: "Leave your details and our Client Service Coordinator will contact you.",
  },

  footer: [
    ["Services", ["ABA therapy", "Speech-language therapy", "Autism evaluations", "Autism tutoring", "Parent training", "Schools and daycares"]],
    ["Families", ["Insurance", "FAQs", "Forms", "Refer a family", "Pay my bill", "Contact us"]],
    ["About", ["Why Epicenter?", "About us", "Our team", "Career opportunities", "Practicum program", "Blog"]],
  ],
  copyrightName: "Epicenter ABA Therapy",
  previewNote: "Photos marked as placeholders are free stock images. The Town Center photo, team photos and logo are from your current site.",
};

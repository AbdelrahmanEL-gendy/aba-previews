import type { Tenant } from "./types";

// Facts read from shiningpathwayaba.com on Dec 16 2026: home, /about-us, /offerings, /our-values,
// /contact-us, /parent-feedback, /join-our-team and /1556-2 (Clinic Tours), every page in their sitemap.
// The CEO story is told in his own words on /about-us, where he gives his first name only (Antwan).
// The site gives no street address or town. "The Rapid City area" comes from their NPI listing
// (Summerset, SD, a Rapid City suburb); no address is shown. The site publishes no reviews, no insurer
// list and no staff names, so there is no reviews, insurance or named team section.
// Every photo and the logo are their own: the CEO photo, the 13 staff portraits and the clinic sign photo
// from /about-us. Their stock Pexels images (mountain sunset, alphabet letters, office sessions) are not used.
// Full facts and photo log: aba-previews-src/shining-pathway-aba/NOTES.md

const t = (p: string) => `/t/shining-pathway-aba/${p}`;

export const shiningPathwayAba: Tenant = {
  slug: "shining-pathway-aba",
  name: "Shining Pathway ABA",
  source: "https://shiningpathwayaba.com",
  readOn: "Dec 16 2026",

  // Their own logo, with the mountains set closer over the name so it reads at header size
  logo: { src: t("logo.png"), width: 608, height: 206, alt: "Shining Pathway ABA" },
  motif: "plain",
  font: "fraunces",
  // Their logo's black mountains and sky-blue light, deepened to a mountain blue for text contrast
  theme: {
    brand: "#1d4f7a",
    onBrand: "#ffffff",
    onBrandMuted: "#d3e5f4",
    brandDeep: "#1d4f7a",
    soft: "#eaf3fb",
    accent: "#73b6eb",
    accentHover: "#5ea9e4",
    onAccent: "#0b1d2b",
    accentSoft: "#e4f1fb",
    ink: "#111c26",
    ink2: "#4a5866",
    line: "#d6e3ee",
    deep: "#0f2236",
    onDeepMuted: "#b9cbe0",
  },

  contact: {
    phone: "(605) 872-5397",
    phoneHref: "tel:+16058725397",
    email: "info@shiningpathwayaba.com",
    fax: "(605) 415-4418",
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our story" },
    { href: "#gallery", label: "Our team" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "A shining pathway",
    highlight: "for your child",
    sub: "Clinic-based ABA therapy, parent training and early intervention for children with autism and their families in the Rapid City area.",
    background: {
      src: t("clinic-sign.jpg"),
      alt: "A Shining Pathway ABA team member standing under the mountain logo sign in the clinic",
      position: "center 40%",
    },
    photos: [
      {
        src: t("staff-man.jpg"),
        alt: "A smiling Shining Pathway ABA team member in a navy team shirt",
        position: "center 35%",
      },
      {
        src: t("staff-curls.jpg"),
        alt: "A smiling Shining Pathway ABA team member in a light blue shirt",
        position: "center 30%",
      },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "the Rapid City area" }],
  settings: [
    { icon: "heart", label: "At our clinic" },
    { icon: "users", label: "Parent training" },
    // "birth to four" is in the proofs and services; the short label keeps the chip on one line
    { icon: "sparkles", label: "Early intervention" },
  ],

  proofs: [
    { icon: "heart", label: "Play-based and assent-based therapy" },
    { icon: "users", label: "Parent training to carry therapy home" },
    { icon: "sparkles", label: "Early intervention from birth to age four" },
    { icon: "pin", label: "Clinic tours welcome, just ask" },
  ],

  approach: {
    title: "Therapy shaped around each child",
    // Their mission, word for word from the home page "About Our Mission"
    body: "Our mission is to create an innovative, resource-rich environment that fosters learning and creativity in individuals with autism. We are dedicated to empowering families by providing the tools and support they need to help their children reach their full potential.",
    photo: {
      src: t("staff-braid.jpg"),
      alt: "A smiling Shining Pathway ABA team member in a light blue team shirt",
    },
    points: [
      ["Personalized therapy", "Tailored ABA therapy designed to meet the unique needs of each child, fostering individual progress and development."],
      ["Evidence-based approaches", "Scientifically proven methods that build skills and promote long-term success."],
      ["Family-centered care", "Parents take part in training, so support stays consistent at the clinic and at home."],
      ["Play-based and assent-based", "Positive reinforcement strategies within play-based and assent-based therapy models."],
    ],
  },

  values: {
    title: "Our values",
    // "Name: line" pairs, each line condensed from that value on /our-values
    items: [
      "Patience: Every child progresses at their own pace, so we meet each interaction with patience.",
      "Understanding: Empathy is at the heart of our practice, and our strategies fit each child's needs.",
      "Consistency: Stable, reliable support and routine help children feel secure and ready to learn.",
      "Empowerment: We give children and families the tools for greater independence and confidence.",
      "Community: We build belonging among our families and advocate for autism acceptance.",
    ],
  },

  where: {
    title: "Come and see our clinic",
    body: "Therapy happens at our clinic, a resource-rich space built for learning and creativity. Whether you are a caregiver looking for services, a professional interested in joining our team, or simply want to understand what compassion-based ABA is all about, we would love to have you in for a tour.",
    photo: {
      src: t("staff-tan.jpg"),
      alt: "A smiling Shining Pathway ABA team member in a grey team shirt",
    },
    extra: "To book a tour, call (605) 872-5397 or send us a message below.",
  },

  story: {
    eyebrow: "Meet our CEO",
    title: "From Benton Harbor to Shining Pathway",
    // Close paraphrase of "The CEO" on /about-us, kept in his own first person
    paragraphs: [
      "Hello, my name is Antwan, and I'm from Benton Harbor, Michigan. My journey to leading in the ABA field is a story of dedication, diverse experiences and an unwavering commitment to helping children with autism.",
      "My career took a pivotal turn when I joined a company providing services to autistic children. Over six to seven years I immersed myself in Applied Behavior Analysis, and found a deep understanding of, and passion for, supporting children with autism and their families.",
      "That work showed me the transformative power of specialized care. Recognizing the growing need for accessible and effective autism support, I am now channeling my passion and expertise into Shining Pathway ABA.",
    ],
    photo: {
      src: t("antwan.jpg"),
      alt: "Antwan, CEO of Shining Pathway ABA, smiling in a grey team shirt",
      position: "center 25%",
    },
    signoff: { name: "Antwan", role: "CEO, Shining Pathway ABA" },
  },

  services: {
    title: "Tailored ABA programs for children",
    intro: "Clinic therapy, parent training and early intervention, each built on a care plan made for your child.",
    draft: true,
    items: [
      {
        id: "aba",
        short: "Clinic therapy",
        title: "Clinic therapy",
        body: "Personalized treatment plans carried out by certified professionals to build social, communication and daily living skills.",
        photo: "",
        alt: "",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training",
        body: "Comprehensive sessions that give families the knowledge and skills to continue and reinforce therapy techniques at home.",
        photo: "",
        alt: "",
      },
      {
        id: "early",
        short: "Early intervention",
        title: "Early intervention programs",
        body: "For children from birth to four, targeting key developmental areas to give a strong foundation for future growth and learning.",
        photo: "",
        alt: "",
      },
      {
        id: "plans",
        short: "Tailored care plans",
        title: "Tailored care plans",
        body: "An individualized plan for every child, built around their unique strengths, needs and goals so therapy stays effective and personal.",
        photo: "",
        alt: "",
      },
    ],
  },

  steps: {
    title: "Getting started",
    intro: "Three steps from your first question to a plan made for your child.",
    items: [
      { title: "Get in touch", body: "Fill in the Get Started form or give us a call, and our team will reach out." },
      { title: "Tour the clinic", body: "Come in, see the space and meet the team, and ask anything about compassion-based ABA." },
      { title: "Your child's care plan", body: "We create an individualized plan around your child's unique strengths, needs and goals." },
    ],
  },

  gallery: {
    eyebrow: "Our team",
    title: "The team your child will know",
    intro: "Meet the passionate, dedicated people behind Shining Pathway ABA.",
    items: [
      { src: t("team-2.jpg"), alt: "A smiling Shining Pathway ABA team member in a light blue team shirt", position: "center 30%" },
      { src: t("team-1.jpg"), alt: "A Shining Pathway ABA team member in a navy team shirt and black jacket", position: "center 30%" },
      { src: t("team-3.jpg"), alt: "A smiling Shining Pathway ABA team member with long red hair", position: "center 30%" },
      { src: t("team-8.jpg"), alt: "A smiling Shining Pathway ABA team member in a maroon shirt", position: "center 25%" },
      { src: t("team-4.jpg"), alt: "A smiling Shining Pathway ABA team member in a light blue team shirt", position: "center 30%" },
      { src: t("team-6.jpg"), alt: "A smiling Shining Pathway ABA team member in a tan team shirt", position: "center 40%" },
      { src: t("team-7.jpg"), alt: "A smiling Shining Pathway ABA team member in a black shirt", position: "center 28%" },
      { src: t("team-5.jpg"), alt: "A smiling Shining Pathway ABA team member in a light blue team shirt", position: "center 28%" },
    ],
  },

  // Their tagline, from the home page hero
  voice: {
    quote: "Guiding growth and inspiring success, together towards brighter tomorrows.",
    name: "Shining Pathway ABA",
    role: "our promise to every family",
  },

  order: ["proofs", "values", "approach", "where", "story", "services", "gallery", "how", "voice", "faq", "start"],

  faqs: [
    {
      q: "Who do you work with?",
      a: "We provide ABA therapy for children with autism and support their families. Our early intervention programs are designed for children from birth to four years.",
    },
    {
      q: "Where does therapy take place?",
      a: "Our therapy is clinic-based. Certified professionals carry out your child's personalized treatment plan at our clinic, a space designed to foster learning and creativity.",
    },
    {
      q: "Can I tour the clinic first?",
      a: "Yes. Whether you are a caregiver looking for services, a professional, or someone wanting to understand compassion-based ABA, we would love to have you in for a tour. Call us or send a message to book one.",
    },
    {
      q: "How are parents involved?",
      a: "Parent training is part of our care. Our sessions equip families with the knowledge and skills to continue and reinforce therapy techniques at home, so your child gets consistent support.",
    },
    {
      q: "What does play-based and assent-based mean?",
      a: "We deliver high-quality ABA with advanced positive reinforcement strategies inside play-based and assent-based therapy models, so children learn through play and their willingness to take part is respected.",
    },
    {
      q: "How do I get started?",
      a: "Fill in our Get Started form or call (605) 872-5397. You can also email info@shiningpathwayaba.com, and our team will reach out.",
    },
    {
      q: "Are you hiring?",
      a: "We'd love for you to be part of our team. Fill in the form on our Join our team page and send a copy of your résumé to info@shiningpathwayaba.com.",
    },
  ],

  start: {
    title: "Start your child's journey",
    body: "Contact us today to begin a specialized ABA therapy program that empowers your child's development and growth.",
    formTitle: "Get started",
    formIntro: "Share a few details and our team will reach out.",
  },

  footer: [
    ["Services", ["Clinic therapy", "Parent training", "Early intervention", "Tailored care plans"]],
    ["Shining Pathway", ["Our approach", "FAQ", "Contact"]],
  ],
  copyrightName: "Shining Pathway ABA",

  // Linked in their site header and footer
  socials: [
    { network: "facebook", href: "https://www.facebook.com/profile.php?id=61563954147927" },
    { network: "instagram", href: "https://www.instagram.com/shiningpathwayaba/" },
  ],
  previewNote: "Every photo and the logo are from your current site.",
};

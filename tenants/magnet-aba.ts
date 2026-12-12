import type { Tenant } from "./types";

// Facts read from magnetaba.com on Dec 12 2026: home, /about-us, /services, /insurances, /locations,
// /contact-us, /referral, /careers, /alexandra-beck and the state pages in the Locations menu
// (/locations/aba-therapy-in-colorado, -kansas, -kentucky, -massachusetts, -michigan, -missouri,
// -nevada, -new-jersey, -north-carolina, -ohio, -tennessee, -vermont). Ages 2 to 18, no waitlist and
// 8 AM to 8 PM seven days a week appear on every state page checked. The insurer list is the
// Insurance menu of their contact and referral forms, plus the Ohio page's plan list.
// Their About page is three generic sentences with no team or founder; the only named person on the
// site is Alexandra Beck, BCBA, Chief Clinical Officer (her author page).
// Photos: all are from their own site (home hero, home CTA, about, referral, insurances, careers,
// locations and terms page headers). Several look AI-generated; none are labelled as stock. Three
// had a rounded white frame baked in (home CTA, careers contact, location cities), cropped away here.
// The logo is their magnet-logo.avif converted to PNG.
// Service descriptions are condensed from their homepage and state pages for them to review.

const t = (p: string) => `/t/magnet-aba/${p}`;

export const magnetAba: Tenant = {
  slug: "magnet-aba",
  name: "Magnet ABA",
  source: "https://www.magnetaba.com",
  readOn: "Dec 12 2026",

  // Black lettering with the red and blue magnet, transparent: light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 500, height: 182, alt: "Magnet ABA Therapy" },
  motif: "plain",
  font: "lexend",
  theme: {
    brand: "#073666",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe0f5",
    brandDeep: "#0050bd",
    soft: "#eef4fc",
    accent: "#4cbbe0",
    accentHover: "#72cbe8",
    onAccent: "#073666",
    accentSoft: "#e3f4fb",
    ink: "#0f1d33",
    ink2: "#45536a",
    line: "#d9e3f0",
    deep: "#052a50",
    onDeepMuted: "#bcd0ea",
  },

  contact: {
    phone: "(833) 624-6385",
    phoneHref: "tel:+18336246385",
    email: "info@magnetaba.com",
    address: ["921 Broadus St, Suite B", "Sturgis, MI 49091"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#where", label: "Locations" },
    { href: "#services", label: "ABA services" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "stage",
    lead: "The",
    highlight: "magnetic care",
    tail: "kids deserve",
    sub: "One-on-one ABA therapy at home, at school and in the community for children ages 2 to 18 with autism, in 12 states. No waitlist, and sessions from 8 AM to 8 PM, seven days a week.",
    background: {
      src: t("hero-piggyback.jpg"),
      alt: "A smiling father giving his little daughter a piggyback ride at a playground",
      position: "50% 38%",
    },
    photos: [
      {
        src: t("inset-boys.jpg"),
        alt: "Two boys laughing together beside a playground slide",
        position: "45% center",
      },
    ],
    finderTitle: "Choose your state",
  },

  areas: [
    { name: "Colorado" },
    { name: "Kansas" },
    { name: "Kentucky" },
    { name: "Massachusetts" },
    { name: "Michigan" },
    { name: "Missouri" },
    { name: "Nevada" },
    { name: "New Jersey" },
    { name: "North Carolina" },
    { name: "Ohio" },
    { name: "Tennessee" },
    { name: "Vermont" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "calendar", label: "No waitlist" },
    { icon: "clock", label: "Sessions 8 AM to 8 PM, seven days a week" },
    { icon: "shield", label: "Medicaid and all private insurance accepted" },
    { icon: "users", label: "Children ages 2 to 18" },
  ],

  where: {
    title: "In-home ABA in 12 states",
    body: "Our therapists come to you, wherever you are in the states below, from big cities to small towns. We're constantly expanding into new locations to help more children.",
    office: {
      label: "Corporate office",
      lines: ["921 Broadus St, Suite B", "Sturgis, MI 49091"],
    },
    extra: "Most of our therapy happens at home, where children learn skills they use every day. We also provide support at school and in the community.",
  },

  approach: {
    title: "Helping children feel more connected",
    body: "At Magnet ABA, we're striving to make life more meaningful for children, no matter their age, race or background. We believe children can lead happy and productive lives with unlimited potential, and we're committed to making a difference in the everyday lives of the families we work with.",
    photo: {
      src: t("approach-blocks.jpg"),
      alt: "A therapist and a young girl building with colorful blocks at a table",
    },
    points: [
      ["Natural environment training", "Children learn at home and in the community, practicing skills in the places they use them every day."],
      ["Positive ABA techniques", "We use positive reinforcement so your child feels comfortable in a positive, growth-focused environment."],
      ["One-on-one, BCBA supervised", "Registered Behavior Technicians work one-on-one with your child, with regular supervision from a Board Certified Behavior Analyst and parent training."],
      ["Clinical leadership", "Alexandra Beck, BCBA, our Chief Clinical Officer, oversees the quality of the therapy our BCBAs and behavior technicians provide in every state we serve."],
    ],
  },

  services: {
    title: "ABA therapy that comes to you",
    intro: "Our work is guided by our passion for seeing children reach new milestones. Together we build communication, daily living and social skills, and reduce challenging behaviors.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "in-home",
        short: "In-home ABA therapy",
        title: "In-home ABA therapy",
        body: "One-on-one sessions in your home, at times that fit your schedule, where your child learns the skills they use every day.",
        photo: t("svc-home.jpg"),
        alt: "A young boy fitting colorful building pieces together with his father at an outdoor table",
      },
      {
        id: "school",
        short: "In-school support",
        title: "In-school support",
        body: "Personalized support at school, where your child is comfortable, so progress at home carries into the classroom.",
        photo: t("svc-school.jpg"),
        alt: "Four girls kneeling around a tall tower of building blocks",
      },
      {
        id: "community",
        short: "Community-based ABA",
        title: "Therapy in the community",
        body: "Whether you're at home or out in the community, our therapists come to you and practice skills where your family spends its days.",
        photo: t("svc-community.jpg"),
        alt: "A father helping his toddler walk across a grassy field while the boy's mother cheers him on",
      },
      {
        id: "assessments",
        short: "Initial assessments",
        title: "Initial assessments",
        body: "A Board Certified Behavior Analyst meets your child, learns their strengths and challenges, and writes a personal treatment plan.",
        photo: t("svc-assessment.jpg"),
        alt: "A clinician in a white coat smiling with a toddler beside a block tower",
      },
      {
        id: "individualized",
        short: "Individualized therapy",
        title: "Individualized therapy",
        body: "Our clinical team has the tools and resources to build therapy tailored to your child, with early intervention for children as young as 2.",
        photo: t("svc-plan.jpg"),
        alt: "A therapist guiding a toddler in pigtails through a hands-on activity",
      },
      {
        id: "insurance",
        short: "Insurance help",
        title: "Insurance ease, start to finish",
        body: "Our team is trained to handle the insurance process from beginning to end. We check your benefits and handle the approval, so you know what is covered before therapy starts.",
        photo: t("svc-insurance.jpg"),
        alt: "A parent with a toddler talking with a smiling clinician across a counter",
      },
    ],
  },

  steps: {
    title: "Getting started is easy",
    intro: "Navigating ABA therapy for your child is tough. We make it easy, every step of the way. Prefer to talk? Call (833) 624-6385.",
    items: [
      { title: "Tell us about your child", body: "Call us or fill out our form with a little about your child and your insurance. An intake consultation follows with our administrative team." },
      { title: "We get insurance approval", body: "Share your child's autism diagnosis, and our team handles the paperwork with Medicaid or your private insurance." },
      { title: "Assessment at home", body: "A BCBA meets your child, learns their strengths and needs, and writes a personal treatment plan." },
      { title: "Therapy begins", body: "A trained behavior technician works one-on-one with your child, with regular BCBA supervision and parent training." },
    ],
  },

  values: {
    title: "What draws families to Magnet",
    items: ["Every child, every background", "Feeling more connected", "Natural environment training", "Positive reinforcement", "Unlimited potential"],
  },

  order: ["proofs", "where", "approach", "services", "how", "values", "faq", "start"],

  faqs: [
    {
      q: "Is there a waitlist?",
      a: "No. Once your insurance approves services, we schedule your child's assessment.",
    },
    {
      q: "What insurance do you accept?",
      a: "We accept Medicaid and all private insurance. Plans families choose on our forms include Aetna, Cigna, Anthem, Humana, CareSource, Buckeye, Medical Mutual, Molina, AmeriHealth Caritas, UMR and UnitedHealthcare. Contact us with any questions about your coverage.",
    },
    {
      q: "How much does ABA therapy cost?",
      a: "With Medicaid, there is usually no cost to your family. With private insurance, your cost depends on your plan's deductible and copay. We check your benefits and explain them before therapy starts.",
    },
    {
      q: "Does my child need an autism diagnosis?",
      a: "Yes. Insurance requires an autism diagnosis from a qualified provider, such as a psychologist, pediatrician or neurologist, before ABA therapy can start.",
    },
    {
      q: "What ages do you serve?",
      a: "We work with children ages 2 to 18.",
    },
    {
      q: "When are sessions available?",
      a: "From 8 AM to 8 PM, seven days a week, so therapy can fit around school and family schedules.",
    },
    {
      q: "Who provides the therapy?",
      a: "Registered Behavior Technicians deliver one-on-one sessions, supervised by a Board Certified Behavior Analyst.",
    },
    {
      q: "Which states do you serve?",
      a: "Colorado, Kansas, Kentucky, Massachusetts, Michigan, Missouri, Nevada, New Jersey, North Carolina, Ohio, Tennessee and Vermont.",
    },
  ],

  start: {
    title: "Let's travel the journey to success together",
    body: "Tell us a little about your child and your insurance, and our team will check your coverage and answer your questions.",
    formTitle: "Get started",
    formIntro: "Leave your details and our team will contact you about coverage and next steps.",
  },

  footer: [
    ["Services", ["In-home ABA therapy", "In-school support", "Initial assessments", "Insurances"]],
    ["Families", ["Locations", "Refer a patient", "Blog", "Contact us"]],
    ["About", ["About Magnet", "Careers", "RBT study hub"]],
  ],
  copyrightName: "Magnet ABA Therapy",
  previewNote: "All photos and the logo are from your own website.",
};

import type { Tenant } from "./types";

// Facts read from nextlevelaba.com (home, /services, /about-us, /aba-therapy, /message-from-ceo,
// /contact and the blog index) on Dec 12 2026. The site lists no phone number or email address,
// only a contact form, so this preview leads with "Schedule a consultation".
// Photos are the ones on their current homepage.

const t = (p: string) => `/t/next-level-aba/${p}`;

export const nextLevelAba: Tenant = {
  slug: "next-level-aba",
  name: "Next Level ABA",
  source: "https://www.nextlevelaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo-stacked.png"), width: 681, height: 394, alt: "Next Level ABA" },
  motif: "steps",
  font: "lexend",
  theme: {
    brand: "#0b306b",
    onBrand: "#ffffff",
    onBrandMuted: "#c9d7f0",
    brandDeep: "#0b306b",
    soft: "#eef3fb",
    accent: "#f7931e",
    accentHover: "#ffa53d",
    onAccent: "#0a1f44",
    accentSoft: "#fff1df",
    ink: "#0a1f44",
    ink2: "#46566f",
    line: "#d8e1ef",
    deep: "#081f47",
    onDeepMuted: "#c3d0ea",
  },

  contact: {},
  primaryAction: "Schedule a consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "How ABA works" },
    { href: "#where", label: "Where we work" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "Helping every child reach their",
    highlight: "next level",
    sub: "Personalized, evidence-based ABA therapy at home and in the community across the Greater Boston area, scheduled around your family's life.",
    photos: [
      { src: t("learning.webp"), alt: "A teacher and three young children doing a hands-on activity at a blue table" },
      { src: t("family.webp"), alt: "A laughing father carrying his daughter on his shoulders while her mother plays along" },
      { src: t("tablet.webp"), alt: "Three children leaning in together to look at a tablet" },
    ],
    finderTitle: "Where we provide care",
  },

  areas: [
    { name: "Boston" },
    { name: "Arlington" },
    { name: "Burlington" },
    { name: "Billerica" },
    { name: "Chelmsford" },
    { name: "Dracut" },
    { name: "Lowell" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "calendar", label: "Same-day appointment booking" },
    { icon: "clock", label: "Care hours scheduled around your family" },
    { icon: "heart", label: "Celebrates neurodiversity, never coercive" },
    { icon: "pin", label: "Serving Greater Boston" },
  ],

  approach: {
    title: "Care that adapts to your child, not the other way around",
    body: "Every individual is unique, so every treatment plan is too. Our team builds a plan around your child's needs and your family's goals, tracks progress closely, and adjusts the program as your child grows. We promote and celebrate neurodiversity, and our treatment never uses coercive punishment techniques, under any circumstances.",
    photo: { src: t("running.webp"), alt: "A group of children running toward the camera across a sunny lawn" },
    points: [
      ["Flexible schedule", "Rather than rigid, predetermined schedules, care hours are planned around your child's needs and your family's preferences."],
      ["A clinical team that cares", "Highly skilled professionals with the expertise for effective treatment and a genuine passion for making a difference."],
      ["Family centered", "Families play a crucial role. We empower you to carry new skills beyond therapy sessions and into everyday life."],
      ["Nothing about you without you", "We work alongside each client and their caregivers, and help clients become self-advocates."],
    ],
  },

  services: {
    title: "Support wherever your child learns best",
    intro: "ABA therapy and occupational therapy, delivered at home and in the places your child already knows.",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "Applied Behavior Analysis",
        body: "Comprehensive ABA services built on evidence-based strategies and interventions. We focus on developing essential skills, improving behavior and fostering meaningful progress, in a supportive environment where your child can thrive and gain greater independence.",
        photo: t("teacher-students.webp"),
        alt: "A smiling teacher helping two children with their writing at a table",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Independence, sensory processing and life skills",
        body: "Our occupational therapy fosters independence, supports sensory processing and builds vital life skills. Engaging activities and therapeutic techniques help your child build confidence and reach meaningful milestones.",
        photo: t("tug.webp"),
        alt: "Laughing children pulling together in a game of tug of war outdoors",
      },
      {
        id: "home",
        short: "In-home therapy",
        title: "Therapy in the comfort of home",
        body: "Environment matters. Working in familiar surroundings creates a comfortable, natural setting that promotes learning, growth and the generalization of skills into everyday routines.",
        photo: t("family.webp"),
        alt: "A father and mother playing with their young daughter at home",
      },
      {
        id: "community",
        short: "School and community",
        title: "Support at school and around town",
        body: "Sessions can also take place in community settings such as schools and recreational centers, so skills are practiced right where your child uses them.",
        photo: t("classroom.webp"),
        alt: "A teacher clapping along with a circle of young children in a bright classroom",
      },
      {
        id: "family",
        short: "Caregiver support",
        title: "Tools for parents and caregivers",
        body: "Your involvement is pivotal. We collaborate with you openly, align on goals and strategies, and show you how to reinforce at home what your child learns in therapy.",
        photo: t("library.webp"),
        alt: "Children working on laptops and tablets together in a library",
      },
    ],
  },

  steps: {
    title: "How ABA therapy works with us",
    intro: "Every step is personal to your child, and you can see the progress as it happens.",
    items: [
      { title: "Schedule a consultation", body: "Book a call at a time that fits your schedule. We talk through your needs and goals and answer every question." },
      { title: "A thorough assessment", body: "We get to know your child's unique needs and strengths, the foundation of effective treatment." },
      { title: "An individualized plan", body: "Goals and strategies are tailored to your child, built around your family's considerations." },
      { title: "Progress you can see", body: "Progress is tracked through data collection, so the plan can be adjusted at the right time." },
    ],
  },

  where: {
    title: "Serving families across Greater Boston",
    body: "We provide therapy in your home and in community settings such as schools and recreational centers, in Boston and surrounding towns.",
    extra: "Not sure if we cover your town? Schedule a consultation and we'll let you know.",
  },

  voice: {
    quote:
      "This work is about giving of yourself for the benefit of others, the true essence of a service profession.",
    name: "Bill Koffler",
    role: "CEO, Next Level ABA",
  },

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "ABA, or Applied Behavior Analysis, is a comprehensive and scientifically validated approach for children with autism spectrum disorder. It focuses on understanding behavior systematically and individually, with positive reinforcement at its core.",
    },
    {
      q: "What are the benefits of ABA therapy?",
      a: "ABA helps children develop language and communication skills, build social interaction and relationships, reduce challenging behaviors, and grow in independence and functional life skills.",
    },
    {
      q: "Where do sessions take place?",
      a: "In your home and in community settings such as schools and recreational centers, across Boston and surrounding towns.",
    },
    {
      q: "What is my role as a parent or caregiver?",
      a: "Consistency, collaboration and support. Using the same strategies at home reinforces what your child learns, and open communication with the team keeps everyone working toward the same goals.",
    },
    {
      q: "Do you offer occupational therapy?",
      a: "Yes. Alongside ABA, our occupational therapy supports independence, sensory processing and life skills.",
    },
    {
      q: "How do we get started?",
      a: "Schedule a consultation. We'll discuss your needs and goals, answer your questions and explain how we can help. Same-day appointment booking is available.",
    },
  ],

  start: {
    title: "Take the first step toward a better tomorrow",
    body: "The best way to know if we are the right fit for your family is a consultation. Tell us a little about your child and when to reach you.",
    formTitle: "Schedule a consultation",
    formIntro: "We'll contact you at the time that suits you best.",
    bestTime: ["8 am to 12 noon", "12 noon to 5 pm", "5 pm to 8 pm"],
  },

  footer: [
    ["About", ["About Next Level", "Meet our team", "Meet our CEO", "About ABA therapy", "Blog"]],
    ["Careers", ["Career center", "Job openings", "BCBA careers", "RBT careers"]],
    ["Families", ["Parent and caregiver support", "Client resources", "Coloring book", "FAQ", "Contact us"]],
  ],
  copyrightName: "Next Level ABA",
  previewNote: "Photos are the ones on your current homepage.",
};

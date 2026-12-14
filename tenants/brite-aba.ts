import type { Tenant } from "./types";

// Facts read on Dec 12 2026 from briteabatherapy.com (WordPress + Elementor), the Lake Charles, Louisiana
// practice's own site: home, /about-us (including the three "view biography" popups), /our-services,
// /get-started, /resources, /events, /contact-us and /join-our-team. Every fact and photo is logged with its
// page URL in aba-previews-src/brite-aba/NOTES.md.
// Every photo and the logo are from their own site: the center photos from /our-services, /get-started and the
// homepage, the headshots from /about-us, and the egg hunt photos from /events. Amberlee Kron's headshot is
// cropped to head and hair. Event photos with drinks in hand, shorts or sponsor logos were skipped.
// The story is paraphrased closely from "Who We Are" on /about-us. No founder story is published, so no signoff.
// The site publishes no reviews, so there is no reviews section.

const t = (p: string) => `/t/brite-aba/${p}`;

export const briteAba: Tenant = {
  slug: "brite-aba",
  name: "Brite ABA Therapy",
  source: "https://www.briteabatherapy.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 1056, height: 729, alt: "Brite ABA Therapy" },
  motif: "plain",
  font: "nunito",
  theme: {
    brand: "#0d5f86",
    onBrand: "#ffffff",
    onBrandMuted: "#d7f1fc",
    brandDeep: "#0b5f87",
    soft: "#eef9fe",
    accent: "#f8de10",
    accentHover: "#efd000",
    onAccent: "#2b2507",
    accentSoft: "#fdf8e1",
    ink: "#16242c",
    ink2: "#4a5a63",
    line: "#dcecf3",
    deep: "#123a50",
    onDeepMuted: "#cfe2ea",
  },

  contact: {
    phone: "(337) 882-2100",
    phoneHref: "tel:+13378822100",
    email: "Bianca@briteabatherapy.com",
    fax: "(337) 882-2111",
    address: ["2356 E. McNeese Street", "Lake Charles, LA 70607"],
  },
  primaryAction: "Schedule a consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Who we are" },
    { href: "#team", label: "Our team" },
    { href: "#how", label: "Get started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their own tagline: "Building Skills for A Brighter Future"
    lead: "Building skills for",
    highlight: "a brighter future",
    sub: "Individualized ABA therapy for children with autism in Lake Charles, at our center on East McNeese Street, at home, and in school and the community.",
    background: {
      src: t("hero-social-skills.jpg"),
      alt: "A boy and a girl playing a pop-up pirate game together on the floor of a therapy room",
      position: "50% center",
    },
    // One inset only: the site has five clinic photos and each appears once on the page
    photos: [
      { src: t("coloring.jpg"), alt: "A child with curly hair coloring a holiday coloring page beside a tray of colored pencils", position: "40% 60%" },
    ],
    finderTitle: "Where therapy happens",
  },

  areas: [{ name: "Lake Charles" }],
  settings: [
    { icon: "pin", label: "At our center" },
    { icon: "home", label: "At home" },
    { icon: "school", label: "School and community" },
  ],

  proofs: [
    { icon: "award", label: "Licensed Behavior Analysts" },
    { icon: "users", label: "Children ages 2 to 13" },
    { icon: "shield", label: "In-network with Medicaid plans and major insurers" },
    { icon: "calendar", label: "Free consultation" },
    { icon: "heart", label: "Parent and caregiver training" },
  ],

  approach: {
    title: "Everyone has something special to offer",
    body: "ABA therapy applies the science of learning and behavior to help children with autism build skills for greater independence and everyday life. At Brite, therapy is individualized, and our clinicians partner with each child and family to set meaningful, measurable goals based on the child's strengths, needs and priorities.",
    photo: {
      src: t("clinic-blocks.jpg"),
      alt: "A boy at the Brite center looking toward a table of colorful building toys",
    },
    points: [
      ["Built around your child", "Goals come from your child's strengths, needs and priorities, and from what matters to your family."],
      ["Evidence-based care", "We use evidence-based practices and the latest research so every child receives the most effective therapy possible."],
      ["Compassionate and dignified", "We treat every child with compassion and dignity, because progress is a journey for the whole family."],
      ["Families in the work", "Our BCBAs train parents and caregivers to use ABA strategies at home, where skills matter most."],
    ],
  },

  services: {
    title: "Services we provide",
    intro: "Exceptional, personable ABA services for children with autism, ADHD and other developmental disorders.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "center",
        short: "Center-based therapy",
        title: "One-on-one therapy at our center",
        body: "Our ABA team works with each child individually in our clinic space, using personalized therapy to build language, communication and social skills.",
        photo: t("craft-table.jpg"),
        alt: "A boy painting a craft project at a table in the Brite center",
      },
      {
        id: "home",
        short: "In-home ABA",
        title: "In-home ABA services",
        body: "Therapy sessions in your child's natural environment, so new skills grow where everyday life happens.",
        photo: t("sticker-activity.jpg"),
        alt: "Two children working on a sticker activity together",
      },
      {
        id: "social",
        short: "Social skill groups",
        title: "Social skill groups",
        body: "Groups led by our ABA therapists that build peer interaction and communication, such as starting interactions, keeping a conversation going and understanding social cues.",
        photo: t("hero-social-skills.jpg"),
        alt: "A boy and a girl playing a pop-up pirate game together on the floor",
      },
      {
        id: "school",
        short: "School and community supports",
        title: "School and community supports",
        body: "We support learners in their schools and community, collaborate with schools on the right accommodations, and help families advocate for their child's education.",
        photo: t("coloring.jpg"),
        alt: "A child coloring a holiday coloring page beside a tray of colored pencils",
      },
      {
        id: "parent",
        short: "Parent training",
        title: "Parent and caregiver training",
        body: "Our BCBAs give caregivers the tools and support to understand ABA and use its strategies at home to encourage positive behavior change.",
        photo: t("clinic-blocks.jpg"),
        alt: "A boy at the Brite center looking toward a table of building toys",
      },
      {
        id: "assessment",
        short: "Initial assessments",
        title: "Initial assessments",
        body: "A thorough evaluation of your child's current skills, behavior and environment, used to build an individualized treatment plan.",
        photo: t("craft-table.jpg"),
        alt: "A boy painting a craft project at a table",
      },
    ],
  },

  steps: {
    title: "Get started in 5 steps",
    intro: "We are honored to be part of your journey. Most families finish intake in two to three weeks.",
    items: [
      { title: "Contact us", body: "Reach out and we will help you explore your care options and share how we support families." },
      { title: "Intake", body: "Meet with our team to talk through your child's needs and goals, and we help you complete the intake packet." },
      { title: "Assessment", body: "We observe and work directly with your child to understand where they are developmentally, and their strengths and needs." },
      { title: "Collaborate", body: "We talk with you and any other professionals who work with your child to build a personalized plan." },
      { title: "Begin services", body: "With a behavior plan and goals tailored to your child, we schedule therapy and start working toward them." },
    ],
  },

  story: {
    eyebrow: "Who we are",
    title: "Different days, same purpose",
    paragraphs: [
      "At Brite, our clients are not simply part of the work. They are at the center of it. We are united by the quality of the services we provide and by the meaningful progress we work toward alongside each child.",
      "Being centered shapes how we care, collaborate, make decisions and hold ourselves to a standard worthy of the families who trust us. Every role matters, every interaction has an impact, and every day is a chance to make a meaningful difference.",
      "Our vision is an environment where every individual, whatever their unique challenges, can thrive.",
    ],
    photo: {
      src: t("sticker-activity.jpg"),
      alt: "Two children working side by side on a sticker activity at the Brite center",
      caption: "Always centered",
      position: "center 40%",
    },
  },

  voice: {
    quote: "We dedicate ourselves to guiding every individual towards personal growth and independence, within a community that values respect, inclusion, and the potential for excellence.",
    name: "Brite ABA Therapy",
    role: "Our mission",
  },

  values: {
    title: "What guides our work",
    // Value name, then the first line of its description on /about-us
    items: [
      "Shared stewardship. Every member of our team shares responsibility for the quality of each client's care.",
      "Meaningful impact. We focus our time, skills and decisions on progress that is meaningful to each client.",
      "Cultivating joy. We create opportunities for play, connection, encouragement and celebration, so clients can enjoy being children.",
    ],
  },

  gallery: {
    eyebrow: "Events",
    title: "Brite Up for Autism",
    intro: "Our 2nd Annual Adult Easter Egg Hunt raised scholarship funds to help children on the autism spectrum access specialized education.",
    items: [
      { src: t("event-save-the-date.jpg"), alt: "Pastel eggs on the lawn beside a Brite ABA Therapy save the date sign", caption: "Save the date" },
      { src: t("event-painted-eggs.jpg"), alt: "Hand-painted eggs hidden in the grass", caption: "Hidden in the grass" },
      { src: t("event-blue-eggs.jpg"), alt: "A bin full of blue and gold plastic eggs", caption: "Eggs ready for the hunt" },
      { src: t("event-egg-hunt.jpg"), alt: "A smiling man holding a handful of painted eggs on the lawn", caption: "A full hand of eggs", position: "center 30%" },
    ],
  },

  team: {
    title: "Meet our team",
    intro: "Licensed Behavior Analysts who build trust and rapport with every learner and family.",
    style: "portrait",
    people: [
      {
        name: "Bianca Lilly, M.A., BCBA, LBA",
        role: "Owner & Clinical Director",
        photo: t("team-bianca.jpg"),
        alt: "Bianca Lilly",
        bio: "Holds a master's degree in psychology and has more than 9 years in ABA, with learners of many ages and needs.",
      },
      {
        name: "Amberlee Kron, M.A., BCBA, LBA",
        role: "Staff Behavior Analyst",
        photo: t("team-amberlee.jpg"),
        alt: "Amberlee Kron",
      },
      {
        name: "Tiffany Owen-McAnulty, M.A., BCBA, LBA",
        role: "Staff Behavior Analyst",
        photo: t("team-tiffany.jpg"),
        alt: "Tiffany Owen-McAnulty",
        bio: "A Lake Charles native and McNeese State graduate, practicing ABA since 2014 in clinics, schools, homes and the community.",
      },
    ],
  },

  where: {
    title: "Our Lake Charles center",
    body: "Therapy happens at our center on East McNeese Street, in your home, and in your child's school and community.",
    office: {
      label: "Brite ABA Therapy",
      lines: ["2356 E. McNeese Street", "Lake Charles, LA 70607"],
    },
    extra: "Open Monday to Thursday, 8:30am to 5:30pm, and Friday, 8:30am to 2:30pm. Please contact our office for availability.",
  },

  order: ["proofs", "approach", "services", "gallery", "how", "story", "voice", "team", "values", "where", "faq", "start"],

  faqs: [
    {
      q: "What ages do you serve?",
      a: "We currently work with children between 2 and 13 years old. Ages outside this range are assessed case by case.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We are in-network with Louisiana Healthcare Connections, UnitedHealthcare and UnitedHealthcare Community Plan, Aetna and Aetna Better Health of Louisiana, Healthy Blue, AmeriHealth Caritas Louisiana, Blue Cross Blue Shield of Louisiana, Beacon Health Options and Anthem. We also have out-of-network and private pay options.",
    },
    {
      q: "What do I need to enroll?",
      a: "Most insurers require a medical diagnosis of autism spectrum disorder before they authorize coverage. We ask for a copy of your child's diagnostic report, a referral letter for ABA, and front and back copies of all active insurance cards.",
    },
    {
      q: "What happens during intake?",
      a: "Our Intake Specialist contacts your insurance to confirm eligibility and benefits. Once insurance gives the green light and all documents are in, we schedule the initial assessment, and a BCBA then recommends treatment hours and builds a plan around your child's needs.",
    },
    {
      q: "How long does intake take?",
      a: "It varies, but on average two to three weeks. Our behavior analyst works with you to keep it as quick and seamless as possible.",
    },
    {
      q: "When is the best time to start ABA?",
      a: "The earlier, the better. Research shows children who start early intervention around age two make the most significant gains, but it is never too late to begin.",
    },
    {
      q: "What can my child learn in ABA?",
      a: "Language and communication, social skills, adaptive and self-help skills, functional play, safety skills, pre-academic skills, executive functioning, and coping and tolerance skills.",
    },
  ],

  start: {
    title: "Schedule your consultation",
    body: "We look forward to connecting with you, learning more about your child, and sharing how we can help.",
    formTitle: "Schedule a consultation",
    formIntro: "Leave your details and our intake team will reach out.",
  },

  footer: [
    ["Services", ["Center-based therapy", "In-home ABA", "Social skill groups", "School and community supports", "Parent training"]],
    ["Families", ["Get started", "FAQ", "Resources", "Events"]],
    ["About", ["Who we are", "Our team", "Join our team", "Contact us"]],
  ],
  copyrightName: "Brite ABA Therapy",

  // Homepage "We Are In-Network With These Insurance Carriers" logo row (page-1..10.png), trimmed
  insurance: {
    title: "We are in-network with these insurance carriers",
    intro: "We also have out-of-network and private pay options. Contact us to verify your insurance benefits.",
    items: [
      { name: "Louisiana Healthcare Connections", logo: t("ins-louisiana-healthcare-connections.png") },
      { name: "UnitedHealthcare Community Plan", logo: t("ins-uhc-community-plan.png") },
      { name: "Aetna Better Health of Louisiana", logo: t("ins-aetna-better-health-louisiana.png") },
      { name: "Healthy Blue", logo: t("ins-healthy-blue.png") },
      { name: "UnitedHealthcare", logo: t("ins-unitedhealthcare.png") },
      { name: "AmeriHealth Caritas Louisiana", logo: t("ins-amerihealth-caritas-louisiana.png") },
      { name: "Blue Cross Blue Shield of Louisiana", logo: t("ins-bcbs-louisiana.png") },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Beacon Health Options", logo: t("ins-beacon-health-options.png") },
      { name: "Anthem", logo: t("ins-anthem.png") },
    ],
  },
  // Footer icons: only Facebook has a link. The Twitter, Instagram and YouTube icons have no href on their site.
  socials: [{ network: "facebook", href: "https://www.facebook.com/BriteABATherapy/" }],
  previewNote: "Every photo and the logo are from your own website, including your team headshots, your egg hunt and your insurance carrier logos.",
};

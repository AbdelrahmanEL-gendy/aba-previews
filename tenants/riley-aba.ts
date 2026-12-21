import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from rileyaba.com (WordPress + Breakdance), the Kansas City, Missouri practice's own
// pages: home, /about/, /admission-process/, /insurance/, /aba-assessments-in-kansas-city/,
// /evaluation-diagnosis/, /online-application/ and /contact/. Every fact and photo is logged with its URL in
// aba-previews-src/riley-aba/NOTES.md.
// Photos: the team headshots are their own (About, 2025 and 2026 uploads), Sara Riley's included. The child
// photos are the superhero stock images already on their site (home, about, admissions, application, careers
// and assessments banners); the site has no photos of the center itself. Their Facebook page is linked from the
// site but could not be read here, so no Facebook photos are used.
// The six "C" pillars on their homepage (Captivating, Center-based, Community, Compassion, Creative,
// Credentials) carry the values cards; the mission from About is the opening statement and voice.
// Insurers: the six in-network logos on /insurance/, harvested from their uploads. The site publishes no reviews,
// so there is no reviews section, and no gallery because there are no photos of the center.
// Logo: their own RileyLogo_Final1.png (transparent), trimmed. Colours: the teal and sunflower yellow of their
// site, the teal deepened so white text reads on it.

const t = (p: string) => `/t/riley-aba/${p}`;
const m = (p: string) => `/t/riley-aba/team/${p}`;

export const rileyAba: Tenant = {
  slug: "riley-aba",
  name: "Riley ABA & Autism Center",
  source: "https://rileyaba.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 900, height: 553, alt: "Riley ABA & Autism Center" },
  motif: "plain",
  font: "fredoka",
  theme: {
    brand: "#2f7a68",
    onBrand: "#ffffff",
    onBrandMuted: "#eaf6f2",
    brandDeep: "#2a6f5f",
    soft: "#e7f4f0",
    accent: "#fdcc4e",
    accentHover: "#f6bd2c",
    onAccent: "#2b2108",
    accentSoft: "#fff4d6",
    ink: "#1d2a27",
    ink2: "#4d5a57",
    line: "#d8e8e3",
    deep: "#173d35",
    onDeepMuted: "#b8d8cf",
  },

  contact: {
    phone: "(816) 866-5662",
    phoneHref: "tel:+18168665662",
    address: ["2 E 59th St", "Kansas City, MO 64113"],
  },
  primaryAction: "Start the application",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "About" },
    { href: "#how", label: "Admissions" },
    { href: "#team", label: "Team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // About, "Our Mission": "personalized pathways to dynamic change"
    lead: "Personalized pathways to",
    highlight: "dynamic change",
    sub: "Center-based early intervention ABA for children with autism, ages 18 months to five years, in Kansas City. From dancing to finger painting and bubble parties, we make therapy enriching and fun.",
    background: {
      src: t("hero-capes.jpg"),
      alt: "Two children in superhero capes and masks striking poses on a bed",
      position: "55% 50%",
    },
    photos: [
      { src: t("hero-flying.jpg"), alt: "A child in a red cape and blue mask reaching for the sky", position: "70% 40%" },
      { src: t("hero-group.jpg"), alt: "Five children in colorful superhero costumes jumping together", position: "50% 40%" },
    ],
    finderTitle: "Families we serve across Kansas City",
  },

  // Home, "COMMUNITY"
  areas: [
    { name: "Brookside" },
    { name: "Crossroads" },
    { name: "Downtown Kansas City" },
    { name: "Fairway" },
    { name: "Plaza" },
    { name: "Prairie Village" },
    { name: "River Market" },
    { name: "Westwood" },
    { name: "Westport" },
    { name: "Westside" },
  ],
  settings: [
    { icon: "pin", label: "At our center on E 59th St" },
    { icon: "users", label: "One-on-one and in groups" },
  ],

  proofs: [
    { icon: "heart", label: "Ages 18 months to five years" },
    { icon: "award", label: "Plans written and overseen by BCBAs" },
    { icon: "shield", label: "Every therapist an RBT, CPR and First Aid certified" },
    { icon: "users", label: "Bilingual intake support in Spanish" },
  ],

  // Home "WHO WE SERVE...", About "WHO WE SERVE"
  approach: {
    title: "A nurturing place to grow",
    body: "We foster a nurturing environment where children thrive and grow their skills in communication, social interaction and self-help. Individualized and group learning let us shape each program to your child, with the frequency, oversight and quality of care that therapy calls for.",
    photo: { src: t("approach-drawing.jpg"), alt: "A smiling young boy drawing with a crayon at a table" },
    points: [
      ["Tailored to each child", "Every treatment plan is built from comprehensive assessments to meet your child's individual needs."],
      ["Closing the gap", "Our primary aim is to bridge the gap between each child's skills and those of their typically developing peers."],
      ["Across every domain", "Communication, social interaction and self-help, alongside social and emotional regulation."],
      ["Closer supervision", "Center-based therapy lets your child's BCBA supervise and monitor progress during sessions."],
    ],
  },

  // Home, the six C's
  values: {
    title: "What makes Riley, Riley",
    items: [
      "Captivating: From dancing to finger painting and bubble parties, therapy should be enriching and fun.",
      "Center-based: More supervision and monitoring of your child's progress from their BCBA during sessions.",
      "Community: Serving families from Brookside and the Plaza to Prairie Village, Westport and Westwood.",
      "Compassion: Treatment that targets social and emotional regulation, not only cognitive skills.",
      "Creative: Programs tailored to your child's unique skill set, so they progress in their own way.",
      "Credentials: Every therapist is a BACB Registered Behavior Technician, CPR and First Aid certified.",
    ],
  },

  services: {
    // Home, "ABA SERVICES"
    title: "ABA services that fit your family",
    intro: "A wide variety of ABA services, from one-on-one programs to group learning and hands-on support for parents.",
    items: [
      {
        id: "individual",
        short: "Individual therapy",
        title: "Individual ABA programs",
        body: "Function-based treatment plans that build new skills, grow social skills and reduce challenging behaviors.",
        photo: t("svc-individual.jpg"),
        alt: "A smiling girl in a pink outfit and yellow cape flexing her arms",
      },
      {
        id: "parents",
        short: "Parent support",
        title: "Parent support",
        body: "Our BCBAs work with you directly, modeling and teaching behavior analytic strategies that help your child progress.",
        photo: t("svc-parent.jpg"),
        alt: "A laughing mother giving her son in a superhero mask and cape a piggyback ride",
      },
      {
        id: "social",
        short: "Social skills",
        title: "Social skills training",
        body: "Structured play, group games and individualized instruction, guided by our experienced team.",
        photo: t("svc-social.jpg"),
        alt: "Four children in superhero costumes raising their arms together",
      },
    ],
  },

  // /admission-process/, "6 Easy Steps to Enroll"
  steps: {
    title: "Six easy steps to enroll",
    intro: "Our administrative team guides you through each step and answers your questions about insurance and ABA benefits.",
    items: [
      { title: "Complete the application", body: "Our secure online application is the quickest way to learn about services and benefits and begin therapy." },
      { title: "Provide documents", body: "Send your child's insurance card, diagnostic report and prescription so we can start checking coverage." },
      { title: "Intake", body: "We verify your ABA coverage, explain treatment options and your anticipated wait, and answer your questions." },
      { title: "Assessment", body: "We schedule your child's initial evaluation; an intake packet is completed before the assessment." },
      { title: "Discuss a plan", body: "You and your child meet a BCBA to complete the evaluation and agree a treatment plan and schedule together." },
      { title: "Start services", body: "Once your insurer authorizes services, our office manager calls to set your child's start date." },
    ],
  },

  where: {
    title: "One center in the heart of Kansas City",
    body: "Children come to our center at 59th Street for therapy, with more supervision from their BCBA during every session. Families come to us from neighborhoods across the Kansas City area.",
    office: { label: "Riley ABA & Autism Center", lines: ["2 E 59th St: Kansas City, MO 64113", "Center-based therapy: Individual and group learning"] },
    extra: "Questions about coverage or getting started? Call us at (816) 866-5662.",
  },

  // About, Sara Riley's bio
  story: {
    eyebrow: "Our founder",
    title: "Kansas City roots, run deep",
    paragraphs: [
      "A lifelong Kansas Citian raised in the Northland, Sara Riley earned her bachelor's in Psychology at the University of Missouri-Kansas City and her master's in Mental Health Counseling at MidAmerica Nazarene University.",
      "Her career has been shaped by a passion for supporting children and families, and a belief that exceptional care starts with an environment where people feel valued, supported and inspired to grow.",
      "That philosophy led her to found Riley ABA & Autism Center, and it still guides the culture, programs and experiences Riley provides today.",
    ],
    photo: { src: t("story-sara.jpg"), alt: "Sara Riley, founder of Riley ABA & Autism Center", caption: "Sara Riley, founder", position: "50% 25%" },
    signoff: { name: "Sara Riley, LPC, BCBA", role: "Chief Executive Officer & Founder" },
  },

  voice: {
    quote: "We provide personalized pathways to dynamic change, fostering meaningful growth and lasting outcomes for individuals and their families.",
    name: "Riley ABA & Autism Center",
    role: "our mission",
  },

  // /about/: clinical team, then operations team (Sara leads the story above)
  team: {
    title: "Meet the Riley team",
    intro: "Board Certified Behavior Analysts who write and oversee every plan, and the operations team who guide families from the first call.",
    style: "portrait",
    people: [
      { name: "Molly Pomeroy", role: "Chief Clinical & Operations Officer, BCBA", photo: m("molly.jpg"), alt: "Molly Pomeroy" },
      { name: "Alexandria Anderson", role: "Clinical Supervisor, BCBA", photo: m("alexandria.jpg"), alt: "Alexandria Anderson" },
      { name: "Clara Foster", role: "Clinical Supervisor, BCBA", photo: m("clara.jpg"), alt: "Clara Foster" },
      { name: "Kelsey Lindberg", role: "Clinical Supervisor, BCBA", photo: m("kelsey.jpg"), alt: "Kelsey Lindberg" },
      { name: "Emma MacCuish", role: "Associate Clinical Supervisor, BCBA", photo: m("emma.jpg"), alt: "Emma MacCuish" },
      { name: "Janet Damian", role: "Intake Manager & Enrollment Specialist", photo: m("janet.jpg"), alt: "Janet Damian" },
      { name: "Sheridan Hayes", role: "Clinical & Operations Coordinator", photo: m("sheridan.jpg"), alt: "Sheridan Hayes" },
      { name: "Danyelle Pouppirt", role: "Human Resources Director, MBA, SHRM-CP", photo: m("danyelle.jpg"), alt: "Danyelle Pouppirt" },
      { name: "Patsy Sylvester", role: "Revenue Cycle Manager", photo: m("patsy.jpg"), alt: "Patsy Sylvester" },
      { name: "Jai Washington", role: "Office Manager", photo: m("jai.jpg"), alt: "Jai Washington" },
      { name: "Allie LaRocca", role: "Clinical Supervisor, BCBA" },
      { name: "Jaydn Jeffries", role: "Associate Clinical Supervisor, BCBA" },
    ],
  },

  // /insurance/, "currently In-Network with the following companies" (their logos)
  insurance: {
    title: "In-network with your plan",
    intro: "We help you navigate your insurance benefits and coverage with ease.",
    items: [
      { name: "Blue Cross Blue Shield", logo: t("ins-bcbs.png") },
      { name: "UnitedHealthcare", logo: t("ins-uhc.png") },
      { name: "Lucet", logo: t("ins-lucet.png") },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Ambetter", logo: t("ins-ambetter.png") },
      { name: "Cigna", logo: t("ins-cigna.png") },
    ],
    note: "Before you start, ask your carrier whether your policy covers ABA, what your deductible and co-pay are, whether there is a cap on hours, and whether you need a referral or pre-authorization.",
  },

  socials: [
    { network: "facebook", href: "https://www.facebook.com/RileyABA/" },
    { network: "instagram", href: "https://www.instagram.com/rileyaba_/" },
  ],

  faqs: [
    {
      q: "What ages do you serve?",
      a: "We serve children diagnosed with autism spectrum disorder from eighteen months to five years old, with a meticulously tailored, individualized treatment plan for every child.",
    },
    {
      q: "Does my child need a diagnosis?",
      a: "Yes. A diagnostic report is required for enrollment, along with your insurance card and a prescription. We do not provide evaluations ourselves, but we can point you to trusted Kansas City providers, including Children's Mercy and the KU Medical Center.",
    },
    {
      q: "Is there a waiting list?",
      a: "After you apply, our administrative team verifies your ABA coverage and contacts you with your treatment options and your anticipated waiting list period.",
    },
    {
      q: "Which assessments do you use?",
      a: "Our trained staff use standardized assessments and clinical observation, including the Vineland Adaptive Behavior Scales, ABLLS-R, VB-MAPP, a Social Skills Checklist and the PDD Behavior Inventory. Assessment continues as a quality measure throughout treatment.",
    },
    {
      q: "Who will work with my child?",
      a: "Registered Behavior Technicians certified by the BACB and trained in ABA, all CPR and First Aid certified, with every plan created, implemented and monitored by a Board Certified Behavior Analyst.",
    },
    {
      q: "Can you help Spanish-speaking families?",
      a: "Yes. Janet Damian, our Intake Manager, is bilingual and takes special pride in helping Spanish-speaking families through enrollment.",
    },
    {
      q: "How are parents involved?",
      a: "Our BCBAs work with you directly, modeling and teaching behavior analytic strategies that support your child's progress, and you plan your child's treatment and schedule together with them.",
    },
  ],

  start: {
    title: "Interested in starting services?",
    body: "The online application is the quickest way to learn about services and benefits and begin therapy. Our team will guide you through each step from there.",
    formTitle: "Ask about starting services",
    formIntro: "Leave your details and our intake team will contact you.",
  },

  footer: [
    ["Services", ["Individual therapy", "Parent support", "Social skills"]],
    ["Families", ["Admissions", "Insurance", "Our team", "FAQ", "Contact us"]],
  ],
  copyrightName: "Riley ABA & Autism Center",
  previewNote: "The logo, team headshots, insurer logos and words are your own. The children's photos are the stock images already on your current site, until we use photos of your own center.",
};

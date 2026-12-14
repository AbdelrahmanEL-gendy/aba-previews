import type { Tenant } from "./types";

// Facts read from princeaba.com on Dec 12 2026: home (/ and /work), /our-founders-story, /aba-services,
// /meet-the-team, /resources and /contact, plus the site-wide footer (intake email, the four clinic phones,
// fax, the insurers list).
// No reviews or testimonials appear anywhere on the site, so there is no reviews section.
// Every photo is their own, from the site (the "garrett-" files are their professional shoot of the clinic and staff).
// Skipped: Girl-Fingerpainting.png (homepage hero; white-background studio image, could not confirm it is theirs),
// the three "Website Team Filler.jpg" placeholders (Joy Webb, Briana Noel, Catherine Moore are shown with initials),
// IMG_7367 and the bubbles portrait (ripped jeans at the knee), the easel photo and Screenshot (1) (tight leggings).
// Headshots are matched by grid position on /meet-the-team: each photo sits directly above its name.
// Brand colours sampled from the logo: crown blue #1A68A8, script red #F30615, puzzle-piece yellow #F9C036.

const t = (p: string) => `/t/prince-aba/${p}`;

export const princeAba: Tenant = {
  slug: "prince-aba",
  name: "Prince ABA",
  source: "https://www.princeaba.com",
  readOn: "Dec 12 2026",

  // Their crown-and-script logo, trimmed, white made transparent
  logo: { src: t("logo.png"), width: 600, height: 550, alt: "Prince ABA Consulting" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#1a68a8",
    onBrand: "#ffffff",
    onBrandMuted: "#e1edf8",
    brandDeep: "#165a92",
    soft: "#eaf3fb",
    accent: "#f9c036",
    accentHover: "#fbcd5c",
    onAccent: "#13263a",
    accentSoft: "#fdf3d8",
    ink: "#13263a",
    ink2: "#475569",
    line: "#dbe4ee",
    deep: "#112b47",
    onDeepMuted: "#b9cbe0",
  },

  contact: {
    phone: "903-328-2025",
    phoneHref: "tel:+19033282025",
    email: "K.Ashlock@PrinceABA.com",
    fax: "903-856-9069",
  },
  primaryAction: "Reach out",

  nav: [
    { href: "#services", label: "ABA services" },
    { href: "#story", label: "Our founder's story" },
    { href: "#team", label: "Meet the team" },
    { href: "#where", label: "Clinics" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their own line, repeated across the homepage and in Kara's sign-off: "With us, you'll never walk alone."
    lead: "You'll never",
    highlight: "walk alone",
    sub: "BCBA-owned ABA therapy for children with autism, ages 18 months to 18 years, with clinics in Sherman, Texas and Durant, Purcell and Ardmore, Oklahoma.",
    background: {
      src: t("hero-everlee.jpg"),
      alt: "A young girl in a white lab coat and toy glasses, playing doctor on the clinic floor",
      position: "36% 50%",
      mobilePosition: "36% 50%",
    },
    photos: [
      { src: t("hero-team-boy.jpg"), alt: "Two Prince ABA team members in red Prince shirts smiling with a young boy", position: "50% 40%" },
      { src: t("city-wall.jpg"), alt: "A clinic room with a painted city skyline, bunting and a crawl tunnel", position: "50% 60%" },
    ],
    finderTitle: "Find your nearest clinic",
  },

  areas: [{ name: "Sherman, TX" }, { name: "Durant, OK" }, { name: "Purcell, OK" }, { name: "Ardmore, OK" }],
  settings: [{ icon: "pin", label: "In clinic" }],

  proofs: [
    { icon: "award", label: "BCBA owned, operated and on-site" },
    { icon: "heart", label: "BCBA- and autism mom-owned" },
    { icon: "pin", label: "Clinics in Sherman, Durant, Purcell and Ardmore" },
    { icon: "users", label: "Ages 18 months to 18 years" },
    { icon: "sparkles", label: "Founded by the 2018 Autism Teacher of the Year" },
    { icon: "shield", label: "Now accepting Aetna, BCBS, Cigna, Tricare and more" },
  ],

  approach: {
    // Homepage: "BCBA Owned, Operated, and On-Site"
    title: "BCBA owned, operated and on-site",
    body: "We believe every child deserves the opportunity to grow, learn and thrive. As a BCBA-owned and operated practice, families can count on Board Certified Behavior Analysts who are not only leading the team but are on-site daily, actively involved in treatment and supporting staff.",
    photo: {
      src: t("team-crowns.jpg"),
      alt: "Two Prince ABA team members in crowns and Prince shirts, laughing together at the clinic",
    },
    points: [
      ["BCBAs on-site every day", "Our behavior analysts lead the team and are on-site daily, involved in treatment and supporting staff."],
      ["Individualized ABA therapy", "Behavior analysts and registered behavior technicians deliver ABA built around each child with autism or related developmental needs."],
      ["Side by side with families", "Meaningful progress, whether that's improving communication, building independence or strengthening social skills."],
    ],
  },

  services: {
    title: "Prince ABA services",
    intro: "We help you find a program that works for you, building a trusting relationship that helps your child thrive.",
    layout: "grid",
    items: [
      {
        id: "focused",
        short: "Focused ABA",
        title: "Focused ABA services",
        body: "On average, experienced Behavior Technicians spend 10 to 25 hours per week working directly with your child, helping them build new skills and make steady progress toward their individualized goals.",
        photo: t("playroom.jpg"),
        alt: "A clinic playroom with a round blue table, small chairs and shelves of toys",
      },
      {
        id: "comprehensive",
        short: "Comprehensive ABA",
        title: "Comprehensive ABA services",
        body: "On average, Behavior Technicians spend 26 to 40 hours per week with your child, with more time working directly with them and everyone involved as their skills continue to grow.",
        photo: t("shape-wall.jpg"),
        alt: "A clinic room with a bright painted mural and low tables set for activities",
      },
      {
        id: "caregiver",
        short: "Caregiver guidance",
        title: "Caregiver guidance",
        body: "Guidance sessions with your child's ABA team keep everyone on the same page, so skills carry over at home and progress comes faster. Caregiver guidance is part of ABA services.",
        photo: t("lounge.jpg"),
        alt: "A clinic lounge with a grey sofa, a pink checked rug and graffiti wall art",
      },
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA in North Texas",
        body: "A one-on-one, evidence-based approach that builds play, social interaction, adaptive behavior and school readiness, while reducing challenging behaviors, for children and adolescents ages 18 months to 18 years.",
        photo: t("crowns.jpg"),
        alt: "Two sparkling crowns resting on a red child's chair",
      },
    ],
  },

  gallery: {
    eyebrow: "Inside our clinics",
    title: "A place built for play",
    intro: "A look around the rooms where our children learn, move and grow.",
    items: [
      { src: t("gym.jpg"), alt: "A large indoor movement room with hanging swings, a rope ladder and a padded floor", caption: "Room to swing and climb", position: "50% 55%" },
      { src: t("phone-girl.jpg"), alt: "A smiling girl holding a pink toy telephone in front of a wall of balloons", caption: "Big smiles", position: "62% 45%" },
      { src: t("lounge.jpg"), alt: "A clinic lounge with a grey sofa, a pink checked rug and graffiti wall art", caption: "A cozy corner to reset", position: "35% 60%" },
      { src: t("high-five.jpg"), alt: "Two Prince ABA staff members sharing a high five in a clinic hallway", caption: "Celebrating every win", position: "50% 40%" },
      { src: t("shape-wall.jpg"), alt: "A clinic room with a bright painted mural and low tables set for activities", caption: "Tables set for learning", position: "50% 60%" },
    ],
  },

  story: {
    eyebrow: "Our founder's story",
    // Founder's story page heading
    title: "Advocating for every breakthrough",
    paragraphs: [
      "I am a professional in the field of behavior and autism, and a proud mother to two incredible children on the spectrum. My career has been built on serving children with diverse needs, advocating for their rights, and making sure they have the best possible supports in school and in the community.",
      "I have worked at every level of special education, from paraprofessional to classroom teacher, behavior specialist and district-level leader. I helped establish the first Autism Awareness Rally and Walk in my area, and was named 2018 Autism Teacher of the Year by the Autism Friends Organization.",
      "As a district behavior specialist in one of the largest school districts in the DFW area, I went on to lead the district's entire behavior team. I loved that work, but I missed the one-on-one time with children, so I moved into the clinical field and founded Prince ABA in Sherman, Texas.",
      "Today, as Owner and BCBA, I work with children and families every day. I am also pursuing my Doctorate in Clinical Psychology, so I can diagnose autism and support families from the very first step of their journey.",
    ],
    photo: { src: t("kara-story.jpg"), alt: "Kara Prince Stacks, founder of Prince ABA, in a red blazer", caption: "2018 Autism Teacher of the Year", position: "50% 30%" },
    signoff: { name: "Kara Prince Stacks", role: "Owner of Prince ABA and Board Certified Behavior Analyst" },
  },

  // Exact closing line of the founder's story
  voice: {
    quote: "My mission is to create lasting change, equip families with tools and knowledge, and inspire a culture of compassion and acceptance for neurodivergent individuals everywhere.",
    name: "Kara Stacks",
    role: "M.S., BCBA, LBA, Owner and Founder",
  },

  team: {
    // Meet the Team page heading and intro
    title: "Walking the journey with you",
    intro: "Our professionals are here to help you and your child learn, grow and become a success story.",
    style: "portrait",
    people: [
      {
        name: "Kara Stacks, M.S., BCBA, LBA",
        role: "CEO and Founder",
        photo: t("kara-stacks.jpg"),
        alt: "Kara Stacks",
        bio: "Former Autism Teacher of the Year and a proud mom to two children on the spectrum.",
      },
      { name: "Katie Whitaker", role: "HR Coordinator", photo: t("katie-whitaker.jpg"), alt: "Katie Whitaker" },
      { name: "Joy Webb", role: "Director of Billing and Compliance" },
      { name: "Kara Ashlock", role: "Authorizations Coordinator", photo: t("kara-ashlock.jpg"), alt: "Kara Ashlock" },
      { name: "Stephenie Anderson", role: "Creative Arts and Visual Media Coordinator", photo: t("stephenie-anderson.jpg"), alt: "Stephenie Anderson" },
      { name: "Liz Mutz", role: "Board Certified Behavior Analyst, Clinical Team Lead and Clinical Director", photo: t("liz-mutz.jpg"), alt: "Liz Mutz" },
      { name: "Sarah Ary", role: "Board Certified Behavior Analyst, Clinical Director", photo: t("sarah-ary.jpg"), alt: "Sarah Ary" },
      { name: "Alanna Izzo", role: "Board Certified Behavior Analyst, Clinical Director", photo: t("alanna-izzo.jpg"), alt: "Alanna Izzo" },
      { name: "Katelyn Meyer", role: "Board Certified Behavior Analyst", photo: t("katelyn-meyer.jpg"), alt: "Katelyn Meyer" },
      { name: "Cherry Skeldon", role: "Board Certified Behavior Analyst", photo: t("cherry-skeldon.jpg"), alt: "Cherry Skeldon" },
      { name: "Madyson Chambers", role: "Board Certified Behavior Analyst", photo: t("madyson-chambers.jpg"), alt: "Madyson Chambers" },
      { name: "Lindsey Strittmatter", role: "Board Certified Behavior Analyst", photo: t("lindsey-strittmatter.jpg"), alt: "Lindsey Strittmatter" },
      { name: "Hannah Heaton", role: "Operations Manager, Sherman and Purcell", photo: t("hannah-heaton.jpg"), alt: "Hannah Heaton" },
      { name: "Briana Noel", role: "Operations Manager, Ardmore" },
      { name: "Catherine Moore", role: "Operations Manager, Durant" },
    ],
  },

  // Our wording: the site has no getting-started process
  steps: {
    title: "Getting started",
    intro: "Three simple steps from first question to first session.",
    items: [
      { title: "Reach out", body: "Email our intake team at K.Ashlock@PrinceABA.com or call the clinic nearest you with your questions." },
      { title: "Check your coverage", body: "We accept Aetna, BCBS of Oklahoma and Texas, Cigna, Tricare, Texas Medicaid and more. See every plan below." },
      { title: "Meet your team", body: "Your child's BCBA builds a plan around their goals, and our behavior technicians bring it to life, with caregiver guidance along the way." },
    ],
  },

  where: {
    title: "Four clinics across North Texas and Southern Oklahoma",
    body: "Serving North Texas and Southern Oklahoma with clinics in Sherman, Texas, and Durant, Purcell and Ardmore, Oklahoma. In-home ABA services are also available in North Texas.",
    office: {
      label: "Clinic phones",
      lines: ["Sherman, TX: 903-328-2025", "Durant, OK: 580-745-5891", "Purcell, OK: 405-442-0449", "Ardmore, OK: (580) 798-3967"],
    },
    extra: "For intakes or service questions, email our intake team at K.Ashlock@PrinceABA.com or call the clinic nearest you.",
  },

  // Homepage band: "EMPOWERING Children. SUPPORTING Families. BUILDING Brighter Futures."
  values: {
    title: "Empowering children. Supporting families. Building brighter futures.",
    items: ["Empowering children", "Supporting families", "Building brighter futures"],
  },

  order: ["proofs", "values", "approach", "services", "gallery", "how", "story", "voice", "team", "where", "faq", "start"],

  faqs: [
    {
      q: "Who do you work with?",
      a: "Children and adolescents with autism and related developmental needs, ages 18 months to 18 years.",
    },
    {
      q: "What is the difference between focused and comprehensive ABA?",
      a: "With focused ABA, experienced Behavior Technicians typically spend 10 to 25 hours per week working directly with your child. With comprehensive ABA it is 26 to 40 hours per week, with more time alongside your child and everyone involved in their care.",
    },
    {
      q: "Which insurance do you accept?",
      a: "Aetna, Aetna Better Health, BCBS Oklahoma, BCBS Texas, Cigna, Humana Health Horizons, Magellan, Oklahoma Complete Health, Oklahoma HealthChoice, Optum (Oklahoma), Tricare and Texas Medicaid.",
    },
    {
      q: "Where are your clinics?",
      a: "In Sherman, Texas, and in Durant, Purcell and Ardmore, Oklahoma. We also offer in-home ABA services in North Texas.",
    },
    {
      q: "Are parents part of therapy?",
      a: "Yes. Caregiver guidance sessions with your child's ABA team are part of ABA services, so everyone is consistent across home and therapy and your child's skills carry over.",
    },
    {
      q: "Who will be working with my child?",
      a: "Board Certified Behavior Analysts lead every program and are on-site daily, with registered behavior technicians delivering one-on-one therapy.",
    },
  ],

  start: {
    title: "Let's take the first step together",
    body: "Tell us a little about your child and the clinic nearest you. Our team will get back to you about services, insurance and next steps.",
    formTitle: "Ask about services",
    formIntro: "For intakes or service questions, our team will be in touch.",
  },

  footer: [
    ["ABA services", ["Focused ABA", "Comprehensive ABA", "Caregiver guidance", "In-home ABA"]],
    ["Clinics", ["Sherman, TX", "Durant, OK", "Purcell, OK", "Ardmore, OK"]],
    ["About us", ["Our founder's story", "Meet the team", "Resources", "Contact us"]],
  ],
  copyrightName: "Prince ABA Consulting LLC",

  // Site-wide footer: "Now accepting: ..." (text only, no logos on the site, so these render as wordmarks)
  insurance: {
    title: "Insurance we accept",
    intro: "Now accepting the plans below. Call the clinic nearest you to check your benefits.",
    items: [
      { name: "Aetna" },
      { name: "Aetna Better Health" },
      { name: "BCBS Oklahoma" },
      { name: "BCBS Texas" },
      { name: "Cigna" },
      { name: "Humana Health Horizons" },
      { name: "Magellan" },
      { name: "Oklahoma Complete Health" },
      { name: "Oklahoma HealthChoice" },
      { name: "Optum (Oklahoma)" },
      { name: "Tricare" },
      { name: "Texas Medicaid" },
    ],
  },
  // Footer icons on every page. Their LinkedIn icon points at the company's admin dashboard
  // (linkedin.com/company/97198918/admin/dashboard/); the public page of the same company is used here.
  socials: [
    { network: "facebook", href: "https://www.facebook.com/Prince-ABA-Consulting-108856398297964" },
    { network: "instagram", href: "https://www.instagram.com/prince.aba.consulting.llc/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/97198918/" },
  ],
  previewNote: "Every photo, the logo and the words are your own. The getting-started steps are our draft.",
};

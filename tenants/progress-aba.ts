import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from progressaba.com (Weebly), the Alpharetta, Georgia practice's own site:
// home, /about-us.html (What We Do, Insurance Coverage, ABA Staff bios), /contact-us.html (service area,
// fax, Instagram handle), /employment.html and /resources.html. Every fact and photo is logged with its page
// URL in aba-previews-src/progress-aba/NOTES.md.
// Their own photos: the staff headshots from /about-us.html (round cut-outs, squared up here), Adam Spencer's
// headshot as the small hero photo, and the office building photo from /contact-us.html. Every other photo on
// their site is stock, so the hero, approach and three service photos are Unsplash placeholders, labelled in
// their alt text and in previewNote.
// Team: 8 of the 16 people on /about-us.html (all three Behavior Analysts and five technicians); the intro gives
// the full count. Bios are condensed from each person's own words on that page. Lisa Allen's photo was skipped
// (low neckline), as were the rest only to keep the section a tidy two rows.
// The story is paraphrased closely from Adam Spencer's bio on /about-us.html. The site publishes no reviews,
// so there is no reviews section. The SPCN "Verified Partner" badge in their footer has no slot in this skin,
// so it is kept as a proof line.

const t = (p: string) => `/t/progress-aba/${p}`;

export const progressAba: Tenant = {
  slug: "progress-aba",
  name: "Progress ABA",
  source: "https://www.progressaba.com",
  readOn: "Dec 16 2026",

  // Their own logo: sun, running children and hill over "Progress ABA", transparent PNG
  logo: { src: t("logo.png"), width: 297, height: 185, alt: "Progress ABA" },
  motif: "plain",
  font: "nunito",
  // From their logo: sky blue #37AFDE, green #459F45, sun yellow #F7D445. Blue deepened for text and buttons,
  // green lightened so it reads on the blue and carries dark text.
  theme: {
    brand: "#13628c",
    onBrand: "#ffffff",
    onBrandMuted: "#cdeaf8",
    brandDeep: "#136e9e",
    soft: "#e7f5fc",
    accent: "#8fd18a",
    accentHover: "#a3dc9f",
    onAccent: "#13283a",
    accentSoft: "#e8f6e6",
    ink: "#13283a",
    ink2: "#475a6b",
    line: "#d3e5ef",
    deep: "#0f3d56",
    onDeepMuted: "#bfe3f3",
  },

  contact: {
    phone: "678-694-1744",
    phoneHref: "tel:+16786941744",
    email: "aspencer@progressaba.com",
    fax: "678-530-1018",
    address: ["2300 Lakeview Parkway, Suite 700", "Alpharetta, GA 30009"],
  },
  primaryAction: "Ask how we can help",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "How it works" },
    { href: "#insurance", label: "Insurance" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    lead: "Real progress",
    highlight: "for your child",
    sub: "Locally owned ABA therapy in Alpharetta for children and teens with autism, 18 months to 18 years, across North Metro Atlanta.",
    background: {
      src: t("hero-boy-drawing.jpg"),
      alt: "A young boy drawing with a marker at a small table at home (placeholder photo)",
      position: "62% 40%",
    },
    photos: [
      { src: t("hero-adam.jpg"), alt: "Adam Spencer, Clinical Director and founder of Progress ABA", position: "center 35%" },
    ],
    finderTitle: "Which county are you in?",
  },

  // From /contact-us.html: "Counties - North Fulton, Forsyth, DeKalb, East Cobb, Cherokee, and Gwinnett"
  areas: [
    { name: "North Fulton" },
    { name: "Forsyth" },
    { name: "DeKalb" },
    { name: "East Cobb" },
    { name: "Cherokee" },
    { name: "Gwinnett" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school or daycare" },
    { icon: "trees", label: "Out in the community" },
  ],

  proofs: [
    { icon: "heart", label: "Locally owned in Alpharetta since 2017" },
    { icon: "users", label: "For ages 18 months to 18 years" },
    { icon: "shield", label: "Every plan overseen by a BCBA" },
    { icon: "award", label: "Special Needs Care Network verified partner" },
  ],

  approach: {
    title: "Family first, and built around your child",
    body: "Our goal is for your child to become more independent, build healthy relationships and, in time, not need us anymore. We get there with Applied Behavior Analysis, a method backed by extensive peer reviewed research.",
    photo: {
      src: t("approach-floor-blocks.jpg"),
      alt: "A therapist and a young boy building a block tower together on a living room rug (placeholder photo)",
    },
    points: [
      ["Families stay involved", "We put a heavy emphasis on family involvement, and we train parents to work with their own children between sessions."],
      ["Learning where life happens", "Therapy takes place in natural settings: your home, your child's school or daycare, and other places in your community."],
      ["Hours that fit the need", "Hours are recommended from a thorough assessment, anywhere from 4 to 40 a week depending on your child's level of need."],
      ["Supervision in person", "Our Behavior Analysts supervise in person, so technicians get direct support and plans are adjusted as needed."],
    ],
  },

  services: {
    title: "How we help your child grow",
    intro: "Therapy covers language, thinking, social and play skills, self-help like potty training, dressing and eating, motor skills and challenging behavior.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "therapy",
        short: "One-on-one therapy",
        title: "One-on-one ABA therapy",
        body: "A trained technician works one-on-one with your child at home, at school and in the community, following a plan designed and overseen by a Board Certified Behavior Analyst.",
        photo: t("svc-one-on-one.jpg"),
        alt: "A therapist and a young boy reading a picture book together on the floor (placeholder photo)",
      },
      {
        id: "assessment",
        short: "Assessment and plans",
        title: "Assessment and behavior plans",
        body: "We start with a thorough skills assessment and functional behavioral assessment, then write your child's treatment plan and, where needed, a behavior intervention plan.",
        photo: t("svc-assessment.jpg"),
        alt: "A young boy stacking colorful blocks at a table with a therapist beside him (placeholder photo)",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training",
        body: "We train parents to work with their own children, so the strategies your child's team uses carry on at home between sessions.",
        photo: t("svc-parent-training.jpg"),
        alt: "A mother and father playing with wooden blocks with their toddler (placeholder photo)",
      },
    ],
  },

  // Step names and wording from the home page: "Step 1: Plan", "Step 2: Implement", "Step 3: Record"
  steps: {
    title: "Three steps to real progress",
    intro: "Not sure where to begin? Call us and we will talk it through, including whether your family is inside our service area.",
    items: [
      { title: "Plan", body: "We conduct a thorough Functional Behavioral Assessment and Adaptive Behavior and Skills Assessment, and use it to build a plan that reduces problem behavior and teaches new skills." },
      { title: "Implement", body: "Your child's one-on-one plan is carried out at home, at school and in the community, overseen by a Board Certified Behavior Analyst." },
      { title: "Record", body: "Results are recorded, the plan is adjusted as needed, and we track every bit of progress your child makes." },
    ],
  },

  where: {
    title: "Therapy across North Metro Atlanta",
    body: "We are based in Alpharetta and provide in-home, school-based and community-based ABA therapy within a 25-mile radius of our office.",
    office: {
      label: "Our office",
      lines: ["2300 Lakeview Parkway, Suite 700", "Alpharetta, GA 30009"],
    },
    extra: "Including Alpharetta, Johns Creek, Cumming, Roswell, Suwanee, Duluth, Sandy Springs, Marietta, Norcross, Dunwoody, Canton, Woodstock, Kennesaw and nearby. Not sure you are inside our area? Ask us and we will confirm.",
  },

  story: {
    eyebrow: "Our story",
    title: "Started in 2017 to serve Atlanta families",
    paragraphs: [
      "Adam Spencer began working in Applied Behavior Analysis as a psychology student at Florida State University, then earned his master's in Clinical Child Psychology with a specialization in ABA from East Carolina University.",
      "He became a Board Certified Behavior Analyst in 2005 and has worked with children from 18 months to 18 years old, at home, at school and in the community.",
      "In 2017 he started Progress ABA to serve children and families in the Atlanta Metro area. From 2019 to 2022 he worked with the Georgia Association for Behavior Analysis to establish the law that requires a license to practice behavior analysis in Georgia.",
    ],
    photo: {
      src: t("story-office.jpg"),
      alt: "The Progress ABA office building at 2300 Lakeview Parkway in Alpharetta",
      position: "center 40%",
    },
    signoff: { name: "Adam Spencer, MA, LBA, BCBA", role: "Clinical Director and founder" },
  },

  team: {
    title: "The people who will know your child",
    intro: "Three Board Certified Behavior Analysts and thirteen Registered Behavior Technicians. Every technician passes a background check and gets 100 to 150 hours of training. Here are some of them.",
    style: "round",
    people: [
      { name: "Adam Spencer", role: "Clinical Director, BCBA", photo: t("team-adam-spencer.jpg"), alt: "Adam Spencer", bio: "A BCBA since 2005. Started Progress ABA in 2017 and helped bring licensing for behavior analysts to Georgia." },
      { name: "Margaret DeFrank", role: "Behavior Analyst, BCBA", photo: t("team-margaret-defrank.jpg"), alt: "Margaret DeFrank", bio: "Joined us as a technician in 2020 and became a Board Certified Behavior Analyst in 2025." },
      { name: "Jordan Hand", role: "Behavior Analyst, BCBA", photo: t("team-jordan-hand.jpg"), alt: "Jordan Hand", bio: "Born and raised in Georgia. Loves watching children gain confidence as they reach new milestones." },
      { name: "Joy Ngene", role: "Behavior Technician, RBT", photo: t("team-joy-ngene.jpg"), alt: "Joy Ngene", bio: "From Roswell, with a master's in public health. On the team since 2021, because every child deserves help to flourish." },
      { name: "Carol Phillips", role: "Behavior Technician, RBT", photo: t("team-carol-phillips.jpg"), alt: "Carol Phillips", bio: "Working in ABA since 1996. Her passion began 40 years ago, when her brother was diagnosed with autism." },
      { name: "Rayann Afani", role: "Behavior Technician, RBT", photo: t("team-rayann-afani.jpg"), alt: "Rayann Afani", bio: "A Kennesaw State psychology graduate who tutored children with learning disabilities before joining us." },
      { name: "Avias Parker", role: "Behavior Technician, RBT", photo: t("team-avias-parker.jpg"), alt: "Avias Parker", bio: "Patient and dependable, and passionate about helping people build life skills and communication." },
      { name: "Majesty Parson", role: "Behavior Technician, RBT", photo: t("team-majesty-parson.jpg"), alt: "Majesty Parson", bio: "An RBT since 2022 with a master's in ABA, working toward becoming a BCBA." },
    ],
  },

  voice: {
    quote: "One of my favorite parts of being a Behavior Analyst is watching children gain confidence as they reach new milestones and seeing the positive impact that progress has on their families.",
    name: "Jordan Hand",
    role: "MS, LBA, BCBA",
  },

  order: ["proofs", "approach", "services", "how", "story", "team", "voice", "where", "faq", "start"],

  insurance: {
    title: "Insurance we accept",
    intro: "Progress ABA is in network with these plans, and is a Medicaid approved provider.",
    items: [
      { name: "Cigna" },
      { name: "Anthem Blue Cross Blue Shield" },
      { name: "Aetna" },
      { name: "CareSource" },
      { name: "Ambetter" },
      { name: "Peach State Health Plan" },
      { name: "Amerigroup" },
      { name: "Molina Healthcare" },
      { name: "Compsych" },
      { name: "Medicaid" },
    ],
    note: "Compsych manages United Healthcare plans for Comcast employees. We also serve families who pay out of pocket or use out-of-network benefits with other plans.",
  },

  faqs: [
    {
      q: "What ages do you work with?",
      a: "Children and adolescents on the autism spectrum from 18 months to 18 years old.",
    },
    {
      q: "Where does therapy take place?",
      a: "In natural settings: your home, your child's school or daycare, and other places in the community, within a 25-mile radius of our Alpharetta office.",
    },
    {
      q: "How many hours a week will my child need?",
      a: "It depends on your child. We recommend hours based on a thorough assessment, anywhere from 4 to 40 hours a week depending on level of need.",
    },
    {
      q: "Who will work with my child?",
      a: "A Behavior Technician works one-on-one with your child day to day. Technicians pass a criminal background check, receive 100 to 150 hours of initial training and are supervised several times a month by a Board Certified Behavior Analyst.",
    },
    {
      q: "Which insurance plans do you take?",
      a: "Cigna, Anthem Blue Cross Blue Shield, Aetna, CareSource, Ambetter, Peach State Health Plan, Amerigroup, Molina Healthcare and Compsych, and we are a Medicaid approved provider. We also serve families paying out of pocket or out of network.",
    },
    {
      q: "Will I be involved?",
      a: "Yes. We put a heavy emphasis on family involvement, and parent training is part of our work so you can help your child between sessions.",
    },
  ],

  start: {
    title: "Let's talk about your child",
    body: "Call us, or send a note with your question, and we will get back to you about next steps and whether you are inside our service area.",
    formTitle: "How can we help?",
    formIntro: "Leave your details and a short note, and we will be in touch.",
  },

  // Facebook is linked in their site footer; the Instagram handle @progressaba is shown on /contact-us.html
  socials: [
    { network: "facebook", href: "https://www.facebook.com/ProgressABA/" },
    { network: "instagram", href: "https://www.instagram.com/progressaba/" },
  ],

  footer: [
    ["Services", ["One-on-one therapy", "Assessment and plans", "Parent training"]],
    ["Counties", ["North Fulton", "Forsyth", "Gwinnett", "Cherokee"]],
    ["About", ["Our team", "Insurance", "FAQ", "Contact us"]],
  ],
  copyrightName: "Progress ABA Behavioral Consulting and Therapy Services, LLC",
  previewNote:
    "The team photos, office photo, logo and words are your own. The opening photo, the photo beside our approach and the three service photos are Unsplash placeholders until we use photos of your own.",
};

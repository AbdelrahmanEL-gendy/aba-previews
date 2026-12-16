import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from treeoflifeaba.com (Wix), the practice's own site: home, /about-2 (Our Story),
// /about-3 (Locations), /services-4 (services, in-network insurers, Get Started), /team-4 (Austin Family Tree),
// /copy-of-meet-the-austin-team (RGV Family Tree) and /contact. Every fact and photo is logged with its page URL in
// aba-previews-src/tree-of-life-aba/NOTES.md.
// Their own images: the logo (emblem and lettering set side by side for the header), Samantha's headshot from the
// team pages, the Austin skyline photo from /about-3 and the seven insurer logos from /services-4. The site has no
// photos of children, staff or a space, so every other photo is an Unsplash placeholder, labelled in its alt text.
// Skipped: Alva's card image (a placeholder graphic, not a headshot), the Wix template stock on /services-4,
// /gallery and the team banners, and the McAllen palm-tree photo (only one location photo fits the layout).
// Phone: /contact and /services-4 give 512.234.2245; /about-2 gives 512.812.9639. The contact page number is used.
// No reviews are published, so there is no reviews section. The getting-started steps are our draft.

const t = (p: string) => `/t/tree-of-life-aba/${p}`;

export const treeOfLifeAba: Tenant = {
  slug: "tree-of-life-aba",
  name: "Tree of Life ABA Therapy",
  source: "https://www.treeoflifeaba.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo.png"), width: 740, height: 280, alt: "Tree Of Life ABA Therapy" },
  motif: "plain",
  font: "fraunces",
  // Gold from the logo lettering, the deep maroon of their site's buttons, cream paper
  theme: {
    brand: "#6b3a33",
    onBrand: "#ffffff",
    onBrandMuted: "#f1dcd4",
    brandDeep: "#7a3f35",
    soft: "#f7efe6",
    accent: "#daa96d",
    accentHover: "#e3b87f",
    onAccent: "#2a1a12",
    accentSoft: "#fbf2e4",
    ink: "#2a1a12",
    ink2: "#5b4a40",
    line: "#eadccd",
    deep: "#3b211c",
    onDeepMuted: "#ead7cb",
  },

  contact: {
    phone: "512.234.2245",
    phoneHref: "tel:+15122342245",
    email: "info@treeoflifeaba.com",
    fax: "833.523.2369",
    address: ["1920 E Riverside Dr", "STE-A120 PMB 369", "Austin, Texas 78741"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Our team" },
    { href: "#where", label: "Where we serve" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Homepage mission: "our heart-centered approach is naturalistic, collaborative, and resulting in meaningful progress"
    lead: "Heart-centered",
    highlight: "ABA therapy",
    sub: "A small practice founded, owned and operated by a Board Certified Behavior Analyst, bringing ABA to your home, your child's school and your community across Greater Austin and the Rio Grande Valley.",
    background: {
      src: t("stock-dad-playground.jpg"),
      alt: "A father lifting his laughing toddler high in the air at a playground (placeholder photo)",
      position: "50% 25%",
    },
    photos: [
      { src: t("stock-stacking-blocks.jpg"), alt: "A child stacking big picture blocks into a tower (placeholder photo)", position: "50% 45%" },
      { src: t("stock-boy-living-room.jpg"), alt: "A smiling little boy playing on the living room rug (placeholder photo)", position: "30% 50%" },
    ],
    finderTitle: "Where we serve",
  },

  areas: [
    { name: "Austin" },
    { name: "Leander" },
    { name: "Cedar Park" },
    { name: "Georgetown" },
    { name: "Round Rock" },
    { name: "Pflugerville" },
    { name: "Lago Vista" },
    { name: "Buda" },
    { name: "Kyle" },
    { name: "Edinburg" },
    { name: "McAllen" },
    { name: "Mission" },
    { name: "Weslaco" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "award", label: "Founded and run by a BCBA" },
    { icon: "heart", label: "Heart-centered, naturalistic ABA" },
    { icon: "home", label: "In-home, school and community ABA" },
    { icon: "pin", label: "Greater Austin and the Rio Grande Valley" },
    { icon: "shield", label: "In-network with Aetna, BCBS of Texas, Tricare and more" },
    { icon: "sparkles", label: "Now accepting new clients" },
    { icon: "calendar", label: "We reply within one business day" },
  ],

  // Homepage "Our Mission" and /about-2 "Our Story"
  approach: {
    title: "Naturalistic, collaborative, meaningful",
    body: "Our mission is to provide compassionate applied behavior analysis. Our heart-centered approach is naturalistic and collaborative, and it is built to bring meaningful progress for every learner. Treatment is customized and adapted to the needs of each unique person.",
    photo: {
      src: t("stock-dad-chess.jpg"),
      alt: "A boy and his father lying on the floor, playing a game of chess together (placeholder photo)",
    },
    points: [
      ["A client-centered mindset", "Every program starts from your child, and the assessment decides which setting is best for your child and your family."],
      ["ABA-centered programs", "Applied behavior analysis is the foundation of each treatment program, led by a Board Certified Behavior Analyst."],
      ["Heart-centered team members", "A small business, growing organically and helping those we can, with core values we bring to every family we serve."],
    ],
  },

  // /services-4, condensed lightly
  services: {
    title: "Therapy where your child learns best",
    intro: "Your child learns and grows in different places, so we bring ABA to them. During the assessment, we decide together which setting fits your child and your family.",
    layout: "grid",
    items: [
      {
        id: "in-home",
        short: "In-home ABA",
        title: "In-home ABA",
        body: "Our therapists come to your home to provide treatment. Home offers more naturalistic teaching opportunities, and we know not every family is able to travel to us.",
        photo: t("stock-letters-floor.jpg"),
        alt: "A toddler sorting wooden letter shapes on the floor at home (placeholder photo)",
      },
      {
        id: "school",
        short: "School-based ABA",
        title: "School-based ABA",
        body: "Support at Admission, Review and Dismissal (ARD) meetings, help reviewing Individualized Education Program (IEP) and Functional Behavior Assessment (FBA) reports, and 1:1 support in the school setting.",
        photo: t("stock-desk-tutor.jpg"),
        alt: "An older man helping a young boy with his work at a desk in front of a chalkboard (placeholder photo)",
      },
      {
        id: "community",
        short: "Community-based ABA",
        title: "Community-based ABA",
        body: "Our therapists work alongside you on trips to the grocery store, the doctor's office, the hair salon, the local park and more, to make those outings more successful and enjoyable for everyone.",
        photo: t("stock-park.jpg"),
        alt: "Children playing in a sandy park while a man watches (placeholder photo)",
      },
      {
        id: "center",
        short: "Center-based ABA",
        title: "Center-based ABA, coming soon",
        body: "Our center will be a safe and fun place to learn, with a wide variety of learning materials and equipment, and other children to make friends and grow with.",
        photo: t("stock-letter-cubes.jpg"),
        alt: "Two toddlers playing with letter cubes on a rug (placeholder photo)",
      },
    ],
  },

  // /about-2 "Our Story" and Samantha's bio on the team pages
  story: {
    eyebrow: "Our story",
    title: "Founded, owned and operated by a BCBA",
    paragraphs: [
      "Tree of Life ABA Therapy is a BCBA-led company that prioritizes a client-centered mindset, ABA-centered treatment programs and heart-centered team members.",
      "We are a small business, growing organically and helping those we can. Our mission is to provide the best quality of applied behavior analysis to those with whom we work.",
      "Our founder, Samantha Sanchez, holds a master's degree in Special Education with an emphasis on Applied Behavior Analysis from Arizona State University, and became a Board Certified Behavior Analyst in August 2018. She brings more than 10 years of ABA experience in clinic, home, community, school, daycare and telehealth settings.",
    ],
    photo: { src: t("stock-oak.jpg"), alt: "A wide old oak tree in full leaf on a green lawn (placeholder photo)", caption: "Happy, relaxed, engaged", position: "50% 40%" },
    signoff: { name: "Samantha Sanchez", role: "BCBA, Owner and Clinical Director" },
  },

  // The quote on their homepage
  voice: {
    quote: "Do the best you can until you know better. Then when you know better, do better.",
    name: "Maya Angelou",
    role: "the words on our homepage",
  },

  // /about-2: "Happy Relaxed Engaged"
  values: {
    title: "Happy, relaxed, engaged",
    items: ["Happy", "Relaxed", "Engaged"],
  },

  team: {
    // Their team pages are the "Austin Family Tree" and the "RGV Family Tree"
    title: "Our family tree",
    intro: "A small, BCBA-led team serving families in Austin and the Rio Grande Valley.",
    style: "portrait",
    people: [
      {
        name: "Samantha Sanchez, M.Ed., BCBA",
        role: "Owner and Clinical Director",
        photo: t("samantha.jpg"),
        alt: "Samantha Sanchez, owner and clinical director of Tree of Life ABA Therapy",
        bio: "BCBA since 2018, with 10+ years in ABA across clinic, home, community, school, daycare and telehealth.",
      },
      { name: "Alva, M.S., BT", role: "Apprentice to BCBA, Rio Grande Valley" },
    ],
  },

  // Our draft, built from their "Get Started" wording on /services-4 and /about-2
  steps: {
    title: "Getting started",
    intro: "From your first message to your child's first session, here is what to expect.",
    items: [
      { title: "Fill out the interest form", body: "Share a few details and we will be in touch within one business day. Prefer the phone? Call 512.234.2245." },
      { title: "Talk with our Clinical Director", body: "Schedule a call with Samantha to ask your questions and talk through your child's needs." },
      { title: "Assessment", body: "We get to know your child and decide together which setting is best: home, school or the community." },
      { title: "Therapy begins", body: "Treatment adapted to your child, with your BCBA guiding the program at every step." },
    ],
  },

  where: {
    title: "Serving Central and South Texas",
    body: "Greater Austin, including Leander, Cedar Park, Georgetown, Round Rock, Pflugerville, Lago Vista, Buda and Kyle, and the Mid Rio Grande Valley in Hidalgo County, including Edinburg, McAllen, Mission and Weslaco, plus the towns around them.",
    office: { label: "Mailing address", lines: ["1920 E Riverside Dr", "STE-A120 PMB 369", "Austin, Texas 78741"] },
    extra: "Our center is coming soon. Until then, therapy happens at home, at school and out in the community.",
    photo: { src: t("austin.jpg"), alt: "The Austin skyline across Lady Bird Lake on a sunny day" },
  },

  order: ["proofs", "values", "services", "approach", "how", "story", "voice", "team", "where", "faq", "start"],

  faqs: [
    {
      q: "Where does therapy take place?",
      a: "At home, at school and in the community. During the assessment we determine which setting is best for your child and your family. Our center is coming soon.",
    },
    {
      q: "Which areas do you serve?",
      a: "Greater Austin, including Leander, Cedar Park, Georgetown, Round Rock, Pflugerville, Lago Vista, Buda and Kyle, and the Mid Rio Grande Valley, including Edinburg, McAllen, Mission and Weslaco, plus surrounding towns.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We are in-network with Aetna, Baylor Scott & White Health, Blue Cross Blue Shield of Texas, Tricare, Optum, UMR and UnitedHealthcare. If you do not see your insurance listed, reach out to us for alternative options.",
    },
    {
      q: "Can you help with my child's school?",
      a: "Yes. We can attend Admission, Review and Dismissal (ARD) meetings, help you review Individualized Education Program (IEP) and Functional Behavior Assessment (FBA) reports, and provide 1:1 support in the school setting.",
    },
    {
      q: "Who leads my child's program?",
      a: "Tree of Life ABA Therapy is founded, owned and operated by a Board Certified Behavior Analyst. Our Clinical Director, Samantha Sanchez, M.Ed., BCBA, has more than 10 years of experience in ABA.",
    },
    {
      q: "Are you accepting new clients?",
      a: "Yes, we are now accepting new clients. Fill out our interest form and we will be in touch within one business day, or call us at 512.234.2245.",
    },
  ],

  start: {
    title: "Let's work together",
    body: "Fill out our interest form and we will be in touch within one business day. If you prefer to talk, give us a call. We look forward to speaking with you.",
    formTitle: "Interest form",
    formIntro: "Tell us a little about your child and the best way to reach you.",
  },

  footer: [
    ["Services", ["In-home ABA", "School-based ABA", "Community-based ABA", "Center-based ABA"]],
    ["Where we serve", ["Austin", "Round Rock", "Edinburg", "McAllen"]],
    ["About", ["Our story", "Our team", "FAQ", "Contact us"]],
  ],
  copyrightName: "Tree Of Life ABA Therapy",

  // /services-4: "We are In-Network with the following insurances" (logo files from their site)
  insurance: {
    title: "We are in-network with these plans",
    intro: "If you do not see your insurance listed, please reach out to us for alternative options.",
    items: [
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Baylor Scott & White Health", logo: t("ins-baylor-scott-white.png") },
      { name: "Blue Cross Blue Shield of Texas", logo: t("ins-bcbstx.png") },
      { name: "Tricare", logo: t("ins-tricare.png") },
      { name: "Optum", logo: t("ins-optum.png") },
      { name: "UMR", logo: t("ins-umr.png") },
      { name: "UnitedHealthcare", logo: t("ins-uhc.png") },
    ],
  },
  // Header icons on every page (the LinkedIn link drops its ?viewAsMember parameter)
  socials: [
    { network: "facebook", href: "https://www.facebook.com/TREEOFLIFEABATHEARPY/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/tree-of-life-aba-therapy/" },
  ],
  previewNote:
    "Your logo, Samantha's headshot, your Austin photo, your insurer logos and the words are your own. Your site has no photos of children or your team yet, so the other photos are Unsplash placeholders, labelled as such, until we swap in your own. The getting-started steps are our draft.",
};

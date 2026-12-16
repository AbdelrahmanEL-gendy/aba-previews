import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from abaadvantage.com (a GoHighLevel site), the Chandler, Arizona practice's own
// pages: home, /meet-the-team, /direct-aba-therapy, /group-therapy--social-skills,
// /guided-growth-webinar-series, /confidence-in-care--behavior-training and the festival page at
// event.abaadvantage.com/home-page. Every fact and photo is logged with its URL in
// aba-previews-src/aba-advantage/NOTES.md.
// Photos are all their own: the Sensory Friendly Fall Festival photos from the events page (the Jenga hero is
// their phone photo, rotated upright), the clinic sensory room, the co-founders' photo from the homepage and the
// Meet the Team headshots (the yellow frames and the "Meet ..." caption bars cropped off). Skipped: the AI images
// their service pages use, the posed bounce-house kids and the adult party photo (both look like stock), and one
// festival photo of a sleeveless staff member (modesty rule).
// The site lists no insurers by name, only "insurance, ESA, and private pay", so there is no insurance strip.
// No reviews are published (the footer review widget shows 0.00), so there is no reviews section.
// The story is condensed from the two co-founder bios on /meet-the-team; the values are Lacy Ingraham's three
// core beliefs from her bio; the voice line is from the homepage's "What is ABA Therapy?" panel.

const t = (p: string) => `/t/aba-advantage/${p}`;
const m = (p: string) => `/t/aba-advantage/team/${p}`;

export const abaAdvantage: Tenant = {
  slug: "aba-advantage",
  name: "ABA Advantage",
  source: "https://abaadvantage.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo.png"), width: 480, height: 480, alt: "ABA Advantage", wordmark: "ABA Advantage Chandler, Arizona" },
  motif: "plain",
  font: "nunito",
  // cactus green from the logo, with the gold of its octagon frame as the accent
  theme: {
    brand: "#2b7a3b",
    onBrand: "#ffffff",
    onBrandMuted: "#d6eed8",
    brandDeep: "#236a31",
    soft: "#ecf6ec",
    accent: "#e6c23c",
    accentHover: "#d6b12c",
    onAccent: "#1f2610",
    accentSoft: "#fbf3d3",
    ink: "#18291b",
    ink2: "#4a5a4c",
    line: "#dce7dc",
    deep: "#12301a",
    onDeepMuted: "#bcd8c0",
  },

  contact: {
    phone: "(602) 461-8463",
    phoneHref: "tel:+16024618463",
    email: "contact@abaadvantage.com",
    address: ["793 N Alma School Rd, Ste D3", "Chandler, AZ 85224"],
  },
  primaryAction: "Book consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "About" },
    { href: "#team", label: "Team" },
    { href: "#gallery", label: "Events" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // their own tagline: "Empowering Children. Supporting Families. Building Futures."
    lead: "Empowering children,",
    highlight: "supporting families",
    sub: "Personalized ABA therapy for children with autism and related developmental disabilities, at home, at school, in the community and at our Chandler clinic.",
    background: {
      src: t("hero-jenga.jpg"),
      alt: "An ABA Advantage team member plays Jenga with a child in a red hoodie beside the bounce house at their Sensory Friendly Fall Festival",
      position: "40% 55%",
      mobilePosition: "38% 62%",
    },
    finderTitle: "Where we work with your family",
  },

  areas: [{ name: "Chandler" }, { name: "Phoenix metro" }],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
    { icon: "pin", label: "At our Chandler clinic" },
  ],

  proofs: [
    { icon: "users", label: "1:1 therapy with an RBT, supervised by a BCBA" },
    { icon: "heart", label: "Toddlers through teens" },
    { icon: "shield", label: "Insurance, ESA and private pay" },
    { icon: "award", label: "BBB Accredited Business" },
    { icon: "sparkles", label: "Free Sensory Friendly Fall Festival every year" },
  ],

  approach: {
    title: "We guide so you can lead",
    body: "Our experienced and compassionate team delivers personalized ABA therapy that builds critical life skills, improves communication and increases independence, tailored to your child's unique strengths, needs and cultural background. From day one, we walk alongside you and your child with empathy, clarity and practical strategies that reduce stress.",
    photo: {
      src: t("approach-dot-painting.jpg"),
      alt: "A young boy in a blue shirt dot-painting with bright markers at the ABA Advantage festival arts table",
    },
    points: [
      ["Communication", "Expressing wants and needs, and building conversation."],
      ["Emotional regulation", "Managing frustration and learning coping skills."],
      ["Social skills", "Functional and safe peer interaction, flexibility and perspective-taking."],
      ["Safety and independence", "Following directions and daily living routines."],
    ],
  },

  services: {
    title: "Support that grows with your child",
    intro: "From early childhood through the school years and beyond, every service is rooted in partnership, compassion and practical support for the whole family.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "direct",
        short: "1:1 ABA",
        title: "Direct 1:1 ABA therapy",
        body: "Individualized, evidence-based support delivered one-on-one by a Registered Behavior Technician and supervised by a Board Certified Behavior Analyst, at home, at school, in the community or at our clinic.",
        photo: t("svc-clinic-room.jpg"),
        alt: "The sensory room inside the ABA Advantage clinic, with a mini trampoline, a play tunnel, a beanbag and dinosaur decals on the walls",
      },
      {
        id: "group",
        short: "Social skills",
        title: "Group therapy and social skills",
        body: "Small-group sessions where children practice turn-taking, conversation, joining play, waiting, problem solving and conflict resolution with real peers. Guided, purposeful skill building, not free play.",
        photo: t("svc-sensory-bin.jpg"),
        alt: "Children's hands scooping colored rice and leaves from a fall sensory bin at the ABA Advantage festival",
      },
      {
        id: "webinars",
        short: "Webinars",
        title: "Guided Growth webinar series",
        body: "Live, interactive webinars led by a BCBA for parents, caregivers, educators and professionals. Behavior science broken down into clear strategies you can use at home, at school or in the community.",
        photo: t("svc-family-table.jpg"),
        alt: "Two adults and two children at a craft table during the ABA Advantage Sensory Friendly Fall Festival",
      },
      {
        id: "training",
        short: "Behavior training",
        title: "Confidence in Care behavior training",
        body: "Hands-on training for the adults in a child's life: caregivers, educators, childcare teams and community providers. We model strategies, practice together and coach you through real situations.",
        photo: t("svc-karate-pad.jpg"),
        alt: "A boy kicks a pad held by a martial arts instructor at the ABA Advantage Sensory Friendly Fall Festival",
      },
    ],
  },

  story: {
    eyebrow: "Our story",
    title: "Clinical care and strong systems, side by side",
    paragraphs: [
      "Lacy Ingraham and Suhani Patel co-founded ABA Advantage with a clear mission: build an ABA company where clinical integrity and operational excellence work together, not against each other.",
      "Suhani, a Board Certified Behavior Analyst, oversees all clinical services. She is committed to understanding why a behavior happens, not just changing it, and she believes that behavior is communication: when we listen carefully, meaningful change becomes possible.",
      "Lacy leads the administrative and operational side, building ethical systems that let clinicians focus on meaningful progress. Under her leadership, ABA Advantage has grown beyond direct therapy to caregiver education, professional training and community events.",
      "We believe families should never feel alone navigating the support they deserve, and that strong systems behind the scenes create stronger outcomes in the home.",
    ],
    photo: {
      src: t("story-founders.jpg"),
      alt: "Co-founders Suhani Patel and Lacy Ingraham smiling between the branches of a desert tree",
      caption: "Suhani and Lacy, co-founders",
      position: "50% 40%",
    },
    signoff: { name: "Lacy Ingraham and Suhani Patel", role: "Co-founders" },
  },

  values: {
    title: "What we believe in",
    items: [
      "Family-centered care: Families deserve to be seen as a whole and met where they are at.",
      "Supported clinicians: Clinicians deserve support, training, and sustainable workloads.",
      "Quality and integrity: Growth should never come at the expense of quality care.",
    ],
  },

  gallery: {
    eyebrow: "Community events",
    title: "Our Sensory Friendly Fall Festival",
    intro: "Every fall we open our Chandler clinic to the community for a free, sensory-friendly festival: bounce houses, face painting, slime making, a resource fair, local vendors and a quiet room inside the clinic for a calm reset.",
    items: [
      { src: t("gal-festival-banner.jpg"), alt: "The Sensory Friendly Festival banner outside the ABA Advantage clinic in Chandler, with a team member welcoming guests", position: "50% 50%" },
      { src: t("gal-karate-board.jpg"), alt: "A young boy faces a smiling martial arts instructor holding a board at the festival", position: "50% 30%" },
      { src: t("gal-face-painting.jpg"), alt: "A boy has his face painted at the festival", position: "60% 40%" },
      { src: t("gal-slime.jpg"), alt: "A smiling girl stretches green slime between her hands", position: "50% 40%" },
      { src: t("gal-festival-table.jpg"), alt: "Festival guests laughing together at a table of toys and prizes", position: "50% 30%" },
      { src: t("gal-festival-booth.jpg"), alt: "Two team members at a table of games and prizes at the ABA Advantage festival", position: "50% 35%" },
    ],
  },

  voice: {
    quote: "ABA is not about “fixing” a child but giving them the tools they need to succeed in their own way.",
    name: "ABA Advantage",
    role: "What ABA means to us",
  },

  steps: {
    title: "How to get started",
    intro: "It starts with a short consultation call with a clinical provider.",
    items: [
      { title: "Book a consultation call", body: "Use the form or call us to schedule a short call at a time that suits you." },
      { title: "Learn our evaluation process", body: "We walk you through how we evaluate your child and what that involves." },
      { title: "Talk through funding", body: "We explain your options, such as insurance, ESA and private pay." },
      { title: "Meet your clinical provider", body: "Meet the provider who will guide your child's care and agree the recommended next steps." },
    ],
  },

  team: {
    title: "Meet our behavior squad",
    intro: "Our co-founders lead a team of Registered Behavior Technicians and Behavior Technicians who connect with every child through play.",
    style: "portrait",
    people: [
      {
        name: "Lacy Ingraham, MBA",
        role: "CEO & Co-Founder",
        photo: m("lacy-ingraham.jpg"),
        alt: "Lacy Ingraham",
        bio: "Leads operations, building the systems that let clinicians focus on progress.",
      },
      {
        name: "Suhani Patel, BCBA",
        role: "Clinical Operating Officer & Co-Founder",
        photo: m("suhani-patel.jpg"),
        alt: "Suhani Patel",
        bio: "Oversees all clinical services at ABA Advantage.",
      },
      {
        name: "Yadhira",
        role: "Registered Behavior Technician",
        photo: m("yadhira.jpg"),
        alt: "Yadhira",
        bio: "Has loved working with children for over eight years.",
      },
      {
        name: "Hailey",
        role: "Registered Behavior Technician",
        photo: m("hailey.jpg"),
        alt: "Hailey",
        bio: "Turns learning into games that make new skills feel natural.",
      },
      {
        name: "Nichole",
        role: "Behavior Technician",
        photo: m("nichole.jpg"),
        alt: "Nichole",
        bio: "Connects with kids through pretend play and funny voices.",
      },
      {
        name: "Kaylee",
        role: "Behavior Technician",
        photo: m("kaylee.jpg"),
        alt: "Kaylee",
        bio: "Found her passion for ABA teaching adaptive water lessons.",
      },
      {
        name: "Jack",
        role: "Behavior Technician",
        photo: m("jack.jpg"),
        alt: "Jack",
        bio: "Brings stability and imagination to every session.",
      },
      {
        name: "Julissa",
        role: "Behavior Technician",
        photo: m("julissa.jpg"),
        alt: "Julissa",
        bio: "Creates a calm, encouraging space where children can grow.",
      },
    ],
  },

  where: {
    title: "Therapy where your child's day happens",
    body: "Skills are taught where real routines happen: at home, alongside teachers at school, and in parks, grocery stores and libraries. Our Chandler clinic adds a structured space to introduce new skills before practicing them everywhere else.",
    office: { label: "Clinic", lines: ["793 N Alma School Rd, Ste D3", "Chandler, AZ 85224"] },
    extra: "Open Monday to Friday, 8:00 AM to 5:00 PM, serving families across the Phoenix metro area.",
  },

  order: ["proofs", "services", "approach", "story", "values", "gallery", "how", "voice", "team", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis is an evidence-based, scientific approach that builds essential life skills and reduces behaviors that limit a child's ability to learn, communicate and navigate everyday life. It helps children communicate wants and needs, build social and play skills, improve attention and learning, grow independence in everyday routines and find safer ways to express big emotions.",
    },
    {
      q: "How does ABA work?",
      a: "ABA breaks skills into smaller, teachable steps and uses positive reinforcement such as praise and preferred activities, consistent practice and data to measure progress. No two treatment plans are the same: your child's program is built around their strengths, needs and goals.",
    },
    {
      q: "Is ABA only for autism?",
      a: "No. ABA is most commonly associated with autism, but it is also effective for children with developmental delays, ADHD, behavioral challenges, communication deficits, social skill deficits and other learning differences.",
    },
    {
      q: "What ages do you serve?",
      a: "We serve toddlers through teens, with programming tailored to each developmental stage and family need.",
    },
    {
      q: "How can we pay for therapy?",
      a: "On your consultation call we walk you through funding options such as insurance, ESA and private pay, so you know where you stand before anything begins.",
    },
    {
      q: "Do you support parents and teachers too?",
      a: "Yes. Our Guided Growth webinars, led by a BCBA, give parents, caregivers and educators practical strategies, and Confidence in Care offers hands-on behavior training for the adults in a child's life.",
    },
    {
      q: "Is there a simple guide to ABA we can share with our child?",
      a: "Yes. Our free Parent & Kid Guide gives a simple, kid-friendly explanation of ABA that you can revisit anytime. Ask us for a copy.",
    },
  ],

  start: {
    title: "Ready to talk?",
    body: "Schedule a consultation call with a clinical provider. We will explain our evaluation process and funding options and help you plan the next steps for your child.",
    formTitle: "Book a consultation",
    formIntro: "Tell us how to reach you and we will set up your call.",
  },

  footer: [
    ["Services", ["1:1 ABA", "Social skills", "Webinars", "Behavior training"]],
    ["About", ["Our story", "Our team", "Events", "Careers"]],
    ["Families", ["FAQ", "Funding options", "Book a consultation", "Contact us"]],
  ],
  copyrightName: "ABA Advantage LLC",
  previewNote: "Every photo, the logo and the BBB badge are from your own website: the festival photos from your events page, the clinic sensory room, your co-founders' photo and the Meet the Team headshots. No placeholder photos are used.",

  socials: [
    { network: "facebook", href: "https://www.facebook.com/abaadvantagellc" },
    { network: "instagram", href: "https://www.instagram.com/abaadvantagellc/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/aba-advantage-llc" },
    { network: "tiktok", href: "https://www.tiktok.com/@abaadvantagellc" },
    { network: "youtube", href: "https://www.youtube.com/@ABAAdvantagellc" },
  ],
  // The detail gives the lone, small BBB seal a readable label beside it on its tile
  badges: [{ name: "BBB Accredited Business", logo: t("badge-bbb.jpg"), detail: "BBB Accredited Business" }],
};

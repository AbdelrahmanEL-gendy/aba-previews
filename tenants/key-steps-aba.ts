import type { Tenant } from "./types";

// Facts read from keystepsaba.com on Dec 12 2026: home, /about, /meet-us, /why-key-steps-aba-therapy,
// /services and its five service pages (center, community, home, occupational therapy, parent training),
// /our-process, /faq, /contact and /join-us (the info@ address is the mailto link on /join-us).
// No insurers are named anywhere on the site, so none are named here.
// Story: /meet-us, "Meet Jackie", paraphrased closely in her own first person. The site gives only her
// first name, Jackie; no surname appears on any page. "Founder" is our label from her line
// "I created Key Steps ABA Therapy".
// Photos: Jackie's headshot (Jackie-photo.webp, /meet-us) and the service-area map (map.webp, /contact) are
// their own. /meet-us says they do not post staff photos for BACB ethics reasons (Code 2.06(e)), and every
// other image on their site is stock, so the hero, approach and five service photos are Unsplash
// placeholders: photo-1585588053728-f8477beb4a8b (hero), photo-1660841813409-af529ef29677 (approach),
// photo-1709301264789-0f8392d72627 (center), photo-1581579746581-3954f2a31e7a (home),
// photo-1672025257782-8de7d6304172 (community), photo-1684459631803-8822c12228c2 (parent training),
// photo-1658786335153-b4035c0e09da (occupational therapy).
// No reviews or family quotes on their site, so no reviews section. Team is left out: Jackie is the only
// person named, and she is in the story.
// Colours: the navy, blue and yellow of their logo dots and wordmark.
// Dec 14 (v2, paedia skin): stock-table.jpg added beside the values list (Unsplash photo-1758598737505-90a3084105ac,
// carried in hero.photos[0], which this skin reads as the values photo). svc-community-54.jpg and svc-ot-54.jpg are
// 5:4 crops of the same placeholders so heads stay in frame. Socials are the three icons in their site footer
// (keystepsaba.com, every page). The Resources link on their live site points at a leftover mybluehost address;
// that page is their About page, so nothing on it is lost here.

const t = (p: string) => `/t/key-steps-aba/${p}`;

export const keyStepsAba: Tenant = {
  slug: "key-steps-aba",
  name: "Key Steps ABA Therapy",
  source: "https://keystepsaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 323, height: 140, alt: "Key Steps ABA Therapy" },
  motif: "plain",
  font: "fraunces",
  theme: {
    brand: "#0f4c6d",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe3f0",
    brandDeep: "#115d9e",
    soft: "#eef5fb",
    accent: "#fac11a",
    accentHover: "#f0b400",
    onAccent: "#12263a",
    accentSoft: "#fff4d1",
    ink: "#12263a",
    ink2: "#46576a",
    line: "#dbe6ef",
    deep: "#0a3550",
    onDeepMuted: "#c3d6e4",
  },

  contact: {
    phone: "(248) 561-0130",
    phoneHref: "tel:+12485610130",
    email: "info@keystepsaba.com",
    address: ["1779 W Big Beaver Rd.", "Troy, MI 48084"],
  },
  primaryAction: "Free consultation",

  nav: [
    { href: "#story", label: "Meet Jackie" },
    { href: "#services", label: "Services" },
    { href: "#how", label: "Our process" },
    { href: "#where", label: "Service area" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    // Echoes their homepage headline, "Empowering exceptional people to take a big leap."
    lead: "Key steps toward",
    highlight: "a big leap",
    sub: "Compassionate, individualized ABA therapy for children throughout Oakland County, at our center in Troy, at home and out in the community.",
    background: {
      src: t("hero.jpg"),
      alt: "A smiling boy in a blue sweater sitting on the floor with a pile of colorful building bricks (placeholder photo)",
      position: "50% 10%",
      mobilePosition: "50% 16%",
    },
    // Read by the paedia skin as the photo beside the values list
    photos: [
      {
        src: t("stock-table.jpg"),
        alt: "A boy drawing with markers at a low table while a woman sits beside him and helps (placeholder photo)",
        position: "64% 50%",
      },
    ],
    finderTitle: "Check if we serve your town",
  },

  areas: [
    { name: "Troy" },
    { name: "Auburn Hills" },
    { name: "Birmingham" },
    { name: "Bloomfield Hills" },
    { name: "Clarkston" },
    { name: "Clawson" },
    { name: "Lake Orion" },
    { name: "Madison Heights" },
    { name: "Oxford" },
    { name: "Pontiac" },
    { name: "Rochester Hills" },
    { name: "Royal Oak" },
    { name: "Sterling Heights" },
    { name: "Utica" },
    { name: "Waterford" },
  ],
  settings: [
    { icon: "users", label: "At our center in Troy" },
    { icon: "home", label: "At home" },
    { icon: "trees", label: "Out in the community" },
    { icon: "video", label: "Parent training in person or by telehealth" },
  ],

  proofs: [
    { icon: "award", label: "Founded by a BCBA and Licensed Behavior Analyst" },
    { icon: "heart", label: "A free first consultation" },
    { icon: "users", label: "Bilingual in English and German" },
    { icon: "pin", label: "Center in Troy, serving Oakland County" },
  ],

  // /meet-us, "Meet Jackie", in her own first person, lightly trimmed
  story: {
    eyebrow: "Meet Jackie",
    title: "A place where everyone feels welcomed",
    paragraphs: [
      "Hi, my name is Jackie, and I am so excited to become a part of your family's journey. I am a BCBA and a Licensed Behavior Analyst with a master's degree in psychology, and I love working with kiddos who need some extra help to flourish by focusing on their unique strengths.",
      "Being a special needs mom myself, I understand the unique challenges parents can face when raising their kids. I have traveled to and lived in many countries around the world, and I deeply value diversity, acceptance, respect, patience, understanding and resilience.",
      "I created Key Steps ABA Therapy to implement my vision of a place in which everyone feels welcomed and appreciated. My priority is to design highly individualized treatment plans based on your and your child's needs, to provide positive learning environments, and to make ABA therapy fun.",
    ],
    photo: {
      src: t("story-jackie.jpg"),
      alt: "Jackie, founder of Key Steps ABA Therapy, smiling in front of a brick wall",
      caption: "Jackie, BCBA and LBA",
      position: "50% 30%",
    },
    signoff: { name: "Jackie", role: "Founder, Key Steps ABA Therapy" },
  },

  // Homepage: "Your Partner for Autism and Behavioral Services" and "What We Do and How We Do It"
  approach: {
    title: "Your partner for autism and behavioral services",
    body: "We listen to you and we hear you. Every treatment plan is written specifically for your child, to help them navigate many different areas of life and build the skills to pursue personal achievement and reach their highest potential.",
    photo: { src: t("approach.jpg"), alt: "A smiling boy standing at the end of a blue tube slide on a playground (placeholder photo)" },
    points: [
      ["Learning through play", "Play is one of the most essential ways kids learn, and we love teaching through play."],
      ["Decreasing challenging behaviors", "We identify what a behavior is for, reduce what keeps it going, and always replace it with a more helpful behavior."],
      ["Increasing meaningful skills", "Children need to learn what to do instead of what not to do when communicating their wants and needs."],
      ["Starting with the ABCs", "Antecedent, behavior, consequence. Knowing what happens right before and right after a behavior tells us why it may be happening."],
    ],
  },

  services: {
    layout: "stack",
    title: "Care in the setting that helps your child most",
    intro: "A BCBA assesses your child, designs the treatment plan and the parent training that goes with it, and adjusts the goals as your child progresses.",
    items: [
      {
        id: "center",
        short: "Center-based ABA",
        title: "Our center in Troy",
        body: "Our spacious center off West Big Beaver Road has individual therapy and group rooms, a conference room for private parent training and an outdoor play area. Your child gets 1:1 ABA therapy, social groups with 1:1 support, and OT and speech services as needed.",
        photo: t("svc-center.jpg"),
        alt: "A boy in a red cap working at a table in a bright classroom with orange walls (placeholder photo)",
      },
      {
        id: "home",
        short: "Home-based ABA",
        title: "Therapy in your home",
        body: "At home we can support every part of your child's day: following daily routines and chores, eating, potty training, dressing and toothbrushing, and learning to play and communicate with siblings, grandparents and cousins.",
        photo: t("svc-home.jpg"),
        alt: "A father kneeling in the hallway of his home while his young son plays on the rug nearby (placeholder photo)",
      },
      {
        id: "community",
        short: "Community-based ABA",
        title: "Skills that carry into your community",
        body: "We help your child and your family navigate challenges outside your home, and carry the skills learned at home into the community: coping and tolerance, safety, play and leisure, self-advocacy and independence.",
        photo: t("svc-community-54.jpg"),
        alt: "A father and his young son walking hand in hand along a leafy park path (placeholder photo)",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training, in person or by telehealth",
        body: "Parent involvement increases the likelihood of your child's success. We work around your schedule and build a training plan from your own insight and your child's history, using Behavior Skill Training for things like reinforcement, prompting and visual schedules.",
        photo: t("svc-parents.jpg"),
        alt: "A smiling father holding his laughing toddler son outdoors (placeholder photo)",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy alongside ABA",
        body: "Individualized occupational therapy that supports your child within the ABA setting: daily living activities, self-regulation, feeding, fine motor skills, strengthening, play skills and visual motor integration.",
        photo: t("svc-ot-54.jpg"),
        alt: "A boy leaning over a table, carefully coloring a picture with a pencil (placeholder photo)",
      },
    ],
  },

  // /why-key-steps-aba-therapy, "The values we stand for"
  values: {
    title: "The values we stand for",
    items: ["Integrity", "Enthusiasm", "Passion", "Reliability", "Empathy", "Encouragement", "Support", "Professionalism", "Inspiration", "Kindness", "Fun", "Collaboration"],
  },

  // /why-key-steps-aba-therapy, word for word
  voice: {
    quote: "We will treasure every minute you trust us to work with your child and your family.",
    name: "Key Steps ABA Therapy",
    role: "Troy, Michigan",
  },

  steps: {
    title: "Our process",
    intro: "We will keep you informed throughout the process, and you can contact us with any questions along the way.",
    items: [
      { title: "Receive a diagnosis", body: "Many insurance providers require an autism diagnosis through an Approved Autism Evaluation Center. Your insurance provider can tell you their requirements." },
      { title: "Reach out to us", body: "Tell us about your child's diagnosis and schedule a free initial consultation." },
      { title: "Insurance", body: "We verify your insurance benefits and request an authorization." },
      { title: "Initial assessment", body: "We schedule an initial assessment and develop an individualized treatment plan." },
      { title: "Ready to learn", body: "Your child starts ABA therapy, and you start parent training." },
    ],
  },

  where: {
    title: "Based in Troy, serving Oakland County",
    body: "Families come to our center in Troy, and we also work in homes and out in the community across Oakland County.",
    office: { label: "Key Steps ABA Therapy center", lines: ["1779 W Big Beaver Rd.", "Troy, MI 48084"] },
    extra: "If we missed your location, let us know and we will verify our services for you and your child.",
    photo: {
      src: t("where-map.jpg"),
      alt: "Map of Oakland County, Michigan with a circle around the Key Steps service area, from Troy and Rochester Hills out to Waterford and Lake Orion",
    },
  },

  order: ["story", "proofs", "services", "approach", "values", "how", "voice", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis (ABA) is an evidence-based therapy that helps children with autism improve communication, behavior, social interaction and daily living skills through individualized treatment plans.",
    },
    {
      q: "Do I need an autism diagnosis before contacting you?",
      a: "No. You are welcome to contact us with questions even if your child has not yet received an autism diagnosis. We can guide you through the next steps and the resources available for your child's situation.",
    },
    {
      q: "Does insurance cover ABA therapy?",
      a: "Many insurance providers cover ABA therapy for children diagnosed with autism. We verify your benefits and request the authorization for you.",
    },
    {
      q: "Do you provide therapy at home?",
      a: "Yes. We offer home-based, center-based and community-based ABA therapy, depending on your child's individualized treatment plan.",
    },
    {
      q: "Do parents take part in therapy?",
      a: "Yes. Parent involvement is one of the most important parts of successful ABA therapy. Our parent training, in person or by telehealth, helps you use effective strategies in everyday routines.",
    },
    {
      q: "What ages do you work with?",
      a: "We work with children at various developmental stages. In your consultation we discuss your child's age and needs and recommend the services that fit your family best.",
    },
    {
      q: "How long does ABA therapy last?",
      a: "It varies for every child, depending on the assessment, developmental goals and progress over time. We review treatment plans regularly so therapy keeps meeting your child's needs.",
    },
    {
      q: "Do you speak German?",
      a: "Yes. We are bilingual in English and German.",
    },
  ],

  start: {
    title: "Schedule a free consultation",
    // Homepage: "Your child just received a diagnosis of Autism Spectrum Disorder (ASD)?"
    body: "Has your child just received an autism diagnosis? You may have countless questions, and it is not always clear where to start. Get in touch and we will help you find the right resources and answers, guide you in the right direction and design an individualized treatment plan for your child.",
    formTitle: "Contact us",
    formIntro: "Tell us a little about your child and we will get back to you.",
  },

  footer: [
    ["Services", ["Center-based ABA", "Home-based ABA", "Community-based ABA", "Parent training", "Occupational therapy"]],
    ["Service area", ["Troy", "Rochester Hills", "Bloomfield Hills", "Birmingham", "Royal Oak", "Auburn Hills"]],
    ["About", ["Meet Jackie", "Why Key Steps", "Our process", "About ABA", "Resources", "FAQ", "Careers", "Contact"]],
  ],
  copyrightName: "Key Steps ABA Therapy",
  socials: [
    { network: "facebook", href: "https://www.facebook.com/keystepsaba" },
    { network: "instagram", href: "https://www.instagram.com/keystepsaba/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/key-steps-aba-therapy" },
  ],
  previewNote: "Jackie's photo and the service-area map are your own. Because you don't post staff or client photos, the hero, approach, service and values photos are Unsplash placeholders, marked in their alt text. The words come from your own pages, and Jackie's story is from Meet Us.",
};

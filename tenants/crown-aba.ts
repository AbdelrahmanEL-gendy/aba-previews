import type { Tenant } from "./types";

// Facts read from crownabatherapy.com on Dec 12 2026: home, /about-us (the founder letter from Ari
// Levine and the Core Values), /services, /faq, /contact-us, /careers, /maryland, /locations and
// /aba-therapy-in-new-hampshire. The homepage and menu name Maryland and New Hampshire, so the
// preview does too; /locations and /contact-us also list Virginia towns and a Sterling, VA address,
// which are left out here (see NOTES.md).
// No team, no family reviews and no gallery: the site names nobody but the founder, and the
// New Hampshire page's "What Families Are Saying" block is empty. The story is the founder letter on
// /about-us, lightly trimmed, with the one line used as the `voice` quote copied exactly.
// Insurers are not listed: the New Hampshire page names Horizon NJ Health and Fidelis Care (New Jersey
// and New York plans), so only their own line "Most major insurances accepted" is used.
// Photos: every image on their site is stock (cut-outs inside brand shapes, blog covers with the logo
// on them, a tinted WhatsApp background), so every photo here is an Unsplash placeholder, labelled
// in its alt text and in previewNote. Unsplash IDs (short / image): hero ZToiambLRzU
// (photo-1650420600515-7b5dd9e6e83d, mirrored), approach 0W44oVOUf4g (photo-1583938001302-501eb68d92cf),
// story r3nFzBF1eUE (photo-1702936102073-ef9e954f23a9), in-home wFi42WQI3FU
// (photo-1665389666639-31611a09bcb3), school ycuGtOTAtuU (photo-1780844824578-d0b1a5b4b329), daycare
// bpyZPBzn9cQ (photo-1786290595171-fbbcb3b01ae1), parents T6pS-Dr8ams (photo-1758687126227-48c2fa04b653),
// communication 3Xa4JziXxa0 (photo-1759678444821-565ff103465c), daily living Rx3hQk-d6F8
// (photo-1651146494264-1b3a54f71175).
// Logo: their own Crown-Logo-01-scaled.png (transparent, trimmed). Colours are theirs: #2e4ca0 blue
// (logo wordmark and site CSS), #00aa8c teal (the child in the logo) and #ebc257 crown yellow.

const t = (p: string) => `/t/crown-aba/${p}`;

export const crownAba: Tenant = {
  slug: "crown-aba",
  name: "Crown ABA Therapy",
  source: "https://crownabatherapy.com",
  readOn: "Dec 12 2026",

  // Blue and teal lettering: usable on light backgrounds only
  logo: { src: t("logo.png"), width: 1000, height: 403, alt: "Crown ABA Therapy" },
  motif: "plain",
  font: "fredoka",
  theme: {
    brand: "#2e4ca0",
    onBrand: "#ffffff",
    onBrandMuted: "#d9e1f7",
    brandDeep: "#2e4ca0",
    soft: "#eef2fb",
    accent: "#ebc257",
    accentHover: "#dfb244",
    onAccent: "#1b2650",
    accentSoft: "#e6f6f2",
    ink: "#1c2340",
    ink2: "#4b5370",
    line: "#dbe2f2",
    deep: "#1c2b5e",
    onDeepMuted: "#c3cdec",
  },

  contact: {
    phone: "410-995-8388",
    phoneHref: "tel:+14109958388",
    email: "info@crownaba.com",
    address: ["12530 Fairwood Parkway Suite 102", "Bowie, MD 20720"],
  },
  primaryAction: "Schedule a consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our founder" },
    { href: "#how", label: "How it works" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQs" },
  ],

  hero: {
    layout: "full",
    // Their homepage tagline: "Where therapy is a royal experience"
    lead: "Where therapy is a",
    highlight: "royal experience",
    sub: "In-home ABA therapy for children with autism across Maryland and New Hampshire, with support at school and daycare too. Let's help your child reach their crowning moments.",
    background: {
      src: t("hero-puzzle.jpg"),
      alt: "A young boy at a kitchen table working on a puzzle and looking up (placeholder photo)",
      position: "70% 40%",
      mobilePosition: "65% 35%",
    },
    finderTitle: "Find in-home ABA near you",
  },

  areas: [
    { name: "Prince George's County" },
    { name: "Anne Arundel County" },
    { name: "Montgomery County" },
    { name: "Howard County" },
    { name: "Baltimore County" },
    { name: "Frederick County" },
    { name: "Nashua, NH" },
    { name: "Concord, NH" },
    { name: "Manchester, NH" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "users", label: "At daycare" },
  ],

  proofs: [
    { icon: "home", label: "In-home ABA across Maryland and New Hampshire" },
    { icon: "shield", label: "Most major insurances accepted" },
    { icon: "award", label: "Every plan written by a BCBA after a detailed assessment" },
    { icon: "heart", label: "Parent training as part of your child's therapy" },
  ],

  services: {
    title: "Therapy tailored to your child's needs",
    intro: "We're all about helping your child shine, not just in therapy but in everyday moments too: at home, in the classroom and at daycare.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "in-home",
        short: "In-home ABA therapy",
        title: "In-home ABA therapy",
        body: "We bring therapy to your home, where your child feels most safe and comfortable. No long drives or missed appointments, just consistent care that works around your family's schedule.",
        photo: t("svc-home.jpg"),
        alt: "A boy kneeling on a living room carpet, fitting puzzle pieces into a box (placeholder photo)",
      },
      {
        id: "school",
        short: "In-school ABA therapy",
        title: "In-school ABA therapy",
        body: "Support designed to fit into the school day, so your child can do well in the classroom, build meaningful relationships and develop essential life skills.",
        photo: t("svc-school.jpg"),
        alt: "Two young students in glasses drawing together at a classroom desk (placeholder photo)",
      },
      {
        id: "daycare",
        short: "Daycare-based ABA",
        title: "ABA therapy at daycare",
        body: "For children enrolled in approved daycare or early learning programs, we can provide ABA therapy right where your child already spends the day, when appropriate.",
        photo: t("svc-daycare.jpg"),
        alt: "Preschool children sitting on the floor, one girl raising her hand (placeholder photo)",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training, step by step",
        body: "Our BCBAs meet with you regularly to walk through strategies you can use at home, at the grocery store or during a tough bedtime routine, so you can support your child's growth with confidence.",
        photo: t("svc-parents.jpg"),
        alt: "A father, mother and son building with colorful toy blocks on the floor (placeholder photo)",
      },
      {
        id: "communication",
        short: "Communication and social skills",
        title: "Communication and social skills",
        body: "Your child learns to ask questions, express their needs and hold a conversation, and practices turn-taking, eye contact and reading social cues. More connections, less frustration.",
        photo: t("svc-communication.jpg"),
        alt: "A child's hands beside a wooden alphabet puzzle and colorful letters on a carpet (placeholder photo)",
      },
      {
        id: "daily-living",
        short: "Daily living skills",
        title: "Daily living skills",
        body: "From brushing teeth to getting dressed, kids take charge of their routine, building the independence and confidence that carry into school, home and beyond.",
        photo: t("svc-daily-living.jpg"),
        alt: "An older boy helping a younger boy brush his teeth (placeholder photo)",
      },
    ],
  },

  approach: {
    title: "Support that's effective and enjoyable",
    body: "Our philosophy is rooted in positivity and engagement. We make sure your child enjoys their time with us while making meaningful strides forward, breaking big skills into small, manageable steps.",
    photo: {
      src: t("approach-puzzle.jpg"),
      alt: "A child's hands fitting together the pieces of a colorful animal puzzle (placeholder photo)",
    },
    points: [
      ["Personalized therapy", "Every child is wonderfully unique, so we dive deep to understand what motivates your child and how they learn best, then tailor each session to fit."],
      ["Passionate therapists", "Our certified BCBAs and RBTs are committed to the highest standards of care and dedicated to helping every child learn, grow and thrive."],
      ["Play-based learning", "Games, interactive tasks and hands-on activities keep your child motivated, so therapy is something they look forward to."],
      ["Regular monitoring", "If your child excels in one area, we shift the focus to keep momentum. If they're struggling, we adjust strategies to give more support."],
    ],
  },

  story: {
    eyebrow: "From our founder",
    title: "Dear parents",
    paragraphs: [
      "When you join Crown ABA, you're not just signing up for therapy. You're gaining a team that genuinely cares about your child and your family.",
      "Our support doesn't stop when a session ends. We're here to answer questions, talk things through and help you apply what your child is learning in real life. Your insight matters, and we value working closely with you every step of the way.",
      "Our focus is on providing thoughtful, high-quality ABA therapy while building strong relationships with the families we serve. We're grateful for the trust you place in us and look forward to partnering with you on your child's journey.",
    ],
    photo: {
      src: t("story-shoulders.jpg"),
      alt: "A smiling boy riding on his father's shoulders (placeholder photo)",
      position: "center 30%",
    },
    signoff: { name: "Ari Levine", role: "Founder, Crown ABA" },
  },

  steps: {
    title: "How it works",
    intro: "Each step of the journey is carefully mapped out, so your child doesn't just learn, they thrive.",
    items: [
      { title: "A personal assessment", body: "A BCBA meets your child, talks with you about your goals and routines, and completes a detailed assessment." },
      { title: "Tailored goals for success", body: "With a clear picture of where your child is and where they need to go, we set focused, achievable goals." },
      { title: "Engaging, play-based therapy", body: "From sensory activities to interactive games, sessions are designed to hold your child's interest while they make real progress." },
      { title: "Monitoring and adjusting", body: "We track your child's progress throughout and adjust their goals as needed to keep them on track." },
    ],
  },

  values: {
    title: "Our core values",
    items: ["Personalized care", "Engagement and fun", "Regular monitoring", "Expert team", "Family partnership"],
  },

  where: {
    title: "In-home ABA across Maryland and New Hampshire",
    body: "Sessions happen in your living room, your kitchen or your backyard, wherever your child learns best. We also work with children at school and in approved daycare programs.",
    office: {
      label: "Maryland office",
      lines: ["12530 Fairwood Parkway Suite 102", "Bowie, MD 20720"],
    },
    extra: "Our New Hampshire office is at 20 Foundry St, Concord, NH 03301, (603) 686-7600, serving Nashua, Concord, Manchester, Salem and nearby communities. In Maryland we also serve Carroll, Charles, Dorchester, Garrett, Harford, Somerset, St. Mary's, Washington and Worcester counties.",
  },

  voice: {
    quote: "We believe the best progress happens when parents and clinicians work together.",
    name: "Ari Levine",
    role: "Founder, Crown ABA",
  },

  order: ["proofs", "services", "story", "approach", "how", "values", "where", "voice", "faq", "start"],

  faqs: [
    {
      q: "How do I know if ABA therapy is right for my child?",
      a: "ABA therapy is an excellent choice if your child struggles with communication, social skills or behaviors. It's tailored to their unique needs and designed to encourage positive, lasting change. Our team can help you decide if it's the right fit.",
    },
    {
      q: "What does a typical ABA session look like?",
      a: "Sessions are dynamic and engaging, ranging from structured tasks to play-based learning, all designed around your child's goals. Sessions usually run two to four hours, broken into smaller activities so your child stays engaged instead of worn out.",
    },
    {
      q: "What happens during the first assessment?",
      a: "A BCBA visits your home, observes your child in their natural setting, and asks about your daily routines and top concerns. From there, they draft a starting plan built around real goals.",
    },
    {
      q: "How many hours per week are recommended?",
      a: "It depends on your child's needs. Typically, therapy ranges from 10 to 40 hours per week, and a BCBA will assess and design a plan with the right amount of therapy.",
    },
    {
      q: "Who will be working with my child?",
      a: "Our team is made up of certified BCBAs and RBTs. A BCBA creates your child's individualized plan and checks progress regularly, and trained RBTs carry out the sessions. We aim for consistency, since familiar faces help children feel steady and secure.",
    },
    {
      q: "Is ABA therapy covered by insurance?",
      a: "We accept most major insurances, and in most cases ABA is covered by Medicaid too. Our billing team checks your benefits before your first session, so you know what to expect ahead of time.",
    },
    {
      q: "What age should my child start ABA?",
      a: "Many families begin between ages two and six, though children of any age can benefit. Starting early gives kids more time to build a strong foundation, but it's never too late to see gains.",
    },
    {
      q: "How long does it take to see results?",
      a: "It depends on your child's needs and goals. Some children show progress within months while others take longer. We focus on consistent, steady improvement through ongoing assessment and adjustment.",
    },
  ],

  start: {
    title: "Start their journey today",
    body: "With the right support, there's no limit to what your child can achieve. Whether it's communication, daily routines or social skills, we're here to help.",
    formTitle: "Schedule a consultation",
    formIntro: "Leave your details and our team will reach out to talk through next steps and your insurance options.",
  },

  footer: [
    ["Services", ["In-home ABA therapy", "In-school ABA therapy", "Daycare ABA", "Parent training"]],
    ["Locations", ["Maryland", "New Hampshire"]],
    ["About", ["About us", "Resources", "Join our team", "FAQs", "Contact us"]],
  ],
  copyrightName: "Crown ABA Therapy",
  previewNote: "Every photo here is an Unsplash placeholder (the hero, the founder letter photo, the approach photo and the six service photos), because the images on your current site are stock. The logo, the words, Ari's letter and the FAQs come from your own pages.",
};

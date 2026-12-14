import type { Tenant } from "./types";

// Facts read from crownabatherapy.com on Dec 12 2026: home, /about-us (the founder letter from Ari
// Levine and the Core Values), /services, /faq, /contact-us, /careers, /maryland, /locations and
// /aba-therapy-in-new-hampshire. The homepage and menu name Maryland and New Hampshire, so the
// preview does too; /locations and /contact-us also list Virginia towns and a Sterling, VA address,
// which are left out here (see NOTES.md).
// No team, no family reviews and no gallery: the site names nobody but the founder, and the
// New Hampshire page's "What Families Are Saying" block is empty. The story is the founder letter on
// /about-us, lightly trimmed, with the one line used as the `voice` quote copied exactly.
// Insurers (Dec 14 v2): the homepage insurer logo row shows Aetna, UnitedHealthcare Community Plan, Fidelis Care,
// Horizon NJ Health, Wellpoint and Medicaid (crownabatherapy.com, logos harvested into ins-*.png). All six are
// listed because their homepage shows all six, even though Fidelis (NY) and Horizon NJ Health (NJ) look carried over.
// Socials: Facebook, Instagram and LinkedIn icons in the site footer.
// Photos: every image on their site is stock (cut-outs inside brand shapes, blog covers with the logo
// on them, a tinted WhatsApp background), so every photo here is an Unsplash placeholder, labelled
// in its alt text and in previewNote. Unsplash IDs (short / image): hero ZToiambLRzU
// (photo-1650420600515-7b5dd9e6e83d, mirrored), approach 0W44oVOUf4g (photo-1583938001302-501eb68d92cf),
// story r3nFzBF1eUE (photo-1702936102073-ef9e954f23a9), in-home wFi42WQI3FU
// (photo-1665389666639-31611a09bcb3), school ycuGtOTAtuU (photo-1780844824578-d0b1a5b4b329), daycare
// bpyZPBzn9cQ (photo-1786290595171-fbbcb3b01ae1), parents T6pS-Dr8ams (photo-1758687126227-48c2fa04b653),
// communication 3Xa4JziXxa0 (photo-1759678444821-565ff103465c), daily living Rx3hQk-d6F8
// (photo-1651146494264-1b3a54f71175).
// Dec 14 (v2, paedia skin): stock-hands.jpg (Unsplash photo-1495900593237-22dc861b231d) is cropped below the
// boy's face into svc-inhome-hands.jpg for the in-home card; the old in-home photo (svc-home.jpg, a boy at a puzzle)
// moves beside the values list as values-puzzle.jpg, cropped above the adult hand. svc-parents-54 and
// svc-daily-living-54 are 5:4 crops so every face stays in frame. Core values carry their own lines from /about-us.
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
      mobilePosition: "47% 30%",
    },
    // Read by the paedia skin as the photo beside the values list
    photos: [
      {
        src: t("values-puzzle.jpg"),
        alt: "A boy kneeling on a living room carpet, fitting puzzle pieces into a box (placeholder photo)",
        position: "50% 0%",
      },
    ],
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
        photo: t("svc-inhome-hands.jpg"),
        alt: "A boy's hands holding small colorful building blocks as he sits on a sofa at home (placeholder photo)",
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
        photo: t("svc-parents-54.jpg"),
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
        photo: t("svc-daily-living-54.jpg"),
        alt: "An older boy helping a younger boy brush his teeth (placeholder photo)",
      },
    ],
  },

  approach: {
    title: "Support that's effective and enjoyable",
    // Homepage: "What Is ABA?", the eight skill areas and "Why Choose Crown ABA"
    body: "ABA breaks big skills into small, manageable steps, and we customize it to fit your child. Together we work on daily living, communication, behavior, sensory integration, social skills, executive function, emotional regulation and confidence, in sessions your child enjoys.",
    photo: {
      src: t("approach-puzzle.jpg"),
      alt: "A child's hands fitting together the pieces of a colorful animal puzzle (placeholder photo)",
    },
    points: [
      ["Personalized therapy", "Every child is wonderfully unique, and their therapy should be too, so we create sessions tailored just for them."],
      ["Passionate therapists", "Our therapists don't just show up, they show heart. They're committed to the highest standards of care and to helping every child learn, grow and thrive."],
      ["Play-based learning", "Learning should be fun. Engaging activities and creative approaches make therapy something your child can look forward to."],
      ["Parent training", "Our parent training brings you right into the care team, step by step, so you can confidently support your child's growth and celebrate their success."],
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
    // /about-us "Our Core Values", each with its own line
    items: [
      "Personalized care: When we say personalized therapy, we mean it. We dive deep to understand what motivates your child and how they learn best.",
      "Engagement and fun: Therapy should never feel like a chore. Play-based learning and creative strategies keep sessions enjoyable and your child motivated and excited to learn.",
      "Regular monitoring: If your child excels in one area, we shift the focus to keep momentum. If they're struggling, we adjust strategies to give more support.",
      "Expert team: Our certified BCBAs and RBTs are passionate about helping your child succeed, using proven ABA methods so each step is effective, positive and lasting.",
      "Family partnership: We work closely with families, so your child's therapy is personalized, effective and part of everyday life.",
    ],
  },

  where: {
    title: "In-home ABA across Maryland and New Hampshire",
    body: "Sessions happen in your living room, your kitchen or your backyard, wherever your child learns best. We also work with children at school and in approved daycare programs.",
    office: {
      label: "Our offices",
      lines: ["Maryland: 12530 Fairwood Parkway Suite 102, Bowie, MD 20720", "New Hampshire: 20 Foundry St, Concord, NH 03301, (603) 686-7600"],
    },
    extra: "In Maryland we also serve Carroll, Charles, Dorchester, Garrett, Harford, Somerset, St. Mary's, Washington and Worcester counties. In New Hampshire we also serve Salem and nearby communities.",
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
  insurance: {
    title: "Insurance we accept",
    intro: "Most major insurances accepted, and in most cases ABA is covered by Medicaid too. Our billing team checks your benefits before your first session, so you know what to expect.",
    items: [
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "UnitedHealthcare Community Plan", logo: t("ins-uhc-community-plan.png") },
      { name: "Wellpoint", logo: t("ins-wellpoint.png") },
      { name: "Medicaid", logo: t("ins-medicaid.png") },
      { name: "Horizon NJ Health", logo: t("ins-horizon-nj-health.png") },
      { name: "Fidelis Care", logo: t("ins-fidelis-care.png") },
    ],
  },
  socials: [
    { network: "facebook", href: "https://www.facebook.com/profile.php?id=61573020854506" },
    { network: "instagram", href: "https://www.instagram.com/crownaba/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/crown-aba" },
  ],
  previewNote: "Every photo here is an Unsplash placeholder (the hero, the founder letter photo, the approach photo, the values photo and the six service photos), because the images on your current site are stock. The logo, the insurer logos, the words, Ari's letter and the FAQs come from your own pages.",
};

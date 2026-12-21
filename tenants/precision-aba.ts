import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from precisionaba.com (Wix), the Naperville, Illinois practice's own site: home,
// /about, /our-approach, /meet-the-team, /clinic-tour, /services, /faqs, /contact-us,
// /professional-training-consultation and the three How We Help pages. Every fact and photo is logged with
// its page URL in aba-previews-src/precision-aba/NOTES.md.
// Photos: the clinic photos (Clinic Tour and About pages), the team group photo and every headshot (Meet the
// Team, plus Brigid's homepage portrait) are their own. The four service photos are the stock images their
// Services page already uses. Insurer logos are the four in their homepage "In Network With" strip.
// The site publishes no reviews and links no social profiles, so neither appears here.
// The expansion next door was not found on their site; it is left out (see NOTES).
// Logo: their own transparent kite logo, trimmed. Colours: the logo's deep plum and teal.

const t = (p: string) => `/t/precision-aba/${p}`;

export const precisionAba: Tenant = {
  slug: "precision-aba",
  name: "Precision ABA",
  source: "https://www.precisionaba.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 700, height: 619, alt: "Precision ABA" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#4a1a4d",
    onBrand: "#ffffff",
    onBrandMuted: "#e6d3e8",
    brandDeep: "#5b2460",
    soft: "#f4eef5",
    accent: "#34b3b3",
    accentHover: "#2aa3a3",
    onAccent: "#08292b",
    accentSoft: "#e2f4f4",
    ink: "#1f1622",
    ink2: "#55505a",
    line: "#e6dde8",
    deep: "#2b0f2e",
    onDeepMuted: "#d2bdd5",
  },

  contact: {
    phone: "(331) 303-8600",
    phoneHref: "tel:+13313038600",
    email: "info@precisionaba.com",
    address: ["1813 N. Mill Street, Suite A", "Naperville, IL 60563"],
  },
  primaryAction: "Schedule a connecting call",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Team" },
    { href: "#gallery", label: "Clinic tour" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    lead: "ABA that grows",
    highlight: "with your child",
    sub: "Now enrolling autistic children and adolescents ages 3 to 18 in Naperville. From foundational learning and communication to more complex social, emotional, executive functioning and independence goals.",
    background: {
      src: t("clinic-room.jpg"),
      alt: "A Precision ABA therapy room with teal chairs, white tables and a plum and teal geometric wall",
      position: "center",
      aspect: "4 / 3",
    },
    finderTitle: "Our Naperville clinic",
  },

  areas: [{ name: "Naperville" }],
  settings: [
    { icon: "pin", label: "At our Naperville clinic" },
    { icon: "clock", label: "Full-time, part-time or after school" },
    { icon: "school", label: "Alongside your child's school team" },
  ],

  proofs: [
    { icon: "users", label: "Individualized from the start" },
    { icon: "sparkles", label: "Built for learning that lasts" },
    { icon: "heart", label: "Neuro-affirming by design" },
    { icon: "award", label: "Clinical expertise that goes deeper" },
  ],

  approach: {
    title: "Why Precision",
    body: "We build goals, teaching and programming around each learner, rather than fitting children into a predetermined model.",
    photo: {
      src: t("team-group.jpg"),
      alt: "The Precision ABA team standing together under a covered entrance",
    },
    points: [
      ["Foundation learning", "Communication, learning readiness, play, daily living skills, expressing wants and needs and following routines: the skills that help children learn and take part more independently."],
      ["An expanding world", "Friendships, flexibility, compromise, reading social and emotional cues, communicating in harder moments, sustained attention and multi-step routines, as demands start to grow."],
      ["More complex skills", "Self-management, emotional regulation, nuanced relationships, problem-solving, planning and organizing, and advocating for accommodations, toward greater independence."],
    ],
  },

  services: {
    title: "Our services",
    intro: "Individualized support for autistic children and adolescents ages 3 to 18, designed around each learner's goals and your family's needs.",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "ABA therapy",
        body: "Programs for communication, learning, social-emotional skills, executive functioning and independence, measured with Precision Teaching. Full-time, part-time and after-school options.",
        photo: t("svc-aba.jpg"),
        alt: "A therapist and a teenage boy working through a binder together at a table",
      },
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Social Flyers (ages 5 to 9, Tuesdays 4 to 5 PM) and The Solution Squad (ages 7 to 13, Wednesdays 5 to 6 PM). Rolling enrollment, registration required.",
        photo: t("svc-social.jpg"),
        alt: "A group of children leaning over a table, drawing and writing together",
      },
      {
        id: "parents",
        short: "Parent support",
        title: "Parent support",
        body: "Practical coaching to understand behavior, carry new skills into home life and work through challenges. Parents should get to be parents.",
        photo: t("svc-parent.jpg"),
        alt: "Two parents and their young daughter on a sofa talking with a clinician",
      },
      {
        id: "school",
        short: "School collaboration",
        title: "School collaboration",
        body: "With your permission, we work with teachers and school teams to share strategies, solve barriers and help skills carry across settings.",
        photo: t("svc-school.jpg"),
        alt: "Parents, teachers and a clinician meeting around a round table",
      },
    ],
  },

  steps: {
    title: "What happens next",
    intro: "Finding the right support starts with a conversation. You don't need to have it all figured out before you reach out.",
    items: [
      { title: "Start with a conversation", body: "Schedule a phone call with Kelsey, our Director of Operations. She'll learn what brings you to Precision, your scheduling needs, and answer your first questions." },
      { title: "Meet with us", body: "If Precision seems like a good fit, we'll set up a Goodness of Fit meeting to learn about your child and family, and for you to learn about our approach." },
      { title: "Begin intake", body: "We guide you through insurance verification, intake paperwork, assessment and planning for services." },
    ],
  },

  where: {
    title: "Visit our Naperville clinic",
    body: "Precision ABA is independently owned and clinician-led, serving families from our clinic on North Mill Street in Naperville since 2015.",
    office: {
      label: "Precision ABA",
      lines: ["1813 N. Mill Street, Suite A", "Naperville, IL 60563"],
    },
    photo: {
      src: t("tour-open-space.jpg"),
      alt: "The open workspace at Precision ABA with tables, bookshelves and a teal feature wall",
    },
  },

  story: {
    eyebrow: "Our founder",
    title: "Clinician-owned. Rooted in experience.",
    paragraphs: [
      "Precision ABA is personal to me. I grew up as the older sister of an autistic brother, in a family where supporting people with disabilities was part of everyday life. I sat in therapy waiting rooms, lived the hard days and celebrated the wins. Long before I knew what a behavior analyst was, I knew how much the right support can matter.",
      "I really like figuring out how people learn. When I found behavior analysis and Precision Teaching nearly two decades ago, I fell in love with the science of it: getting incredibly precise about what we teach, paying close attention to the data, and changing what we do until a learner is successful.",
      "I built the kind of practice I believed families deserved. Thoughtful, individualized, ambitious about learning and deeply respectful of the people we serve, with high expectations for learning that still respect autonomy and the fact that a good life doesn't look the same for everyone.",
      "Precision is still independently owned by me, and I still serve as Clinical Director. I'm still learning, still teaching, and still directly involved in making sure Precision keeps getting better at what we do.",
    ],
    photo: {
      src: t("story-brigid.jpg"),
      alt: "Brigid McCormick, founder of Precision ABA, smiling at a desk",
      caption: "Brigid McCormick, founder",
      position: "50% 30%",
    },
    signoff: { name: "Brigid McCormick, MA, BCBA, LBA", role: "Founder and Clinical Director" },
  },

  voice: {
    quote: "Humans first. Precision Teachers second. Behavior Analysts third.",
    name: "Precision ABA",
    role: "Our approach",
  },

  values: {
    title: "What we value",
    items: ["Community", "Authentic connection", "Growth"],
  },

  team: {
    title: "The people behind Precision",
    intro: "A team with different strengths and a shared commitment to learning, thoughtful clinical practice and doing right by the children and families we support.",
    people: [
      { name: "Brigid McCormick, MA, BCBA, LBA", role: "Founder and Clinical Director", photo: t("team/brigid.jpg"), alt: "Brigid McCormick", bio: "Founded Precision in 2015 and The Institute for Clinical Excellence. Serves on the Illinois Behavior Analyst Licensing and Disciplinary Board and is a past President of the Illinois Association for Behavior Analysis." },
      { name: "Kevin Schneider, MA, BCBA", role: "Business Manager and Behavior Analyst", photo: t("team/kevin.jpg"), alt: "Kevin Schneider", bio: "Holds an MA in Applied Behavior Analysis from The Chicago School and lives for data analysis." },
      { name: "Kelsey Lund, MS", role: "Director of Operations", photo: t("team/kelsey.jpg"), alt: "Kelsey Lund", bio: "Part of the team since 2017, and the first person you'll talk to when you call." },
      { name: "Ennis Hajyousif, MSHA", role: "Practice Manager", photo: t("team/ennis.jpg"), alt: "Ennis Hajyousif", bio: "Started as a Registered Behavior Technician and now keeps the clinic running smoothly so clinicians can focus on kids." },
      { name: "Desiree Marsden, MS, BCBA, LBA", role: "Behavior Analyst", photo: t("team/desiree.jpg"), alt: "Desiree Marsden", bio: "With Precision since 2018, fostering a space where learners can be their authentic selves and self-advocacy is promoted." },
      { name: "Kelly Russell, M.Ed., BCBA, LBA", role: "Behavior Analyst", photo: t("team/kelly.jpg"), alt: "Kelly Russell", bio: "Over ten years in special education and therapeutic schools, blending instructional practice with behavior science." },
      { name: "Paige Tuominen, MA, BCBA, LBA", role: "Program Manager", photo: t("team/paige.jpg"), alt: "Paige Tuominen", bio: "With Precision since 2023, passionate about Precision Teaching and data-based decision making." },
    ],
  },

  gallery: {
    eyebrow: "Clinic tour",
    title: "A space built for learning",
    intro: "Calm rooms, bright work spaces and our values on the wall. A look inside our Naperville clinic.",
    items: [
      { src: t("hero-values-wall.jpg"), alt: "A meeting room wall painted with the words Authenticity, Growth and Community", caption: "Our values, on the wall" },
      { src: t("tour-sensory.jpg"), alt: "A room with a teal play tent, a purple rug and a bean bag", caption: "A quiet corner to reset" },
      { src: t("tour-calm-room.jpg"), alt: "A room with a large inflatable seat, a hanging sensory swing frame and wall art", caption: "Sensory room" },
      { src: t("tour-workstation.jpg"), alt: "A small table with art supplies in front of a purple wall", caption: "Work stations", position: "50% 60%" },
      { src: t("tour-mural.jpg"), alt: "A wall mural with the Precision ABA name and kite logo on a field of painted brush strokes", caption: "Welcome to Precision", position: "50% 35%" },
    ],
  },

  order: ["proofs", "approach", "services", "where", "how", "team", "story", "voice", "gallery", "faq", "start"],

  faqs: [
    {
      q: "What ages do you work with?",
      a: "We work with autistic children and adolescents ages 3 to 18, from foundational learning through increasingly complex skills.",
    },
    {
      q: "What is Precision Teaching?",
      a: "A system for measuring learning and using that information to make better teaching decisions. We define skills clearly, measure performance often, and look at accuracy, fluency, effort and whether learning lasts. When progress stalls, we change the teaching rather than practicing the same way.",
    },
    {
      q: "What does neuro-affirming ABA mean at Precision?",
      a: "Autism is part of who a person is, not something therapy tries to eliminate. We respect each learner's communication, sensory needs, autonomy and individuality while building skills that make life easier or more meaningful to them. Success is never measured by how closely a child looks like their peers.",
    },
    {
      q: "What does assent-based therapy look like?",
      a: "We pay close attention to whether a learner is willing to take part, in words or through body language and engagement. When a learner says no, we respect it and get curious about why, then change our approach so learning happens without compliance or coercion.",
    },
    {
      q: "How many hours of therapy will my child need?",
      a: "There is no one standard schedule. Some learners benefit from full-time ABA, others come part-time or after school. Recommendations, including hours, are based on your child and their needs.",
    },
    {
      q: "Which insurance do you take?",
      a: "We are in network with Blue Cross and Blue Shield, Aetna, Cigna and Healthlink, and we also serve families with out-of-network benefits. We accept the Illinois HCBS Waiver for Children and school contracts, and private pay by cash, check or any major credit card.",
    },
    {
      q: "What is a BCBA?",
      a: "A Board Certified Behavior Analyst is a graduate-level professional certified in behavior analysis. At Precision, BCBAs oversee each learner's programming, analyze progress, make treatment decisions, and train and supervise the therapy team.",
    },
  ],

  start: {
    title: "Think Precision might be a good fit?",
    body: "Tell us a little about your child and what you're looking for, and we'll help you work out whether Precision ABA is the right place.",
    formTitle: "Start with a conversation",
    formIntro: "Leave your details and Kelsey, our Director of Operations, will reach out to schedule a call.",
  },

  footer: [
    ["Services", ["ABA therapy", "Social skills groups", "Parent support", "School collaboration"]],
    ["About", ["Our approach", "Meet the team", "Clinic tour", "Professional training"]],
    ["Families", ["Insurance and funding", "FAQs", "Parent newsletter", "Contact us"]],
  ],
  copyrightName: "Precision ABA",

  insurance: {
    title: "In network with",
    intro: "We are in network with several commercial plans in Illinois, and also serve families with out-of-network benefits.",
    items: [
      { name: "Blue Cross and Blue Shield", logo: t("ins-bcbs.png") },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Cigna Healthcare", logo: t("ins-cigna.png") },
      { name: "Healthlink", logo: t("ins-healthlink.png") },
    ],
    note: "We also accept the Illinois HCBS Waiver for Children and school contracts, and work with private-pay families by cash, check or any major credit card.",
  },
  previewNote: "Your clinic, team and founder photos and the logo are from your own website. The four service photos are the stock images your Services page already uses.",
};

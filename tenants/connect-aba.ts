import type { Tenant } from "./types";

// Facts read from connectabaandtherapy.com on Dec 12 2026: home, /aba, /physical-therapy,
// /speech-therapy, /occupational-therapy, /multimedia-psychosocial-groups, /dbt-groups, /contact,
// /intake-form (an embedded form), /blog and the blog posts in their sitemap. The menu's "Copay" item
// links out to a Cardknox payment page. The site has no About, team, insurance or FAQ page and no
// reviews, so `team`, `story` and `reviews` are left out. Insurers are the three logos under "We
// proudly accept" (Aetna, Cigna, Horizon Blue Cross Blue Shield).
// The hero line is our own wording, built on their name and their homepage close ("building bridges to
// a brighter future, one connection at a time"). The getting-started steps are assembled from what
// the site says (contact, intake form, assessment, individualized plan, parents involved).
// Photos: the hero, both insets and five service photos come from one professional shoot on their
// site (photographer "carley_storm", shot March 23 2022 in a sensory gym, filenames such as
// POPS_storm_2022-9484.jpg). The site uses them on its homepage slider and every service page, but
// nothing confirms the gym is their Nutley space, so no caption or alt text names a place.
// Physical-therapy photo is cropped to drop a staff member in leggings (imagery rule).
// The DBT card is an Unsplash placeholder (dAklQTLN3P0): DBT groups are for older children and
// teens, and the site's only DBT image is the same little girl used elsewhere.
// Skipped: the WhatsApp photo (a street bubble show outside a stone building, nothing ties it to
// Connect), the Unsplash/Pixabay/Shutterstock images already on their site, and blog photos.
// Logo: their Connect-ABA_Logo-Final.png (transparent, only 362 x 105). Purple #6f4792 is their
// link colour; the coral comes from the logo's smile.

const t = (p: string) => `/t/connect-aba/${p}`;

export const connectAba: Tenant = {
  slug: "connect-aba",
  name: "Connect ABA + Therapy",
  source: "https://www.connectabaandtherapy.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 362, height: 105, alt: "Connect ABA + Therapy" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#6f4792",
    onBrand: "#ffffff",
    onBrandMuted: "#e6daf2",
    brandDeep: "#5c3a7c",
    soft: "#f5f0fa",
    accent: "#eb9d88",
    accentHover: "#e48b73",
    onAccent: "#2a1d3d",
    accentSoft: "#fdf0ec",
    ink: "#221a2e",
    ink2: "#554a63",
    line: "#e6def0",
    deep: "#2e1f45",
    onDeepMuted: "#cfc0e2",
  },

  contact: {
    phone: "973-667-5437",
    phoneHref: "tel:+19736675437",
    email: "info@ConnectABAandTherapy.com",
    address: ["378 Franklin Ave", "Nutley, NJ 07110"],
  },
  primaryAction: "Schedule a consultation",

  nav: [
    { href: "#services", label: "Therapies" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Visit us" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "stage",
    lead: "ABA and therapy,",
    highlight: "all connected",
    sub: "ABA, physical, occupational and speech therapy, plus DBT and psychosocial groups, for children, adolescents and their families in Nutley, New Jersey.",
    background: {
      src: t("hero-gym.jpg"),
      alt: "Therapists and children in a sensory gym with therapy balls, bean bags, swings and soft mats",
      position: "50% 58%",
    },
    photos: [
      { src: t("inset-swing.jpg"), alt: "A smiling boy peeking out of a stretchy therapy swing", position: "62% 40%" },
      { src: t("inset-light-board.jpg"), alt: "A little girl pressing colored pegs into a glowing peg wall", position: "45% 40%" },
    ],
    finderTitle: "Care at Connect",
  },

  areas: [{ name: "Nutley, NJ" }],
  // Shown as "In Nutley, NJ, therapy is available:" so the list is the therapies themselves
  settings: [
    { icon: "heart", label: "ABA" },
    { icon: "sparkles", label: "Speech therapy" },
    { icon: "award", label: "Occupational therapy" },
    { icon: "trees", label: "Physical therapy" },
    { icon: "users", label: "DBT and psychosocial groups" },
  ],

  proofs: [
    { icon: "users", label: "ABA, PT, OT and speech therapy in one practice" },
    { icon: "heart", label: "Parents involved in every therapy" },
    { icon: "shield", label: "Aetna, Cigna and Horizon BCBS accepted" },
    { icon: "pin", label: "378 Franklin Ave, Nutley, NJ" },
  ],

  services: {
    layout: "stack",
    title: "Every kind of support your child needs",
    intro: "Behavior, movement, speech and language, emotional regulation and mental health. One team covers all of it, so every part of your child's care is addressed.",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "Applied Behavior Analysis",
        body: "It starts with a thorough assessment of your child's needs and goals, then an individualized plan for communication, social skills, daily living skills and academics. Sessions are built on games and play, progress is tracked with data, and ABA-based social skills groups help kids practice together.",
        photo: t("svc-aba.jpg"),
        alt: "A little boy in a blue shirt reaching for colorful balls in a ball pit",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech therapy",
        body: "Evaluation and evidence-based treatment for articulation, apraxia, stuttering, auditory processing, receptive and expressive language, joint attention and play skills. Sessions feel more like play than work, with therapist, child and parent working as a team.",
        photo: t("svc-speech.jpg"),
        alt: "A therapist in a red sweatshirt with a boy tucked inside a stretchy swing",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy",
        body: "Sometimes what looks like bad behavior is a child coping with motor and sensory challenges. Our occupational therapists work on fine motor skills, sensory integration and regulation, handwriting, motor planning and self-help skills, so your child can take part in school and family life.",
        photo: t("svc-ot.jpg"),
        alt: "A smiling boy lying on a platform swing in front of a green climbing wall",
      },
      {
        id: "pt",
        short: "Physical therapy",
        title: "Physical therapy",
        body: "For children whose movement difficulties get in the way of everyday life. We work on gait and mobility, balance, strength, coordination, endurance and sports readiness, in a structured setting that is both safe and exciting.",
        photo: t("svc-pt.jpg"),
        alt: "A boy pushing a platform swing while a therapist stands by a large therapy ball",
      },
      {
        id: "dbt",
        short: "DBT groups",
        title: "Dialectical Behavior Therapy groups",
        body: "Structured skills groups led by licensed therapists, covering the four core modules of DBT: mindfulness, distress tolerance, emotion regulation and interpersonal effectiveness. A safe, confidential place to practice new skills with others facing similar challenges.",
        photo: t("svc-dbt.jpg"),
        alt: "Two teenage boys laughing together, one with his arm around the other (placeholder photo)",
      },
      {
        id: "psychosocial",
        short: "Psychosocial groups",
        title: "Multimedia psychosocial groups",
        body: "Art, movement and dance, music, and mindfulness groups that build coping skills, self-expression and real social connection. The facilitator sets individual goals for each child before every group.",
        photo: t("svc-psychosocial.jpg"),
        alt: "A girl in a tutu working on a sensory wall of colored panels and gears",
      },
    ],
  },

  approach: {
    title: "One team, the whole child",
    body: "Our therapists and clinicians work together on a personalized plan for each child. Whether your child needs help with behavior, motor skills, speech and language, emotional regulation or mental health, our multidisciplinary approach makes sure every part of their care is covered.",
    photo: { src: t("approach-light-wall.jpg"), alt: "A little girl touching a wall of glowing colored blocks" },
    points: [
      ["Families in the room", "We actively involve parents and caregivers in therapy, with ongoing support, education and training to use the same strategies at home."],
      ["Learning through play", "Our clinicians are just plain fun. Skills are built in a natural, playful way, because children learn best when they're engaged."],
      ["Plans built on data", "We track progress regularly, adjust treatment plans as needed and celebrate every achievement along the way."],
      ["Working with your child's team", "We collaborate closely with families, educators and other professionals involved in your child's care."],
    ],
  },

  steps: {
    title: "Getting started at Connect",
    intro: "Every therapy begins with getting to know your child, and parents are part of the plan from the first visit.",
    items: [
      { title: "Get in touch", body: "Call 973-667-5437 or email us to schedule a consultation and talk through what your child needs." },
      { title: "Complete the intake form", body: "Share your child's details through the online intake form on our website." },
      { title: "Assessment", body: "We evaluate your child's needs and goals, looking at communication, social interaction, movement and more." },
      { title: "An individualized plan", body: "Your child's therapists build a plan together, and you learn the strategies to support progress at home." },
    ],
  },

  where: {
    title: "Visit us in Nutley",
    body: "Connect ABA + Therapy serves children, adolescents and their families in New Jersey from our office on Franklin Avenue in Nutley.",
    office: {
      label: "Connect ABA + Therapy",
      lines: ["378 Franklin Ave", "Nutley, NJ 07110"],
    },
    extra: "Email info@ConnectABAandTherapy.com or call 973-667-5437 to schedule a consultation. Copays can be paid online.",
  },

  order: ["proofs", "services", "approach", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "Which therapies do you offer?",
      a: "Applied Behavior Analysis, physical therapy, occupational therapy, speech therapy, Dialectical Behavior Therapy groups, and multimedia social and psychosocial groups.",
    },
    {
      q: "How do I know if my child could benefit from physical therapy?",
      a: "Signs include delays in reaching developmental milestones, walking on the balls of the feet, trouble keeping up with peers during play, frequent trips and falls, pain during gross motor tasks, or reduced function after an injury.",
    },
    {
      q: "My child's behavior is hard. Is occupational therapy for that?",
      a: "It can be. Some children display what looks like bad behavior when it's really their way of coping with motor and sensory processing challenges. OT helps them build the skills to manage.",
    },
    {
      q: "What happens in a DBT group?",
      a: "Participants learn practical skills to manage difficult emotions, cope with distress and improve communication and relationships, in a supportive and structured group. Groups are led by licensed therapists who specialize in DBT.",
    },
    {
      q: "Are parents involved?",
      a: "Yes. Parents and caregivers are part of every therapy we offer, from ABA family training to speech sessions where therapist, child and parent work as a team.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We proudly accept Aetna, Cigna and Horizon Blue Cross Blue Shield. Call us to talk through your plan.",
    },
    {
      q: "Can I pay my copay online?",
      a: "Yes, copays can be paid online through our secure payment page.",
    },
  ],

  start: {
    title: "Take the first step",
    body: "Contact us to schedule a consultation or learn more about our services. We look forward to supporting you and your family.",
    formTitle: "Make your booking today",
    formIntro: "Tell us which therapy you're interested in, and we'll be in touch.",
  },

  footer: [
    ["Therapies", ["ABA", "Physical therapy", "Speech therapy", "Occupational therapy", "DBT groups", "Psychosocial groups"]],
    ["For families", ["Intake form", "Pay your copay", "Blog", "Contact"]],
  ],
  copyrightName: "Connect ABA + Therapy",
  previewNote: "Every photo here is from your current site, except the DBT group photo, which is an Unsplash placeholder. The words come from your own service pages.",
};

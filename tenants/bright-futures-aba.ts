import type { Tenant } from "./types";

// Facts read on Dec 16 2026 from abatherapybrightfutures.com (WordPress, 2019 theme), the Enterprise, Alabama
// practice's own site: home (including the About, process, insurance and "ABA can help with" sections), /contact,
// /blog-streampage and the posts "Behavior and the Environment" and "ABA 101: Shaping". Not to be confused with
// brightfuturesaba.com, a West Virginia namesake. Every fact and photo is logged in aba-previews-src/bright-futures-aba/NOTES.md.
// Photos: the hero is the slider photo from their own homepage and the story photo is Kelli Thornton's headshot from the
// About section, cropped inside its circle. The site has no other photos of its own, so the five service cards use
// labelled Unsplash placeholders. The site publishes no reviews, no team page and no visible social links.
// The address is given without a suite: the contact page says "Suite 2" and the footer says "Ste. D".

const t = (p: string) => `/t/bright-futures-aba/${p}`;

export const brightFuturesAba: Tenant = {
  slug: "bright-futures-aba",
  name: "Bright Futures",
  source: "https://abatherapybrightfutures.com",
  readOn: "Dec 16 2026",

  logo: { src: t("logo.png"), width: 1200, height: 212, alt: "Bright Futures ABA Therapy" },
  motif: "plain",
  font: "quicksand",
  theme: {
    // The teal and sun yellow of their logo (#14888C, #FED564), the teal deepened for large fields and text
    brand: "#0e5c60",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe8e9",
    brandDeep: "#0f6a6e",
    soft: "#eaf5f5",
    accent: "#fed564",
    accentHover: "#f5c63c",
    onAccent: "#1d2a2b",
    accentSoft: "#fff4d4",
    ink: "#172426",
    ink2: "#45585a",
    line: "#dce8e8",
    deep: "#0a3a3d",
    onDeepMuted: "#bcd8d9",
  },

  contact: {
    phone: "(334) 661-7635",
    phoneHref: "tel:+13346617635",
    email: "admin@abatherapybrightfutures.com",
    fax: "(334) 694-0574",
    address: ["1016 Boll Weevil Cir", "Enterprise, AL 36330"],
  },
  primaryAction: "Make an appointment",

  nav: [
    { href: "#services", label: "What we help with" },
    { href: "#how", label: "Getting started" },
    { href: "#insurance", label: "Insurance" },
    { href: "#story", label: "About us" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    lead: "Building",
    highlight: "bright futures",
    sub: "Early intervention ABA therapy for children two to six years old in the Wiregrass, from a husband and wife team in Enterprise. Every plan is designed by a Board Certified Behavior Analyst.",
    background: {
      src: t("hero-superhero.jpg"),
      alt: "A young boy in orange goggles and a cape raises his fist toward the sun",
      position: "42% 40%",
    },
    finderTitle: "Find your area",
  },

  areas: [{ name: "Enterprise" }, { name: "Dothan" }, { name: "Fort Rucker" }, { name: "Ozark" }],
  settings: [
    { icon: "pin", label: "At our clinic in Enterprise" },
    { icon: "users", label: "Parent training" },
  ],

  proofs: [
    { icon: "award", label: "Every plan designed by a BCBA" },
    { icon: "heart", label: "Early intervention, ages 2 to 6" },
    { icon: "sparkles", label: "Our BCBA has worked in ABA since 2008" },
    { icon: "shield", label: "Tricare, BCBS of Alabama and Alabama Medicaid" },
  ],

  approach: {
    title: "We practice ABA",
    body: "ABA is evidence-based therapy for children diagnosed with autism. Every plan we write is built around your child, and you are part of every step.",
    // No photo of their own is left, so this cell becomes the call to action card
    photo: { src: "", alt: "" },
    points: [
      ["Evidence-based therapy", "Every course of clinical practice is based on sound scientific evidence with proven results."],
      ["A plan made for your child", "After an assessment, your BCBA writes a treatment plan that is individualized and specialized to your child."],
      ["One-on-one sessions", "Direct one-on-one therapy between your child and a BCBA or a Registered Behavior Technician."],
      ["Weekly meetings with your BCBA", "Each week you meet with the BCBA to talk through your child's current treatment plan."],
      ["Parent training", "You are part of every discussion about progress, and parent training helps the work continue outside the clinic."],
    ],
  },

  services: {
    layout: "grid",
    draft: true,
    title: "What ABA can help with",
    intro: "ABA therapy looks at learning as a way to change behaviors. These are some of the areas we work on with young children.",
    items: [
      {
        id: "communication",
        short: "Communication",
        title: "Communication",
        body: "Support for communication delays and nonverbal children, helping your child tell you what they want and need with words, signs or pictures.",
        photo: t("svc-communication.jpg"),
        alt: "A man kneels to straighten a young child's shirt in a sunlit room (placeholder photo)",
        position: "100% 35%",
      },
      {
        id: "social",
        short: "Social skills and groups",
        title: "Social skills and groups",
        body: "Help with social delays, and social skills practice with other children, including in groups.",
        photo: t("svc-social.jpg"),
        alt: "A smiling boy in a green shirt with friends at the water's edge (placeholder photo)",
        position: "50% 30%",
      },
      {
        id: "play",
        short: "Play skills",
        title: "Play skills",
        body: "Building play skills, from exploring toys to playing alongside and with other children.",
        photo: t("svc-play.jpg"),
        alt: "A young boy in a red sweater stands beside a toy rocking horse (placeholder photo)",
        position: "50% 45%",
      },
      {
        id: "self-help",
        short: "Self-help skills",
        title: "Self-help skills",
        body: "Everyday routines like brushing teeth, dressing and mealtimes, so your child can do more for themselves.",
        photo: t("svc-self-help.jpg"),
        alt: "A smiling toddler boy brushing his teeth (placeholder photo)",
        position: "50% 35%",
      },
      {
        id: "preschool",
        short: "Preschool prep",
        title: "Preschool prep",
        body: "Getting ready for the classroom: following directions, sitting for activities and learning alongside others.",
        photo: t("svc-preschool.jpg"),
        alt: "A young child sits on the carpet fitting letters into a wooden alphabet puzzle (placeholder photo)",
        position: "45% 35%",
      },
    ] as unknown as Tenant["services"]["items"],
  },

  // "How the Process Works" on the home page, with the detail from "How Does the Process Work?"
  steps: {
    title: "How the process works",
    intro: "Five steps from your child's diagnosis to therapy, with you involved the whole way.",
    items: [
      { title: "Diagnosis", body: "Your primary care provider diagnoses your child and refers them for ABA therapy. Once we receive the referral, we contact you." },
      { title: "Intake", body: "We meet to gather information about you and your child: insurance, current medications, other therapies and your child's needs." },
      { title: "Assessment", body: "A BCBA works directly with your child to assess them and determine an individualized treatment plan, then we meet to discuss recommendations." },
      { title: "Therapy", body: "Direct one-on-one therapy between your child and a BCBA or RBT begins on a schedule that works for you." },
      { title: "Parent training", body: "Weekly meetings with the BCBA to discuss the current treatment plan, so progress continues outside the clinic." },
    ],
  },

  where: {
    title: "Serving families across the Wiregrass",
    body: "As more children are diagnosed with autism, we saw a heavy need for quality ABA providers in the Wiregrass. Our clinic is in Enterprise, and we serve families in Dothan, Enterprise, Fort Rucker and Ozark.",
    // The address and phone follow in the contact lines below, so the office card carries only the hours
    office: {
      label: "Enterprise clinic",
      lines: ["Monday to Thursday, 8 am to 5 pm", "Friday, 8 am to noon"],
    },
    // A photo switches the section to the split layout: the four areas become a list instead of a 3+1 card grid
    photo: {
      src: t("where-park-walk.jpg"),
      alt: "A man and a boy walk side by side down a sunlit park path (placeholder photo)",
      position: "45% 60%",
    } as { src: string; alt: string },
  },

  // "Who We Are" and "Hello, I'm Kelli Thornton" on the home page, told closely in their words
  story: {
    eyebrow: "Who we are",
    title: "A husband and wife team for the Wiregrass",
    paragraphs: [
      "At its core, Bright Futures is a husband and wife team: Kelli and Dustin. As more children were being diagnosed with autism, we realized there was a heavy need for quality ABA providers in the Wiregrass area, in Dothan, Enterprise, Fort Rucker and Ozark.",
      "Kelli is a Board Certified Behavior Analyst. She has a Bachelor of Psychology from Troy University and a Master's in Exceptional Student Education from the University of West Florida. She has worked in Applied Behavior Analysis since 2008 and has a passion for helping children with Autism Spectrum Disorder.",
      "Together we have many years of combined experience in ABA and the healthcare field. We know how tough it can be when a child is diagnosed with autism, and our goal is to do everything we can to help as many families as we can, even if it's not with us.",
    ],
    photo: {
      src: t("story-kelli.jpg"),
      alt: "Kelli Thornton, Board Certified Behavior Analyst at Bright Futures ABA Therapy",
      position: "50% 30%",
      caption: "Kelli Thornton, BCBA",
    },
    signoff: { name: "Kelli and Dustin", role: "The husband and wife team behind Bright Futures" },
  },

  // "Who We Are" on the home page, the mission sentence word for word
  voice: {
    quote: "Our mission is to always provide exceptional, professional, and ethical ABA services to families in the Wiregrass and that is the core of everything that we do.",
    name: "Kelli and Dustin",
    role: "Bright Futures ABA Therapy",
  },

  // "What ABA Treats: ABA Can Help With" on the home page. The four that already have a service card above
  // (self-help, social skills and groups, play skills, preschool prep) are left out so the page does not repeat itself.
  values: {
    title: "What ABA treats",
    items: [
      "Social delay",
      "Communication delay",
      "Nonverbal behavior",
      // "Repetitive and ritualistic behaviors" on their site, split so the chip does not wrap on a phone
      "Repetitive behaviors",
      "Ritualistic behaviors",
      "Tantrums",
    ],
  },

  order: ["proofs", "approach", "services", "where", "how", "story", "voice", "values", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "ABA stands for Applied Behavior Analysis. It is an evidence-based practice, which means all courses of clinical practice are based on sound scientific evidence with proven results. ABA is typically prescribed for children diagnosed with Autism Spectrum Disorder, and it looks at learning as a method to change behaviors.",
    },
    {
      q: "What ages do you work with?",
      a: "We specialize in early intervention therapy for children two to six years old.",
    },
    {
      q: "How do we get started?",
      a: "If your child has been diagnosed with autism, your healthcare provider will refer them to ABA therapy. Once we receive the referral, we will contact you and schedule an intake meeting.",
    },
    {
      q: "What happens at the intake meeting?",
      a: "We gather information about you and your child, such as demographic information, insurance information, current medications, other therapies your child is involved with and anything else we need. A BCBA then assesses your child to build their treatment plan.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We work with Blue Cross Blue Shield of Alabama, Tricare Standard and Tricare Prime, and Alabama Medicaid, and with as many insurance companies as we can. If your insurance does not cover ABA or you are unsure, contact us. We can also set up affordable private pay therapy.",
    },
    {
      q: "How are parents involved?",
      a: "Throughout your child's therapy you are part of the discussions about their progress, with weekly meetings with the BCBA and parent training so the work can continue outside of the clinic.",
    },
    {
      q: "Where can I learn more about ABA?",
      a: "Our blog's ABA 101 series covers getting started with ABA, choosing the right BCBA, reinforcement, the functions of behavior, manding, functional communication training and shaping.",
    },
    {
      q: "When is your office open?",
      a: "Monday to Thursday, 8 am to 5 pm, and Friday, 8 am to noon. Call (334) 661-7635 or email admin@abatherapybrightfutures.com.",
    },
  ],

  start: {
    title: "Make an appointment",
    body: "Call us, email us or send the form, and we will be in touch to talk about your child and the next steps.",
    formTitle: "Schedule a visit",
    formIntro: "Our office is open Monday to Thursday, 8 am to 5 pm, and Friday, 8 am to noon.",
  },

  footer: [
    ["What we help with", ["Communication", "Social skills and groups", "Play skills", "Self-help skills", "Preschool prep"]],
    ["Areas", ["Enterprise", "Dothan", "Fort Rucker", "Ozark"]],
    ["About", ["About us", "Getting started", "FAQ", "Blog", "Contact"]],
  ],
  copyrightName: "Bright Futures ABA Therapy, LLC",

  insurance: {
    title: "Insurance we accept",
    intro: "We work with as many insurance companies as we can. If your insurance does not cover ABA therapy, or you are not sure, please contact us.",
    items: [
      { name: "Blue Cross Blue Shield of Alabama" },
      { name: "Tricare Standard" },
      { name: "Tricare Prime" },
      { name: "Alabama Medicaid" },
    ],
    note: "We can also set up private pay therapy services that are affordable.",
  },
  previewNote:
    "The hero photo and Kelli's headshot come from your own site. The five service photos and the park photo by the areas are Unsplash placeholders, ready to be swapped for photos of your own families and clinic.",
};

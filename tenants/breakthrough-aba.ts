import type { Tenant } from "./types";

// Facts read from breakthroughaba.com on Dec 12 2026: home, /about-breakthrough-aba,
// /autism-treatment-services-houston and its sub-pages (center-based, home-based, parent training,
// social skills, assessments, school support, The Spectrum Club), /telehealth-autism-services-houston,
// /faq, /autism-therapy-enrollment-process, /autism-therapy-insurance-funding, /autism-therapy-private-pay,
// /contact-breakthrough-aba, /workshops-news and the blog posts on their Cypress center and in-home therapy.
// Every photo on their website is stock, so none of those are used. The photos here are stills from
// their own two YouTube videos, both embedded on their home page: "Discover a Warm & Welcoming ABA
// Clinic in Cypress, Texas" (the clinic tour) and "A Welcome Message From Our Founder" (Heba Salem).
// The values list is the "Our Values" wall in their Cypress lobby, as shown in the tour.
// Gallery captions are the tour's own on-screen titles. The site has no reviews and no team page.
// Service descriptions are condensed from their pages for them to review.
// v2 (Dec 14): insurers from /autism-therapy-enrollment-process/autism-therapy-insurance-funding/ (no logos
// on their site, so wordmarks); socials from the footer of every page (Facebook, Instagram, LinkedIn) plus
// their YouTube channel @BreakthroughABA, whose two videos are embedded on the home page. FAQ additions:
// "What is Autism?" and the Surgeon General / CDC line from the home page, assessment tools from
// /autism-early-intervention-developmental-screening/, school support from /autism-education-services-teacher-training/.

const t = (p: string) => `/t/breakthrough-aba/${p}`;

export const breakthroughAba: Tenant = {
  slug: "breakthrough-aba",
  name: "Breakthrough ABA",
  source: "https://breakthroughaba.com",
  readOn: "Dec 12 2026",

  // Their sun-over-the-road mark, trimmed from the site icon; the stacked logo is too small to read at header size
  logo: { src: t("logo-sun.png"), width: 470, height: 222, alt: "", wordmark: "Breakthrough ABA Unlocking Potentials" },
  motif: "plain",
  font: "outfit",
  theme: {
    // Slate blue and sun yellow from their logo and site CSS (#7189a3, #ffc629), deepened for contrast
    brand: "#344a63",
    onBrand: "#ffffff",
    onBrandMuted: "#d6e0ea",
    brandDeep: "#3e5670",
    soft: "#eef3f8",
    accent: "#ffc629",
    accentHover: "#f2b400",
    onAccent: "#1f2a37",
    accentSoft: "#fff4d1",
    ink: "#1f2a37",
    ink2: "#4a5663",
    line: "#e1e7ee",
    deep: "#1e2b3a",
    onDeepMuted: "#c3cfdc",
  },

  contact: {
    phone: "(281) 899-0146",
    phoneHref: "tel:+12818990146",
    fax: "(346) 299-9049",
    address: ["16410 Cypress Rosehill Rd", "Cypress, TX 77429"],
  },
  primaryAction: "Book a free consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Areas we serve" },
    { href: "#how", label: "Getting started" },
    { href: "#story", label: "Our founder" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their tagline, "Unlocking Potentials"
    lead: "Unlocking",
    highlight: "potential",
    sub: "One-on-one ABA therapy for children from 18 months to 10 years old, at our Cypress clinic and at home across the Greater Houston and Beaumont areas. No waitlist for in-home therapy.",
    background: {
      src: t("hero-play-zone.jpg"),
      alt: "The Play Zone at the Breakthrough ABA clinic in Cypress: a wooden climbing frame with a climbing wall, a play house and rainbow wooden slats on the wall",
      position: "62% 40%",
    },
    finderTitle: "Find care near you",
  },

  areas: [
    { name: "Cypress" },
    { name: "Houston" },
    { name: "Jersey Village" },
    { name: "Katy" },
    { name: "Tomball" },
    { name: "The Woodlands" },
    { name: "Sugar Land" },
    { name: "Beaumont area" },
  ],
  settings: [
    { icon: "home", label: "In your home" },
    { icon: "users", label: "At our Cypress clinic" },
    { icon: "video", label: "By telehealth" },
  ],

  proofs: [
    { icon: "award", label: "Every plan developed and directed by a BCBA" },
    { icon: "heart", label: "Free initial consultation" },
    { icon: "calendar", label: "No waitlist for in-home ABA therapy" },
    { icon: "shield", label: "In-network with Blue Cross Blue Shield, UnitedHealthcare, Aetna and Tricare" },
  ],

  approach: {
    // About page: Our Philosophy and the home page "About Breakthrough ABA"
    title: "Outcomes that last beyond the session",
    body: "We teach every child the skills to communicate, connect, learn and care for themselves, so they can take part at home, at school and in the community.",
    photo: {
      src: t("approach-shelves.jpg"),
      alt: "Shelves of books, puzzles and toys under a rainbow stacking toy in a green therapy room at the Cypress clinic",
    },
    points: [
      ["A plan made for your child", "Every treatment plan is individualized, and every one is developed and directed by a Board Certified Behavior Analyst."],
      ["Goals you set with us", "Objective goals are developed with you, tracked on a regular basis and shared with the whole family."],
      ["A weekly check-in with your BCBA", "Parents typically meet their child's BCBA each week to talk through progress and concerns and learn the techniques being used."],
      ["Training for parents and caregivers", "Expert parent training is part of treatment, scheduled around you, in person or online."],
      ["Care that is coordinated", "We work with your child's teachers, doctors and other providers so skills carry into every part of life."],
    ],
  },

  services: {
    layout: "grid",
    title: "ABA therapy where your child learns best",
    intro: "At our Cypress clinic, in your home, at your child's daycare or school, or online. Your BCBA helps you choose the right setting, or a mix.",
    items: [
      {
        id: "center",
        short: "Center-based ABA",
        title: "Our Cypress clinic",
        body: "One-on-one and small group therapy in distraction-free rooms, with BCBAs on site and weekly parent training. Social skills groups run only here.",
        photo: t("svc-center.jpg"),
        alt: "A therapy room at the Cypress clinic with a green wall, a small white table, two chairs and shelves of toys",
      },
      {
        id: "home",
        short: "In-home ABA",
        title: "Therapy at home",
        body: "A Registered Behavior Technician works one-on-one with your child under a BCBA's supervision, building skills in the place they are needed every day.",
        photo: t("svc-home.jpg"),
        alt: "A white shelf of board games and matching games against a two-tone teal and white wall at Breakthrough ABA",
      },
      {
        id: "spectrum",
        short: "The Spectrum Club",
        title: "The Spectrum Club",
        body: "On-site ABA therapy inside participating daycares, Montessori programs and private schools, so your child gets support during their normal day.",
        photo: t("svc-spectrum.jpg"),
        alt: "A bright group room at the Cypress clinic with small tables and chairs, a ceiling fan and a cars mural",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training",
        body: "Learn why behaviors happen, how to prevent and manage them, and how to teach new skills like language, toileting and dressing at home.",
        photo: t("svc-parents.jpg"),
        alt: "The lobby lounge at the Cypress clinic, a sofa with navy cushions beneath the Our Values wall",
      },
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills training",
        body: "Group and one-on-one practice in starting conversations, taking turns, good sportsmanship and making and keeping friends.",
        photo: t("svc-social.jpg"),
        alt: "A therapy room at the Cypress clinic with green, blue and orange painted stripes, a blue floor mat and shelves of games",
      },
      {
        id: "telehealth",
        short: "Telehealth",
        title: "Telehealth ABA",
        body: "Sessions from home over secure video, with an RBT working with your child and a BCBA supervising, across Houston and the rest of Texas.",
        photo: t("svc-telehealth.jpg"),
        alt: "A room at the Cypress clinic with desks along a yellow and white wall and a large dinosaur mural",
      },
    ],
  },

  steps: {
    title: "How getting started works",
    intro: "Six steps from your first call to therapy that keeps adjusting as your child grows. Our intake specialist checks your insurance benefits for you.",
    items: [
      { title: "Connect", body: "Call us, send the form below or visit our Cypress center, so we can get to know your family." },
      { title: "Free consultation", body: "We learn about your family and your child's main areas of need, and a BCBA talks you through the options at no cost." },
      { title: "Assessment", body: "Once insurance authorization is in place, a BCBA assesses your child's skills with tools such as the VB-MAPP and ABLLS-R." },
      { title: "Plan", body: "Your BCBA builds a treatment plan with short and long term goals, then meets with you to review it." },
      { title: "Therapy", body: "One-on-one sessions begin, with data gathered every session, ongoing parent training and plenty of fun and reinforcement." },
      { title: "Review", body: "Your child's program is reviewed often, and adjusted in good time, together with the other professionals in their life." },
    ],
  },

  where: {
    title: "A clinic in Cypress, and therapy at home across Houston",
    body: "Our Cypress clinic has one-on-one therapy rooms, group spaces, a play zone and private rooms for parent consultations. In-home therapy reaches families across the Greater Houston area and the Beaumont area.",
    office: {
      label: "Cypress clinic",
      lines: ["16410 Cypress Rosehill Rd, Cypress, TX 77429", "Monday to Friday, 8 am to 6 pm"],
    },
    extra: "In-home therapy areas: Houston, Energy Corridor, Memorial, Cypress, Jersey Village, Katy, Richmond, Sugar Land, Missouri City, Tomball, Spring, The Woodlands, Montgomery, Conroe and the Beaumont area. Telehealth is available across Texas.",
    photo: {
      src: t("where-clinic.jpg"),
      alt: "The white single-story Breakthrough ABA clinic building in Cypress, with a large oak tree and a wide driveway",
    },
  },

  // About page, "About the Founder", told closely in their words; the photo is a still from her welcome video
  story: {
    eyebrow: "Our founder",
    title: "Why Heba Salem started Breakthrough ABA",
    paragraphs: [
      "Our founder and CEO, Heba Salem, brings extensive education, training and a real passion for supporting children and families coping with autism. That passion is what led her to establish Breakthrough ABA.",
      "She completed the Early Intervention Program at the University of British Columbia, earned her Master's degree in Developmental Psychology and Education at the University of Toronto, and completed her graduate ABA coursework at the University of North Texas to become a Board Certified Behavior Analyst.",
      "In Toronto she worked with children from 9 months to 14 years old, with autism, ADHD, language delays and learning and behavioral challenges, alongside their families, support networks and schools. Today she leads programs that are tailored to each child and continually improved with the latest research.",
    ],
    photo: {
      src: t("story-heba.jpg"),
      alt: "Heba Salem, founder and CEO of Breakthrough ABA, seated in a grey armchair in a dark suit",
      position: "50% 20%",
      caption: "Heba Salem, BCBA",
    },
    signoff: { name: "Heba Salem", role: "Founder and CEO, Board Certified Behavior Analyst" },
  },

  // About page, Our Mission, word for word (the sentence ends at "progress")
  voice: {
    quote: "To empower children and families through compassionate, individualized, evidence-based behavioral therapy that transforms potential into progress.",
    name: "Breakthrough ABA",
    role: "Our mission",
  },

  gallery: {
    eyebrow: "Clinic tour",
    title: "A warm and welcoming clinic in Cypress",
    intro: "A look around our Cypress center, from the lobby to the therapy rooms and the play zone. These are stills from our own clinic tour video.",
    items: [
      {
        src: t("gallery-sign.jpg"),
        alt: "The blue Breakthrough ABA sign, with the sun logo, Unlocking Potentials and the phone number, set in a stone wall outside the Cypress clinic",
        caption: "Our Cypress clinic",
        position: "50% 70%",
      },
      {
        src: t("gallery-lobby.jpg"),
        alt: "The clinic lobby: a grey sofa under the dark Our Values wall, a bright hallway and the front door",
        caption: "A welcoming space built for growth",
        position: "45% 60%",
      },
      {
        src: t("gallery-stripes.jpg"),
        alt: "A one-on-one therapy room with blue, orange and green stripes, a white desk and an alphabet floor mat",
        caption: "Designed for individualized therapy",
        position: "50% 60%",
      },
      {
        src: t("gallery-play-zone.jpg"),
        alt: "The Play Zone sign with the Breakthrough ABA sun on the glass door, rainbow slats and a climbing frame behind it",
        caption: "Where play meets purpose",
        position: "50% 40%",
      },
      {
        src: t("gallery-map-room.jpg"),
        alt: "A small therapy room with an orange wall, a large illustrated world map, a white table and a stacking ring toy",
        caption: "Your trusted care partner, at home or in clinic",
        position: "50% 55%",
      },
    ],
  },

  // The "Our Values" wall in the clinic lobby, as shown in their tour video
  values: {
    title: "Our values",
    items: ["Integrity", "Client-centered approach", "Collaboration", "Continuous improvement", "Maintain accountability", "Growth oriented"],
  },

  order: ["proofs", "approach", "services", "where", "how", "story", "voice", "gallery", "values", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis is the leading, evidence-based approach to the social, communication and behavior challenges associated with autism, endorsed by the U.S. Surgeon General and the CDC. Children practice new skills in therapy and then use them at home, at school and in the community.",
    },
    {
      q: "What is autism?",
      a: "Autism spectrum disorder is a developmental disorder that often appears in early childhood, with challenges in repetitive behaviors, social interaction and communication. The strengths and challenges of each child vary greatly, and every child has their own gifts and abilities.",
    },
    {
      q: "What ages do you work with?",
      a: "We work with children from 18 months to 10 years old. Research shows the benefits of starting as early as two, but it is never too late to start ABA therapy.",
    },
    {
      q: "How many hours a week, and for how long?",
      a: "Research shows the best results typically come from 20 to 40 hours of one-on-one therapy a week for at least two to three years. Your child's hours depend on their needs, your schedule and your insurance authorization, and we look at other options when intensive therapy is not possible.",
    },
    {
      q: "How involved will I be as a parent?",
      a: "Very. Parents typically meet their child's BCBA every week to discuss progress and concerns and learn the ABA techniques being used, so skills keep growing between sessions.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We are in-network with Blue Cross Blue Shield, UnitedHealthcare (Optum), Carelon Behavioral Health, Magellan, Aetna and Tricare. Our intake specialist checks your benefits for you, and private pay options are also available.",
    },
    {
      q: "How do you assess my child?",
      a: "A BCBA uses tools matched to your child's age and skills, such as the ABLLS-R, VB-MAPP, AFLS, ESDM and CALS, and may run a Functional Behavior Assessment to understand the causes of challenging behavior. The results set the starting point for your child's plan.",
    },
    {
      q: "Can you support my child at school?",
      a: "Yes. We coordinate with teachers and school districts, support children in the classroom, in virtual school and in preschool and daycare settings, and run an After School Program where school-age children learn and practice social skills with peers.",
    },
    {
      q: "Do you serve families outside Houston?",
      a: "Yes. Alongside the Greater Houston area, we now offer in-home ABA therapy in the Beaumont area, and telehealth is available across Texas.",
    },
  ],

  start: {
    title: "Book your free consultation",
    body: "Tell us a little about your child and our team will call you to set up your complimentary initial consultation and check your insurance coverage.",
    formTitle: "Start with a free consultation",
    formIntro: "Our office is open Monday to Friday, 8 am to 6 pm.",
  },

  footer: [
    ["Services", ["Center-based ABA", "In-home ABA", "The Spectrum Club", "Parent training", "Social skills groups", "Telehealth"]],
    ["Areas", ["Cypress", "Houston", "Katy", "The Woodlands", "Beaumont area"]],
    ["About", ["Our founder", "Our values", "FAQ", "Careers", "Contact"]],
  ],
  copyrightName: "Breakthrough ABA",

  insurance: {
    title: "Insurance we accept",
    intro: "We are in-network with these plans, and our intake specialist checks your benefits for you. Private pay options are also available.",
    items: [
      { name: "Blue Cross Blue Shield" },
      { name: "UnitedHealthcare (Optum)" },
      { name: "Carelon Behavioral Health" },
      { name: "Magellan" },
      { name: "Aetna" },
      { name: "Tricare" },
    ],
  },
  socials: [
    { network: "facebook", href: "https://www.facebook.com/Breakthrough-ABA-107924405191065" },
    { network: "instagram", href: "https://www.instagram.com/breakthrough_aba/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/breakthrough-aba" },
    { network: "youtube", href: "https://www.youtube.com/@BreakthroughABA" },
  ],
  previewNote:
    "Every photo is your own: stills from your Cypress clinic tour and your founder welcome video on YouTube. The words come from your own pages, and the mission line is quoted exactly from your About page.",
};

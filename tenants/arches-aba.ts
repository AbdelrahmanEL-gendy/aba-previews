import type { Tenant } from "./types";

// Facts read from archesaba.com on Dec 12 2026: home, /about, /services (its FAQ), /meet-the-team,
// /contact and /join-our-team. The site names one location, the clinic at 19374 North Third St in
// Covington, "supporting families throughout the Northshore and Greater New Orleans area". Metairie appears
// only in one headshot's alt text, so it is not used here.
// 985-302-3584 is printed as "F:" (fax) in their footer, so it is the fax here, not a second phone.
// Their FAQ answers "What insurance carriers do you accept?" with "Coming soon", so no insurer is named.
// Team: names, roles and bios from /meet-the-team (bios condensed). Every headshot is theirs; all ten are
// cropped closer to head and hair so the four modesty crops (Mari, Tara, Grace, Laken) match the rest.
// The site's alt texts are mismatched (e.g. Laken's photo is labelled "Rick Conway"), so photos were
// matched by position on the page and checked by eye. Michelle's heading says "Michelle", her bio "Michele";
// the heading spelling is used.
// The story is their About page ("Learning From Our Past...") plus the core mission from Rick Conway's bio.
// Reviews are copied word for word from the homepage, trimmed only to avoid exclamation marks and dashes.
// The scene photos (hero, approach, services, where) are the stock images already on their own site
// (archesaba.com/wp-content/uploads/2022-2023); the site has no photos of the clinic itself. No Unsplash.

const t = (p: string) => `/t/arches-aba/${p}`;

export const archesAba: Tenant = {
  slug: "arches-aba",
  name: "Arches ABA Therapy",
  source: "https://archesaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 254, height: 150, alt: "Arches ABA Therapy" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#45345a",
    onBrand: "#ffffff",
    onBrandMuted: "#ddd3ea",
    brandDeep: "#1b7a89",
    soft: "#eaf6f8",
    accent: "#ffcb05",
    accentHover: "#f0bd00",
    onAccent: "#2a1f38",
    accentSoft: "#fff6cc",
    ink: "#231b2e",
    ink2: "#554b62",
    line: "#e4dfeb",
    deep: "#2f2340",
    onDeepMuted: "#cfc6dc",
  },

  contact: {
    phone: "504-444-3647",
    phoneHref: "tel:+15044443647",
    email: "info@archesaba.com",
    fax: "985-302-3584",
    address: ["19374 North Third St", "Covington, LA 70433"],
  },
  primaryAction: "Get started",

  nav: [
    { href: "#team", label: "Our team" },
    { href: "#story", label: "Our story" },
    { href: "#services", label: "Services" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    // Their banners: "EQUIP YOUR CHILD" and "EQUIPPED TO THRIVE"
    lead: "Equip your child to",
    highlight: "thrive",
    sub: "Full-time, one-on-one ABA therapy for children with autism ages 2 to 6, at our clinic in Covington. Serving families across the Northshore and Greater New Orleans.",
    background: {
      src: t("hero-ball-r.jpg"),
      alt: "A laughing young boy stretching backwards over a blue therapy ball in a bright playroom",
      position: "70% 45%",
      mobilePosition: "80% 45%",
    },
    finderTitle: "Where our families come from",
  },

  areas: [{ name: "Covington" }, { name: "The Northshore" }, { name: "Greater New Orleans" }],
  settings: [
    { icon: "pin", label: "At our Covington clinic" },
    { icon: "clock", label: "Full-time, one-on-one" },
  ],

  proofs: [
    { icon: "clock", label: "Full-time, in-clinic therapy" },
    { icon: "users", label: "One-on-one with a behavior technician" },
    { icon: "award", label: "BHCOE accredited practice" },
    { icon: "heart", label: "For children ages 2 to 6" },
  ],

  // Services page: "A Better Approach to ABA Therapy" and "Your Extraordinary Child Needs an Extraordinary Plan"
  approach: {
    title: "A better approach to ABA therapy",
    body: "Every child on the spectrum is unique, with different behaviors, struggles and strengths, and those change as they grow. That is why there is no one-size-fits-all plan at Arches. Parents, BCBAs and behavior technicians work as one team, and we keep adjusting the plan to fit your child's ever expanding world.",
    photo: {
      src: t("approach-feelings.jpg"),
      alt: "A therapist holding up a sad face drawing while a little girl points to a happy face card",
    },
    points: [
      ["One-on-one, all day", "Full-time, in-clinic therapy with behavior technicians and BCBAs. Our technicians work one-on-one with every child."],
      ["Parents at the table", "Bi-monthly parent and therapist collaboration meetings, plus strategies you can use at home and in everyday family life."],
      ["Plans that grow with your child", "Individualized treatment plans that we adjust based on feedback and collaboration, so therapy keeps fitting where your child is."],
      ["From clinic to home to school", "Resources and support for carrying new skills home, and for the move into a school environment."],
    ],
  },

  // Names, roles and bios from /meet-the-team, condensed
  team: {
    title: "Meet the Arches team",
    intro: "Clinicians who built this clinic around what they have seen work, and leadership that believes supported therapists give children their best.",
    style: "portrait",
    people: [
      {
        name: "Rick Conway",
        role: "CEO",
        photo: t("team-rick-conway.jpg"),
        alt: "Rick Conway, CEO of Arches ABA Therapy",
        bio: "Building a clinician-focused model for Arches, after 40 years helping companies make the changes they needed to reach their goals.",
      },
      {
        name: "Renee McCarthy",
        role: "Chief Operating Officer",
        photo: t("team-renee-mccarthy.jpg"),
        alt: "Renee McCarthy, Chief Operating Officer",
        bio: "An LSU graduate with decades of experience running businesses, now dedicated to helping Arches change the lives of children with autism.",
      },
      {
        name: "Jordan Conway, BCBA, LBA",
        role: "Clinic Director, Covington",
        photo: t("team-jordan-conway.jpg"),
        alt: "Jordan Conway, Clinic Director",
        bio: "A special education teacher who became a BCBA after hearing parents' frustration with too few clinics and long waitlists. Master's in ABA from Ball State.",
      },
      {
        name: "Mari Fayard",
        role: "Clinic Operations & Training Manager",
        photo: t("team-mari-fayard.jpg"),
        alt: "Mari Fayard, Clinic Operations and Training Manager",
        bio: "Part of Arches since the very beginning. She started as a behavior technician and now supports our staff, operations and training.",
      },
      {
        name: "Kayla DiMartino, BCBA",
        role: "Senior BCBA, Covington",
        photo: t("team-kayla-dimartino.jpg"),
        alt: "Kayla DiMartino, Senior BCBA",
        bio: "A former special education teacher in St. Tammany Parish schools, BCBA and LBA since 2019, with a Level 1 credential in PFA and SBT.",
      },
      {
        name: "Tara Williams, BCBA",
        role: "Senior BCBA",
        photo: t("team-tara-williams.jpg"),
        alt: "Tara Williams, Senior BCBA",
        bio: "In ABA since 2018, inspired by the difference therapy made for her cousin. Especially dedicated to teaching communication.",
      },
      {
        name: "Grace Bond",
        role: "BCBA",
        photo: t("team-grace-bond.jpg"),
        alt: "Grace Bond, BCBA",
        bio: "Started at Arches as a behavior technician and became a BCBA after her master's from Ball State in 2025. Loves a play-based, naturalistic approach.",
      },
      {
        name: "Michelle Gagne, BCBA",
        role: "BCBA",
        photo: t("team-michelle-gagne.jpg"),
        alt: "Michelle Gagne, BCBA",
        bio: "Came to ABA from work as a paralegal and financial advisor, and believes early intervention builds the foundation for the teenage and adult years.",
      },
      {
        name: "Haley Moon",
        role: "BCBA",
        photo: t("team-haley-moon.jpg"),
        alt: "Haley Moon, BCBA",
        bio: "Grew from RBT to lead therapist to BCBA and LBA in 2024. Focused on compassionate care that honors each child's consent and assent.",
      },
      {
        name: "Laken Buckingham",
        role: "Client Services Coordinator",
        photo: t("team-laken-buckingham.jpg"),
        alt: "Laken Buckingham, Client Services Coordinator",
        bio: "With Arches since before the clinic opened in May 2023, and a main point of contact for families on scheduling and coordination.",
      },
    ],
  },

  // About page "Learning From Our Past to Give Your Child a Better Future", plus the core mission from Rick Conway's bio
  story: {
    eyebrow: "Our story",
    title: "Learning from our past to give your child a better future",
    paragraphs: [
      "As clinicians, we have seen what works and what doesn't. So we designed our clinic around those experiences, to give children better therapy, parents better collaboration and therapists better support.",
      "We have watched clinicians struggle with huge caseloads, long days of travel and a job that does not set them or their clients up to succeed. When clinicians are supported and given a voice, they are better equipped to do their job and have more to give your child and your family. That is the core mission of Arches ABA Therapy.",
      "When everyone is happy and working together toward a common goal, a child is able to thrive in therapy, at home and in school.",
    ],
    photo: {
      src: t("team-rick-conway.jpg"),
      alt: "Rick Conway, CEO of Arches ABA Therapy",
      caption: "Rick Conway, CEO",
      position: "50% 30%",
    },
  },

  services: {
    layout: "stack",
    draft: true,
    // Home: "Individual Therapy, Peer Play, Group Services"; About: "a combination of individual therapy, peer play, and group services"
    title: "A full day of therapy in one place",
    intro: "Full-time, in-clinic ABA that combines individual therapy, peer play and group services, with training and support for your whole family.",
    items: [
      {
        id: "individual",
        short: "Individual therapy",
        title: "One-on-one ABA therapy, all day",
        body: "Your child works one-on-one with a behavior technician, guided by a BCBA, on developing and expanding language, daily living skills and social skills.",
        photo: t("svc-individual.jpg"),
        alt: "A little girl holding a bright green spiky sensory ball in both hands",
      },
      {
        id: "peer-play",
        short: "Peer play",
        title: "Play alongside other children",
        body: "Peer play is part of every child's day at Arches, so the communication and social skills learned one-on-one get practiced with other children.",
        photo: t("svc-peer-play.jpg"),
        alt: "A smiling toddler crawling under a wooden rainbow arch in a playroom",
      },
      {
        id: "social-skills",
        short: "Social skills group",
        title: "Group services and social skills",
        body: "Group therapy encourages social skills development, with children working and playing together under the guidance of our team.",
        photo: t("svc-group.jpg"),
        alt: "A little girl in a yellow dress standing in a playroom with a small table, chairs and a wooden climbing ramp",
      },
      {
        id: "parent-training",
        short: "Parent training",
        title: "Training and support for parents",
        body: "Parents and caregivers are essential members of the treatment team. Bi-monthly collaboration meetings and training help you carry new skills into your home and everyday family life.",
        photo: t("svc-parent-training.jpg"),
        alt: "A father helping his toddler wash her hands at the bathroom sink",
      },
      {
        id: "school",
        short: "School readiness",
        title: "Getting ready for school",
        body: "Working together with your family, we prepare your child for the move into a school environment and for continued growth after Arches.",
        photo: t("svc-school.jpg"),
        alt: "A young boy in a striped shirt concentrating on a colorful fidget toy",
      },
    ],
  },

  steps: {
    title: "Here's how to get started",
    intro: "From your first form to the first day of school, we walk with your family the whole way.",
    items: [
      { title: "Fill out our intake form", body: "Share a few details about your child to join our waitlist, and we will contact you about the next steps." },
      { title: "Onboarding for child and parent", body: "We meet with you and your child to learn about their needs and your home life, and build an individual treatment plan." },
      { title: "Full-time ABA therapy", body: "Your child is enrolled in full-time, one-on-one therapy, and we collaborate with your family on support and resources." },
      { title: "Transition into school", body: "Working together, we prepare your child for a school environment and continued growth." },
    ],
  },

  where: {
    title: "One clinic in Covington, open to the whole Northshore",
    body: "Our clinic is on North Third Street in Covington, and families come to us from across the Northshore and the Greater New Orleans area.",
    office: { label: "Arches ABA Therapy clinic", lines: ["19374 North Third St", "Covington, LA 70433"] },
    extra: "Language assistance is available. All requests for interpretation or translation are accommodated.",
    photo: {
      src: t("where-table.jpg"),
      alt: "A smiling therapist with a clipboard sitting beside a little girl who builds with colorful pegs",
    },
  },

  // Copied word for word from the homepage, "Read What Others are Saying..."
  reviews: {
    title: "Read what others are saying",
    intro: "Parents of children who have been through our program, in their own words.",
    items: [
      {
        quote: "My son was at Arches for a little under 2 years. He is now 5 and started kindergarten this August. Without the team at Arches, my son wouldn’t be where he is today. He is thriving in Kindergarten because of his time at Arches.",
        name: "LZ",
        detail: "former client’s parent",
      },
      {
        quote: "Arches ABA Therapy has been such a blessing for our family. The growth and confidence our son has gained from his time there has been amazing to watch.",
        name: "Kaitlyn",
        detail: "former client's mother",
      },
      {
        quote: "My little guy has made such huge progress since being with Arches. I couldn’t thank them enough for all that they do for the autism community and my child.",
        name: "Parent",
      },
    ],
  },

  order: ["proofs", "approach", "team", "story", "services", "reviews", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "What ages do you work with?",
      a: "Our clinic works with children ages 2 to 6. Other clinics provide therapy for school-age children and adults with autism.",
    },
    {
      q: "What does ABA therapy look like at Arches?",
      a: "Full-time, in-clinic therapy focused on developing and expanding language, daily living skills and social skills. We work with parents to collaborate, communicate and use the same strategies at home.",
    },
    {
      q: "What is the client-to-therapist ratio?",
      a: "One-on-one. Our behavior technicians work one-on-one with each child and closely with our BCBAs to plan and carry out therapy.",
    },
    {
      q: "What is the Parent Responsibility Agreement?",
      a: "Parents and caregivers are essential members of your child's treatment team. The agreement sets out how we work together so your child succeeds in the clinic, at home and in other social and educational spaces.",
    },
    {
      q: "Can my child still receive other services?",
      a: "Absolutely. Many of our clients receive other therapies, and where possible we collaborate with those providers so the services complement one another.",
    },
    {
      q: "How soon can we get started?",
      a: "The first step is our intake form. We contact you as soon as space allows to begin onboarding.",
    },
    {
      q: "Is Arches accredited?",
      a: "Yes. Arches ABA Therapy holds BHCOE Accreditation from Jade Health, awarded to ABA providers that meet high clinical and operational standards.",
    },
    {
      q: "Do you offer language assistance?",
      a: "Yes. If English is not your primary language, we provide interpretation, oral or signed, and written translation. All requests are accommodated.",
    },
  ],

  start: {
    title: "Reserve your child's place",
    body: "Tell us about your child and our team will contact you with the next steps. Questions first? Call 504-444-3647 or email info@archesaba.com.",
    formTitle: "Tell us about your child",
    formIntro: "For families looking for ABA therapy for a child ages 2 to 6.",
  },

  footer: [
    ["Services", ["Individual therapy", "Peer play", "Social skills group", "Parent training", "School readiness"]],
    ["Our clinic", ["Covington", "The Northshore", "Greater New Orleans"]],
    ["About", ["Meet the team", "Our story", "FAQ", "Join our team", "Blog", "Contact"]],
  ],
  copyrightName: "Arches ABA Therapy",
  previewNote:
    "The team photos are your own, from your Meet the Team page, cropped a little closer. The other photos are the stock images already on your site, standing in until we can use photos of your Covington clinic. Parent quotes are copied from your homepage.",
};

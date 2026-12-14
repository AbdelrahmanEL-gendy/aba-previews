import type { Tenant } from "./types";

// Facts read from proabatherapy.org on Dec 12 2026: home, /about (About ProABA), /services,
// /blank-page (Our Clinic), /about-1 (Meet Our Team), /faq, /about-3 (Developmental Evaluations),
// /about-5 (Commitment to Quality), /diversity-p (Our Mission and Diversity), /contact, /contact-1
// (Join Our Team) and /general-4 (staff training). Those are every page in their sitemap.
// The site names no insurers: it says many plans cover ABA, that they work with all Ohio Medicaid
// programs and offer a sliding fee for self-pay, so that is all the FAQ says. Evaluations are on
// hold as of May 2026 (their services page and FAQ), so they are only mentioned in the FAQ.
// The site lists both "Suite 118 (Main Office)" and "Suite 119", so no suite number is shown here.
// The ACQ accreditation comes from the full-accreditation seal in their footer (links to
// autismcommission.org). There are no reviews on the site, so `reviews` is left out.
// Photos: the six clinic photos from their Our Clinic page (empty rooms, no people) and their logo
// (a white-background PNG, background removed here), each used once on the page. Unsplash
// placeholders: parent training (tWzZNhp2dhQ), school and community (vOpkxzkJx9I), and, added Dec 14,
// the hero (photo-1758598737516-ffd38ba74838, a woman and a boy drawing), the approach photo
// (photo-1758598737547-666bce663667, the same pair building with blocks) and the story photo
// (photo-1611957082175-f86766b052ba, a toddler at a wooden abacus). The team has no photos on the
// site, so the skin shows the owners as cards and everyone else as a names-and-roles directory.
// Team names follow the site's headings; three bios use a different surname or first name (see
// NOTES.md), so bios here avoid surnames. Values and their one-line descriptions are from /diversity-p.
// Socials: Facebook and LinkedIn, linked in the footer of every page. The ACQ seal is their footer badge.
// Service descriptions are condensed from their services page for them to review.

const t = (p: string) => `/t/progressive-aba/${p}`;

export const progressiveAba: Tenant = {
  slug: "progressive-aba",
  name: "Progressive ABA Therapy Group",
  source: "https://www.proabatherapy.org",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 339, height: 93, alt: "Progressive ABA Therapy Group" },
  motif: "plain",
  font: "dmsans",
  theme: {
    brand: "#2c1362",
    onBrand: "#ffffff",
    onBrandMuted: "#dccff5",
    brandDeep: "#5123b4",
    soft: "#f4f0fc",
    accent: "#d779f7",
    accentHover: "#e08ff9",
    onAccent: "#2c1362",
    accentSoft: "#f9edfe",
    ink: "#1f1638",
    ink2: "#574d6b",
    line: "#e3dcf2",
    // a near-neutral ink with a violet cast, so purple stays the accent instead of the whole page
    deep: "#1b1726",
    onDeepMuted: "#cfc8dd",
  },

  contact: {
    phone: "330-991-9117",
    phoneHref: "tel:+13309919117",
    email: "therapy@proaba.org",
    fax: "330-532-0042",
    address: ["5500 Market Street", "Boardman, OH 44512"],
  },
  primaryAction: "Schedule a free consultation",

  nav: [
    { href: "#gallery", label: "Our clinic" },
    { href: "#services", label: "Services" },
    { href: "#story", label: "About us" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    lead: "Helping hands for a",
    highlight: "brighter future",
    sub: "Individualized, evidence-based ABA therapy for children and young adults ages 2 to 21, in our Boardman clinic, at home, at school and in the community.",
    background: {
      src: t("stock-drawing.jpg"),
      alt: "A woman and a young boy smiling at each other as they draw at a low table (placeholder photo)",
      position: "60% 40%",
      mobilePosition: "58% 40%",
    },
    finderTitle: "Where we provide care",
  },

  areas: [{ name: "Mahoning County" }, { name: "Trumbull County" }, { name: "Columbiana County" }],
  settings: [
    { icon: "pin", label: "In our Boardman clinic" },
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
  ],

  proofs: [
    { icon: "award", label: "Fully accredited by the Autism Commission on Quality" },
    { icon: "users", label: "Led by a doctoral-level BCBA and licensed psychologist" },
    { icon: "heart", label: "ABA for ages 2 to 21, serving families since 2019" },
    { icon: "shield", label: "We work with all Ohio Medicaid programs" },
  ],

  gallery: {
    eyebrow: "Our clinic",
    title: "Take a look inside our Boardman clinic",
    intro: "Individual treatment rooms, an exercise area, a vocational area, an assessment area, a common area for breaks and group activities, and a gross motor and play area for children.",
    items: [
      {
        src: t("clinic-play-area.jpg"),
        alt: "A long play room with hula hoops, stepping stones, a play tunnel, a small slide and alphabet mats on the carpet",
        caption: "Gross motor and play area",
        position: "50% 55%",
      },
      {
        src: t("clinic-table-room.jpg"),
        alt: "A green child-sized table and chairs with toys on the shelf behind it",
        caption: "Treatment room",
        position: "50% 62%",
      },
      {
        src: t("clinic-floor.jpg"),
        alt: "The open clinic floor with red cubbies, blue partition boards and small work tables",
        caption: "Open clinic floor",
        position: "50% 55%",
      },
    ],
  },

  approach: {
    title: "Progressive, not the status quo",
    body: "We believe in a team approach to treatment and problem solving. Our goal is effective therapy for your child, while teaching you the skills you need to help your child reach goals now and in the future. Our therapists stay up to date on current research, so treatment decisions keep moving forward.",
    photo: {
      src: t("stock-building.jpg"),
      alt: "A woman and a young boy building a tower of colorful blocks together at a table (placeholder photo)",
    },
    points: [
      ["A team around your child", "Board Certified Behavior Analysts at the master's and doctoral level supervise every program, working with Registered Behavior Technicians, you and your family."],
      ["Skills for parents too", "Parent training helps you communicate with your child, manage difficult behaviors and promote learning at home."],
      ["Shaped to your child", "Treatment is individualized from your child's progress and molded to fit your child's specific strengths and weaknesses."],
      ["Quality we measure", "Parent satisfaction surveys, open staff feedback and internal audits of records and treatment integrity keep our work accountable."],
    ],
  },

  values: {
    title: "What guides our work",
    items: [
      "Commitment to service: We are committed to providing evidence-based services and value the betterment of our clients above all else.",
      "Commitment to ethics: We follow ethical guidelines in our commitment to service to clients and in our actions with others.",
      "Communication: We communicate effectively with clients, their families, and others to identify issues and develop solutions together.",
      "Adaptability: We are flexible with our work and meet clients and their families where they are.",
    ],
  },

  services: {
    title: "ABA therapy that fits your child's goals",
    intro: "From focused goals a few hours a week to a full-day program in our clinic, with parents, schools and the community part of the plan.",
    draft: true,
    items: [
      {
        id: "comprehensive",
        short: "Comprehensive ABA",
        title: "Comprehensive ABA in our clinic",
        body: "Treatment across cognitive skills, communication, social skills, attending and behavior management. Comprehensive ABA typically takes place on-site in our clinic, for 25 to 40 hours per week.",
        photo: t("clinic-floor-tables.jpg"),
        alt: "Green work tables and chairs on the open clinic floor, with colorful partition boards behind them",
      },
      {
        id: "focused",
        short: "Focused ABA",
        title: "Focused ABA for specific goals",
        body: "Treatment for specific goals such as communication, social skills or reducing inappropriate behaviors. Focused ABA can take place on-site or in your home, and usually requires 10 to 25 hours per week.",
        photo: t("clinic-treatment-room.jpg"),
        alt: "A treatment room with a desk, two small red chairs and a bean bag",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training, in person or by telehealth",
        body: "Better ways to communicate with your child, manage difficult behaviors and promote learning. Parent training is often part of focused and comprehensive ABA, but can also happen on its own, and can be offered by secure telehealth anywhere in Ohio.",
        photo: t("svc-parents.jpg"),
        alt: "A father giving his toddler a high five in a bright living room (placeholder photo)",
      },
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills groups",
        body: "Groups meet one to two times per week to build socialization skills. Goals are individualized for each participant, and treatment happens alongside other clients of a similar age.",
        photo: t("clinic-classroom.jpg"),
        alt: "A blue kidney table with small chairs in a bright learning room",
      },
      {
        id: "school",
        short: "School and community",
        title: "Support at school and in the community",
        body: "Medically necessary ABA in settings such as schools and the community, to address core symptoms of autism. Our BCBAs also provide contracted services with local school districts.",
        photo: t("svc-school.jpg"),
        alt: "A group of boys drawing together at a classroom table (placeholder photo)",
      },
    ],
  },

  story: {
    eyebrow: "About ProABA",
    title: "Why we're called Progressive",
    paragraphs: [
      "Progressive ABA Therapy Group has served families in Boardman since it opened in 2019. It is led by its co-owners, Dr. Kris Brown and Mary Brown, who both earned their Master of Science degrees in Applied Behavior Analysis at Youngstown State University and share a commitment to evidence-based care, academic research and clinical excellence.",
      "We believe in molding our approach to fit the specific strengths and weaknesses of every child. Our therapists stay up to date on current research, so treatment decisions are progressive and don't just maintain the status quo.",
      "Our team has presented at state and national conferences, published peer-reviewed research and taught graduate-level university courses. Several of our supervisors started here as interns and technicians.",
      "Outside the clinic, Kris and Mary are the proud parents of four boys.",
    ],
    photo: {
      src: t("stock-abacus.jpg"),
      alt: "A toddler moving colorful beads along a wooden abacus (placeholder photo)",
      position: "50% 16%",
    },
    signoff: { name: "Kris & Mary Brown", role: "Co-Owners, Progressive ABA Therapy Group" },
  },

  voice: {
    quote: "We hope the therapy process will be personally enriching for everyone involved including the client, their families, and our staff.",
    name: "Progressive ABA Therapy Group",
    role: "Our mission",
  },

  team: {
    title: "Meet our team",
    intro: "Board Certified Behavior Analysts, a licensed clinical psychologist and the office team behind every family's care, serving patients since 2019.",
    people: [
      {
        name: "Kris Brown, Psy.D., BCBA-D, COBA, LP",
        role: "Co-Owner",
        bio: "A licensed psychologist and doctoral-level BCBA who has published in Behavior Analysis in Practice and mentors students on to their BCBA and doctorates.",
      },
      {
        name: "Mary Brown, MS, BCBA, COBA",
        role: "Co-Owner and Chief Clinical Officer",
        bio: "Taught graduate ABA coursework at Youngstown State and focuses on early intervention, helping toddlers build communication, social and play skills.",
      },
      {
        name: "Katie DiCola, MS, BCBA, COBA",
        role: "Lead BCBA, Clinical Supervisor",
        bio: "A BCBA for 8 years, giving clinical insight to other supervisors and working with clients of all ages.",
      },
      {
        name: "Christina Cole, MS, BCBA, COBA",
        role: "Clinic Manager",
        bio: "Here since Progressive opened in 2019, with 15 years working with children with special needs.",
      },
      {
        name: "Michalina Jones, MEd, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "A BCBA for 12 years who has presented workshops on assessment, communication and safety.",
      },
      {
        name: "Tricia Breegle, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "Has taught graduate-level practical courses in the ABA program at Youngstown State.",
      },
      {
        name: "David Chilkotowsky, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "Fifteen years with children with developmental delays and behavioral needs.",
      },
      {
        name: "Bailey Figinsky, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "Started at Progressive as an intern and is now pursuing a doctorate in clinical psychology.",
      },
      {
        name: "Greg Hogate, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "Supervises clients ages 5 to 16, after a bachelor's in neuroscience from Furman University.",
      },
      {
        name: "Sierra Schneggenburger, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "Co-authored a review on pairing procedures and emergent language with Dr. Kris Brown.",
      },
      {
        name: "Jake Seamons, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "Was a technician at Progressive for 3 years before becoming a BCBA here.",
      },
      {
        name: "Anne Sayre, MS, BCBA, COBA",
        role: "Clinical Supervisor, Coordinator of RBT Development",
        bio: "Makes sure every technician has the support they need to be successful.",
      },
      {
        name: "Tyler Engleman, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "A former graduate intern at Progressive, now supervising children across the spectrum.",
      },
      {
        name: "Gillian Stilson, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "A former preschool teacher with 6 years of experience working with children.",
      },
      {
        name: "Chase Carpenter, MS, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "Has worked with clients in clinics, homes and residential settings in Michigan and Ohio.",
      },
      {
        name: "Justin Flick, MA, BCBA, COBA",
        role: "Clinical Supervisor",
        bio: "A BCBA for 5 years with a specialization in Organizational Behavior Management.",
      },
      {
        name: "Vincent Trolio, MA, BCBA",
        role: "Clinical Supervisor",
        bio: "Was a BCaBA at Progressive while completing his master's degree.",
      },
      {
        name: "Andrew Durig",
        role: "Safety and Operations Coordinator",
        bio: "A former RBT here, now a certified Safety Care trainer for our team.",
      },
      {
        name: "Melanie Vallinger",
        role: "Office Administrator",
        bio: "Answers incoming calls, handles admissions inquiries and helps new RBTs get started.",
      },
      {
        name: "Gloria Vallinger",
        role: "Billing Manager",
        bio: "More than 20 years as a medical biller, working with insurers so care continues.",
      },
    ],
  },

  steps: {
    title: "Getting started with ProABA",
    intro: "It starts with a free initial consultation, where you can ask questions and talk through treatment options.",
    items: [
      { title: "Reach out", body: "Call 330-991-9117 or email therapy@proaba.org to schedule a free initial consultation." },
      { title: "Talk through funding", body: "We work with you to check your insurance, Ohio Medicaid, scholarships or grants, and your overall out of pocket costs." },
      { title: "Visit and meet our team", body: "Schedule a visit to see our on-site clinic and meet the team who would work with your child." },
      { title: "A plan for your child", body: "Focused or comprehensive ABA, individualized from your child's progress and your family's goals." },
    ],
  },

  where: {
    title: "Find us on Market Street in Boardman",
    body: "Comprehensive ABA happens in our on-site clinic. Focused ABA, parent training and school and community services reach families across Trumbull, Mahoning and Columbiana Counties.",
    office: {
      label: "Clinic and main office",
      lines: ["5500 Market Street", "Boardman, OH 44512"],
    },
    extra: "Supervision and parent training can also be offered by secure telehealth, to reduce barriers to care for families within the state of Ohio.",
  },

  order: ["proofs", "gallery", "services", "approach", "values", "story", "team", "voice", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied behavior analysis is a treatment based on principles of learning such as reinforcement, shaping, chaining and prompting. Complex skills are broken down and taught in small steps to help promote success, and ABA is also used to help reduce behaviors that are not appropriate or pose a risk to safety.",
    },
    {
      q: "What do BCBA, COBA and RBT mean?",
      a: "A Board Certified Behavior Analyst (BCBA) is certified at the master's level to practice ABA, manages your child's treatment and supervises direct care staff. A Certified Ohio Behavior Analyst (COBA) is licensed to practice ABA in Ohio. A Registered Behavior Technician (RBT) works 1 on 1 with your child, directly implementing ABA therapy.",
    },
    {
      q: "Who do you work with?",
      a: "Clients from 2 up to 21 years of age with autism spectrum disorder and other co-occurring developmental disorders such as ADHD, intellectual delays and behavior disorders, in homes, our clinic, schools and the community.",
    },
    {
      q: "How do I pay for services?",
      a: "Many health insurance plans include ABA therapy as a covered benefit, and we work with you to determine your eligibility and overall out of pocket costs. We work with all Ohio Medicaid programs. Without insurance coverage, scholarships or grants may be available, and we offer a sliding fee schedule for self-pay services.",
    },
    {
      q: "Is Progressive ABA a school?",
      a: "No. We are a treatment center that provides medically necessary services to children with autism spectrum disorder. Many clients attend for 25 to 40 hours per week when parents choose Progressive ABA instead of a traditional school placement, to receive intense therapeutic services.",
    },
    {
      q: "Do you offer diagnostic evaluations?",
      a: "Our neurodevelopmental evaluations are conducted and supervised by Dr. Kris Brown, Psy.D., a licensed psychologist in Ohio. As of May 2026, these evaluations are on hold and not being scheduled.",
    },
    {
      q: "How do I get started?",
      a: "Call 330-991-9117 or email therapy@proaba.org to schedule a free initial consultation, where we answer your questions and discuss treatment options.",
    },
  ],

  start: {
    title: "Let's talk about your child",
    body: "Tell us a little about your family and our team will reach out to schedule a free initial consultation and talk through treatment options.",
    formTitle: "Schedule a free consultation",
    formIntro: "Leave your details and our office will contact you.",
  },

  footer: [
    ["Services", ["Comprehensive ABA", "Focused ABA", "Parent training", "Social skills groups", "School and community"]],
    ["Families", ["FAQ", "New client paperwork", "Parent handbook", "Patient rights and responsibilities", "Contact us"]],
    ["About", ["About ProABA", "Our clinic", "Meet our team", "Commitment to quality", "Our mission and diversity", "Join our team"]],
  ],
  copyrightName: "Progressive ABA Therapy Group",
  previewNote: "Your logo, the ACQ seal and the clinic photos are from your own website. The hero, approach, story, parent training and school and community photos are Unsplash placeholders, and your team is listed by name and role until we have headshots.",

  socials: [
    { network: "facebook", href: "https://www.facebook.com/proabatherapy/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/progressive-aba-therapy-group-llc" },
  ],
  badges: [{ name: "Autism Commission on Quality", logo: t("badge-acq.png"), detail: "Full accreditation" }],
};

import type { Tenant } from "./types";

// Facts read from encaba.com on Dec 12 2026: home, /about, /spotlight, /services, /enrollment,
// /contact, /locations, /consultation, /employment and the /blog-3-1 index (every page in their
// sitemap). Team names and roles are from /about; the owners' story and the voice quote are from
// the founder Q&A on /spotlight. The site publishes no family reviews, so there is no reviews block.
// Every photo is their own (clinic photos from the home and /services pages, headshots from /about,
// the owners' photo from /spotlight). Service copy is condensed from /services for them to review.
// Full facts and photo log: aba-previews-src/enc-aba/NOTES.md

const t = (p: string) => `/t/enc-aba/${p}`;

export const encAba: Tenant = {
  slug: "enc-aba",
  name: "ENC ABA",
  source: "https://encaba.com",
  readOn: "Dec 12 2026",

  logo: { src: t("logo.png"), width: 600, height: 627, alt: "ENC ABA" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#286181",
    onBrand: "#ffffff",
    onBrandMuted: "#d6eaf3",
    brandDeep: "#286181",
    soft: "#eaf4f9",
    accent: "#63afe5",
    accentHover: "#4fa2dd",
    onAccent: "#0c2b3c",
    accentSoft: "#e3f1fb",
    ink: "#13303f",
    ink2: "#4a6170",
    line: "#d4e5ee",
    deep: "#074761",
    onDeepMuted: "#c3dfeb",
  },

  contact: {
    phone: "(252) 777-3140",
    phoneHref: "tel:+12527773140",
    email: "info@encaba.com",
    fax: "(833) 487-1086",
    address: ["3710A John Platt Dr.", "Morehead City, NC 28557"],
  },
  primaryAction: "Free consultation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Team" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their homepage headline: "Compassionate ABA on the Carolina Coast"
    lead: "ABA on the",
    highlight: "Carolina Coast",
    sub: "Compassionate ABA therapy for children with autism and their families, supporting progress toward individual goals at our clinics in Morehead City, Bayboro and Hubert.",
    background: {
      src: t("hero-swing.jpg"),
      alt: "A smiling boy sitting in a blue sensory swing in the ENC ABA gym",
      position: "center 80%",
    },
    photos: [
      {
        src: t("slide.jpg"),
        alt: "A boy coming down the blue slide in the ENC ABA play room",
        position: "center 45%",
      },
      {
        src: t("gym.jpg"),
        alt: "A boy balancing along stepping stones under the PLAY sign in the clinic gym",
        position: "center 45%",
      },
    ],
    finderTitle: "Find your nearest clinic",
  },

  areas: [{ name: "Morehead City" }, { name: "Bayboro" }, { name: "Hubert" }],
  settings: [
    { icon: "heart", label: "At the clinic" },
    { icon: "clock", label: "Focused or comprehensive hours" },
    { icon: "users", label: "With parent and caregiver training" },
  ],

  proofs: [
    { icon: "pin", label: "Clinics in Morehead City, Bayboro and Hubert" },
    { icon: "shield", label: "In-network with most major insurance funders" },
    { icon: "school", label: "Led by a BCBA and former special education teacher" },
    { icon: "award", label: "BACB Certified ACE Providers on staff" },
  ],

  approach: {
    title: "Progress toward individual goals",
    body: "Our mission is to provide quality Applied Behavior Analysis services to individuals with autism and their families by recognizing each person's unique qualities and abilities and supporting progress toward their individual goals. We strive to be a place where people feel valued and can step into their purpose and fulfillment.",
    photo: {
      src: t("table-play.jpg"),
      alt: "A boy in a red hoodie building with colorful blocks at a small table in the clinic",
    },
    points: [
      ["Focused or comprehensive care", "Based on your child's level of diagnosis and needs, ABA is delivered at a focused (10 to 25 hours a week) or comprehensive (25 to 40 hours a week) intensity."],
      ["Room to move and play", "Our clinic space has a gym, swings, a sensory walk, a sensory room and a mock classroom, so your child can move, play and learn."],
      ["Parents and caregivers as partners", "Workshops give you 1:1 training on ABA principles you can carry into home, school and community life."],
      ["Early intervention", "Early intervention is key to progress in communication, social skills and behavior. Together we can make a positive difference, one wave at a time."],
    ],
  },

  values: {
    title: "The values we work by",
    // "Name: line" pairs; each line is condensed from that value's own sentence on their home page
    items: [
      "Generosity: We generously offer our time, knowledge and resources to enrich the lives of our learners and their families.",
      "Integrity: We uphold the highest standards of honesty, ethics and transparency in all our actions.",
      "Honor: We celebrate the unique qualities and strengths of each individual and honor their personal journey.",
      "Connection: We cultivate strong, meaningful relationships among our clients, families and staff.",
      "Respect: We treat everyone with dignity, empathy and understanding.",
    ],
  },

  where: {
    title: "Clinics across coastal North Carolina",
    body: "Morehead City offers clinic-based services for families in Carteret County, Bayboro offers clinic and school-based services, and Hubert is our newest clinic, bringing clinic-based services to Onslow County.",
    // "Place: detail" lines render as one row each
    office: {
      label: "Our clinics",
      lines: [
        "Morehead City: 3710A John Platt Dr., Morehead City, NC 28557",
        "Bayboro: 14180 NC Hwy 55, Bayboro, NC 28515",
        "Hubert: 1537 Freedom Way Suite 2, Hubert, NC 28539",
      ],
    },
    extra: "Open Monday to Thursday 8:30am to 5:30pm, and Friday 8:30am to 3:30pm.",
  },

  story: {
    eyebrow: "Meet the owners",
    title: "Called to serve families on the coast",
    paragraphs: [
      "Jessica spent 11 years as a special education teacher before becoming a BCBA, and Joshua spent more than 20 years in business and finance, including years with a non-profit ministry, the last five as its Executive Financial Director. They opened ENC ABA together because they felt called to this area, to serve families impacted by autism and families as a whole.",
      "They wanted the freedom to put science-based practice to work without some of the barriers of school systems, and to build a place where staff are valued and can find their individual purpose.",
      "The most rewarding part is hearing from families about progress and milestones: siblings interacting in new ways, new words. Their hope is that families see ENC ABA as a place of refuge and hope, see meaningful change in their child, and one day finish services because their goals have been met.",
      "And they will do everything in their power not to let financial circumstances stand between a family and care.",
    ],
    photo: {
      src: t("owners.jpg"),
      alt: "Josh and Jess Harrison standing together outdoors under trees hung with Spanish moss",
      position: "center top",
    },
    signoff: { name: "Josh and Jess Harrison", role: "Owners" },
  },

  services: {
    title: "ABA, school consultation and professional development",
    intro: "Whether it's direct therapy, parent and caregiver trainings, social skills groups or support for your child's school, we've got you covered.",
    draft: true,
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "Applied Behavior Analysis",
        body: "An evidence-based practice that uses the science of behavior to build communication and reduce challenging behavior, delivered at a focused or comprehensive intensity.",
        photo: t("swing.jpg"),
        alt: "A boy in a red hoodie smiling from a blue sensory swing",
      },
      {
        id: "readiness",
        short: "School readiness",
        title: "School readiness program",
        body: "For pre-school aged children with autism. Our mock classroom gives the routine and structure of a school day, with 1:1 support to build the skills your child needs to access learning.",
        photo: t("classroom.jpg"),
        alt: "The mock classroom with a circle time chart on the wall and an alphabet rug on the floor",
      },
      {
        id: "social",
        short: "Social skills groups",
        title: "Social skills and sibling groups",
        body: "Children and adolescents practice social communication, social interaction and coping skills, with typically developing peers and siblings modeling age-appropriate play.",
        photo: t("sensory-walk.jpg"),
        alt: "A boy walking down the clinic's sensory walk past a painted rainbow",
      },
      {
        id: "parents",
        short: "Parent workshops",
        title: "Parent and caregiver workshops",
        body: "One-to-one training on ABA principles you can use in everyday life, and group workshops where parents can learn from and support one another.",
        photo: t("sequins.jpg"),
        alt: "A boy running his hands across a sequin sensory panel on the clinic wall",
      },
      {
        id: "schools",
        short: "School consultation and training",
        title: "School consultation and training",
        body: "Observations, functional behavior assessments and behavior intervention plans for schools, plus customizable workshops for educators and community groups, in person or virtually.",
        photo: t("sensory-room.jpg"),
        alt: "A boy in a hanging pod swing in the sensory room, with jellyfish lights overhead",
      },
    ],
  },

  steps: {
    title: "Your enrollment checklist",
    intro: "Four steps to getting started, and we make most of the calls for you.",
    items: [
      { title: "Contact us", body: "Ask us for intake paperwork, or have your physician send a referral. Your child needs an autism diagnosis from a diagnostic evaluation." },
      { title: "Physician order", body: "We contact your doctor for a physician order or prescription for ABA." },
      { title: "Benefits check", body: "We contact your insurance provider to verify your plan covers ABA and request authorization for an assessment." },
      { title: "Intake and assessment", body: "We contact you to schedule your child's intake and assessment." },
    ],
  },

  team: {
    title: "The people behind ENC ABA",
    intro: "Meet our executive, clinical leadership and administrative teams.",
    style: "portrait",
    people: [
      {
        name: "Jessica Harrison",
        role: "Owner, Executive Director, M.Ed, BCBA, LBA",
        photo: t("team-jessica.jpg"),
        alt: "Jessica Harrison",
        bio: "A special education teacher for 11 years before becoming a BCBA, Jessica has worked with children with disabilities for almost 20 years.",
      },
      {
        name: "Joshua Harrison",
        role: "Owner, Chief Executive Officer",
        photo: t("team-joshua.jpg"),
        alt: "Joshua Harrison",
        bio: "Over 20 years in business and finance, including 5 years as an Executive Financial Director, before opening ENC ABA with his wife.",
      },
      { name: "Stephanie Blair", role: "Clinical Director, BCBA, LBA", photo: t("team-stephanie-blair.jpg"), alt: "Stephanie Blair" },
      { name: "Chelsey Tennant", role: "Assistant Director of Training and Staff Development, BCBA, LBA", photo: t("team-chelsey-tennant.jpg"), alt: "Chelsey Tennant" },
      { name: "Stephanie Higgins", role: "Assistant Director of Compliance and QA, BCBA, LBA", photo: t("team-stephanie-higgins.jpg"), alt: "Stephanie Higgins" },
      { name: "Tracy Hopkins", role: "Clinical Administrator" },
      { name: "Windy Ballinger", role: "Compliance Coordinator" },
      { name: "Wendy McCain", role: "Facilities Coordinator" },
    ],
  },

  voice: {
    quote: "We are going to love your child like our own regardless of what they bring to the table.",
    name: "Jessica Harrison",
    role: "Owner and Executive Director",
  },

  order: ["proofs", "approach", "values", "where", "story", "services", "how", "team", "voice", "faq", "start"],

  faqs: [
    {
      q: "Which insurance do you accept?",
      a: "ABA services are covered by all insurance funders for children and adolescents diagnosed with autism. We are in-network with most major insurance funders, including NC Medicaid, BCBS NC, Aetna, Cigna (Evernorth) and Optum/UHC. Call us and we will check your plan.",
    },
    {
      q: "What do I need to get started?",
      a: "Your child needs an autism diagnosis from a diagnostic evaluation (F84.0 with severity level and tool, signed by an MD, PhD or PsyD). Contact us for intake paperwork or have your physician send a referral, and we take it from there with your doctor and insurance.",
    },
    {
      q: "How many hours a week will my child attend?",
      a: "It depends on your child's level of diagnosis and needs. Focused ABA is 10 to 25 hours a week, and comprehensive ABA is 25 to 40 hours a week.",
    },
    {
      q: "Do you have a waitlist?",
      a: "We currently have a waitlist for after school availability. These spots are limited and fill quickly. If your child is on the waitlist and you would like an update, email info@encaba.com. For services in Onslow County, mention Hubert as your location of interest on the consultation form.",
    },
    {
      q: "Do you work with schools?",
      a: "Yes. Our Bayboro location offers school-based services, and Jessica has provided consulting to school districts across eastern North Carolina since 2020: observations, functional behavior assessments, behavior intervention plans and environmental assessments. Our trainings for educators and community groups can be in person or virtual.",
    },
    {
      q: "What are your hours?",
      a: "Monday to Thursday 8:30am to 5:30pm, and Friday 8:30am to 3:30pm.",
    },
    {
      q: "Are you a faith-based organization?",
      a: "ENC ABA operates under Christian values and beliefs. We are an equal opportunity organization and will not allow discrimination based upon age, ethnicity, gender, national origin, disability, race, religion, sexual orientation, socioeconomic background, or any other status prohibited by applicable law.",
    },
  ],

  start: {
    title: "Let's begin this journey together",
    body: "Tell us a little about your child, and one of our team members will reach out to learn more about how we can help.",
    formTitle: "Free consultation",
    formIntro: "Complete the form and one of our team members will be in touch.",
  },

  footer: [
    ["Services", ["ABA therapy", "School readiness", "Social skills groups", "Parent workshops"]],
    ["Locations", ["Morehead City", "Bayboro", "Hubert"]],
    ["ENC ABA", ["Our team", "FAQ", "Contact"]],
  ],
  copyrightName: "ENC ABA",

  // From encaba.com/enrollment: the copy names NC Medicaid, BCBS NC, Aetna, Cigna (Evernorth) and
  // Optum/UHC, and the logo strip on the same page adds Trillium. Logos are theirs, from that strip.
  insurance: {
    title: "Insurance we accept",
    intro: "ABA services are now covered by all insurance funders for children and adolescents diagnosed with autism, and we are in-network with most major funders.",
    items: [
      { name: "NC Medicaid" },
      { name: "BCBS NC", logo: t("ins-bcbs.png") },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Cigna (Evernorth)", logo: t("ins-evernorth.png") },
      { name: "Optum/UHC", logo: t("ins-optum.png") },
      { name: "Trillium Health Resources", logo: t("ins-trillium.png") },
    ],
    note: "We contact your insurance provider for you to verify your benefits and request authorization.",
  },
  // Linked in their site header and footer
  socials: [
    { network: "facebook", href: "https://www.facebook.com/profile.php?id=100086381495473" },
    { network: "instagram", href: "https://www.instagram.com/enc.aba/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/enc-aba/" },
  ],
  // The ACE seal in their home page footer
  badges: [{ name: "BACB Authorized Continuing Education Provider", logo: t("badge-ace.png"), detail: "ACE Provider" }],
  previewNote: "Every photo here is from your current site.",
};

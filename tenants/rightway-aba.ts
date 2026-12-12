import type { Tenant } from "./types";

// Facts read from rightwayaba.com on Dec 12 2026: home, /about, /about-rachelle-wisotsky, /services (in-home),
// /center-based-services, /insurance, /contact, /intake, /service-areas, /careers, /partner-with-us and the
// Jersey City, Piscataway, Paramus and Tinton Falls location pages.
// Ages are left out: the homepage says 2 to 18, the footer 2-17 and the Jersey City page 2-12.
// Centers: /center-based-services lists five (Paramus, Piscataway and Tinton Falls inside We Rock the Spectrum,
// Jersey City inside Little Milestones for Small Discoveries, Pompton Plains inside So Big Child Development
// Partnership). The homepage lists the first four only; all five are shown here, with their hosts in the FAQ.
// Real photos: the Paramus (Bergen) and Piscataway center photos from /center-based-services, and the About page
// headshots (Rachelle's purple-background headshot is the file named "Avi-Wisotsky"; Kristine's is the image
// that follows her section). The "Monmouth" center photo was skipped: its mural shows the Dubai skyline.
// The service, approach and family pictures are the illustrations already used on their own site (they look
// AI-generated); no stock photos were added.
// Reviews are Google reviews quoted on their homepage, copied exactly. Emily Melendez's is one paragraph of a
// longer review (the rest has an em dash and ends in an exclamation mark). Rosie Lisa's is skipped (garbled text).

const t = (p: string) => `/t/rightway-aba/${p}`;

export const rightwayAba: Tenant = {
  slug: "rightway-aba",
  name: "RightWay ABA",
  source: "https://rightwayaba.com",
  readOn: "Dec 12 2026",

  // Their transparent colour logo: purple R with dark purple lettering, for light backgrounds
  logo: { src: t("logo.png"), width: 623, height: 189, alt: "RightWay ABA" },
  motif: "plain",
  font: "quicksand",
  theme: {
    brand: "#471e86",
    onBrand: "#ffffff",
    onBrandMuted: "#ddd0f5",
    brandDeep: "#6327ba",
    soft: "#f3eefc",
    accent: "#a766fd",
    accentHover: "#b884ff",
    onAccent: "#1c0531",
    accentSoft: "#efe6ff",
    ink: "#1c1430",
    ink2: "#564d6a",
    line: "#e3daf2",
    deep: "#2a0f52",
    onDeepMuted: "#cbbde6",
  },

  contact: {
    phone: "(201) 540-8704",
    phoneHref: "tel:+12015408704",
    email: "info@rightwayaba.com",
  },
  primaryAction: "Get started today",

  nav: [
    { href: "#where", label: "Our centers" },
    { href: "#story", label: "Our story" },
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our team" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "stage",
    // Their own line: "Start your ABA journey the RIGHT way."
    lead: "Start ABA the",
    highlight: "right way",
    sub: "Center-based and in-home ABA therapy across Bergen, Passaic, Hudson, Middlesex and Monmouth Counties, from a BCBA-owned and led team. Most major New Jersey insurance plans accepted, including Medicaid.",
    background: {
      src: t("hero-paramus.jpg"),
      alt: "The open sensory gym at RightWay's Paramus center, with swings, a caterpillar tunnel, climbing walls and two girls playing at a pretend animal care station",
      position: "50% 62%",
    },
    photos: [
      {
        src: t("inset-piscataway.jpg"),
        alt: "Play equipment, a climbing frame and a purple caterpillar tunnel at the Piscataway center",
        position: "50% 60%",
      },
    ],
    finderTitle: "Find a RightWay center near you",
  },

  areas: [
    { name: "Paramus" },
    { name: "Jersey City" },
    { name: "Piscataway" },
    { name: "Tinton Falls" },
    { name: "Pompton Plains" },
  ],
  settings: [
    { icon: "pin", label: "At a RightWay center" },
    { icon: "home", label: "At home" },
    { icon: "school", label: "With your child's school" },
  ],

  proofs: [
    { icon: "award", label: "BCBA-owned and led" },
    { icon: "users", label: "In-person BCBA oversight" },
    { icon: "shield", label: "Most major NJ insurance accepted, including Medicaid" },
    { icon: "school", label: "We coordinate with your child's school" },
  ],

  where: {
    title: "Five centers and in-home care across New Jersey",
    body: "Our centers are open, sensory-rich spaces with room to move, in Paramus, Piscataway, Tinton Falls, Jersey City and Pompton Plains. In-home ABA is available throughout every county we serve.",
    office: {
      label: "Not sure which is closest?",
      lines: ["Call or text anytime and a clinician will help"],
    },
    extra: "Don't see your town? We're growing across New Jersey. Contact us to find out if we serve your area.",
  },

  story: {
    eyebrow: "Our story",
    title: "We didn't set out to start an agency. We set out to fix one.",
    paragraphs: [
      "RightWay ABA was started by a husband-and-wife team. Rachelle spent years as a BCBA at other ABA companies, watching families bounce between coordinators, therapists assigned by who was available rather than who would fit, and clinical questions met with logistical answers.",
      "She kept a running list of what she would do differently if it were her own practice. When she and Avi started RightWay ABA, that list became the operating manual.",
      "Our connection to this work goes back further than the company. Avi grew up with a cousin on the spectrum and spent eight years with Friendship Circle, supporting families touched by autism. For him, this was never a business he decided to enter. It is one he grew up inside.",
      "As Rachelle puts it: “I built the agency I would have wanted to work for, and the one I would trust with my own child.”",
    ],
    photo: {
      src: t("story-rachelle.jpg"),
      alt: "Rachelle Wisotsky, founder and clinical director of RightWay ABA",
      caption: "Rachelle Wisotsky, M.S., BCBA, LBA",
      position: "50% 30%",
    },
    signoff: { name: "Rachelle & Avi Wisotsky", role: "Founders of RightWay ABA" },
  },

  services: {
    title: "A full continuum of ABA care, built around your child",
    intro: "Every program is BCBA-designed and delivered 1:1. Not a standardized model we hand to every family who walks through the door.",
    layout: "grid",
    items: [
      {
        id: "center",
        short: "Center-based ABA",
        title: "Center-based ABA with room to move",
        body: "Open, sensory-rich centers with structured programming, peer interaction and full BCBA oversight. Play-based, movement-friendly sessions, with open day hours and after-school availability.",
        photo: t("svc-center.jpg"),
        alt: "The sensory gym at RightWay's Piscataway center, with swings, balance equipment and a play tunnel",
      },
      {
        id: "home",
        short: "In-home ABA",
        title: "In-home ABA where your child lives",
        body: "Your child's therapist comes to you, so skills are built in the place they are used every day. Available across every New Jersey county we serve.",
        photo: t("svc-home.jpg"),
        alt: "A therapist sharing a high five with a young boy while they build with magnetic tiles on a play mat",
      },
      {
        id: "assessment",
        short: "Assessment & planning",
        title: "Assessment and treatment planning",
        body: "A BCBA assessment with goals set alongside your family: specific, measurable and meaningful. Reviewed and adjusted as your child grows, so the plan never goes stale.",
        photo: t("svc-assessment.jpg"),
        alt: "A behavior analyst taking notes while a boy sorts colored blocks at a table",
      },
      {
        id: "family",
        short: "Parent training",
        title: "Family support and caregiver training",
        body: "You're part of the clinical team, not a bystander. We give you the tools and the coaching to reinforce progress at home, because the best outcomes happen when families are involved.",
        photo: t("svc-family.jpg"),
        alt: "A mother and a therapist sitting with a young boy as he builds with blocks in the living room",
      },
      {
        id: "school",
        short: "School-based ABA",
        title: "Coordinated care and school collaboration",
        body: "We talk to your child's teachers, speech therapists, OTs and pediatrician, and we'll join the IEP call. One circle of communication, so progress carries across every setting.",
        photo: t("svc-school.jpg"),
        alt: "A therapist helping a boy with a sorting activity in a busy preschool classroom",
      },
      {
        id: "siblings",
        short: "Sibling support",
        title: "Sibling support and vacation programs",
        body: "We meet with brothers, sisters and other family members too, and give you programs to run at home during vacation time, turning a break in routine into a new learning opportunity.",
        photo: t("svc-siblings.jpg"),
        alt: "A young boy playing with a red toy car at a table while his therapist waves",
      },
    ],
  },

  team: {
    title: "The people who hold your family through every step",
    intro: "Husband and wife, clinician and operator, and the team that lives the standard with you, from your first call to the moment your child is laughing through a session.",
    style: "portrait",
    people: [
      {
        name: "Rachelle Wisotsky, M.S., BCBA, LBA",
        role: "Owner, Founder & Clinical Director",
        photo: t("rachelle.jpg"),
        alt: "Rachelle Wisotsky",
        bio: "Oversees clinical standards across every case, hires and mentors our BCBAs, and still knows our families by name.",
      },
      {
        name: "Avi Wisotsky",
        role: "Co-Founder & CEO",
        photo: t("avi.jpg"),
        alt: "Avi Wisotsky",
        bio: "Brings years of operations consulting to intake, scheduling, insurance verification and authorizations, so your child starts therapy faster.",
      },
      {
        name: "Megan",
        role: "Director of Family Outreach",
        photo: t("megan.jpg"),
        alt: "Megan, Director of Family Outreach",
        bio: "Your first call and first conversation. She helps with insurance and paperwork and stays in your corner as the process unfolds.",
      },
      {
        name: "Alyssa",
        role: "Director of Outreach & Clinical Partnerships",
        photo: t("alyssa.jpg"),
        alt: "Alyssa, Director of Outreach and Clinical Partnerships",
        bio: "Builds relationships with pediatricians, school districts and early intervention coordinators, and brings families together at community workshops.",
      },
      {
        name: "Kristine",
        role: "Director of Staffing",
        photo: t("kristine.jpg"),
        alt: "Kristine, Director of Staffing",
        bio: "Gets to know your child first, then finds an RBT who fits, not just one who is free.",
      },
    ],
  },

  reviews: {
    title: "Trusted by New Jersey families",
    intro: "Real words from real parents across the counties we serve, posted on Google.",
    items: [
      {
        quote: "I absolutely love this place for my son. Everyone is amazing especially Ms. Kayla who is my son's teacher and he calls for Ms. Kayla even on weekends lolz, also Ms. Cassie, Ms. Kim, and Ms. Mary are all amazing. My son feels safe and is happy everyday at school and they are patient with him.",
        name: "Tiffany Nicoliie",
        detail: "Google review",
      },
      {
        quote: "I am a DI practitioner in the Early Intervention Program, and observing from an outside perspective, this is truly quality therapy. I also want to acknowledge my daughter’s BCBA, Koko. I appreciate her involvement and support. I know families whose children receive ABA services where the BCBA is rarely present, so I value that Koko provides guidance weekly to support the therapist and sessions.",
        name: "Emily Melendez",
        detail: "Google review",
      },
      {
        quote: "RightWay ABA has been a huge help with our special needs son. We love the therapist who comes out to work with our little guy. She has become almost like family. We have seen huge positive changes in our special needs child.",
        name: "Antonio monica",
        detail: "Google review",
      },
    ],
  },

  steps: {
    title: "From your first call to your first session, without the maze",
    intro: "We handle the insurance verification, the scheduling and the onboarding, so you can focus on your child. We'll walk you through each step.",
    items: [
      { title: "A real conversation", body: "A clinician reaches back, not to pitch you, but to understand your family and answer every question you have." },
      { title: "Insurance verification", body: "We verify your ABA benefits and walk you through exactly what's covered before you make any decisions or commitments." },
      { title: "Assessment and plan", body: "Your BCBA completes a full assessment and builds a treatment plan with your family, with goals that are specific, functional and meaningful." },
      { title: "Therapy begins", body: "Sessions start at your chosen center or in your home. Your team stays consistent, and we review progress together as your child grows." },
    ],
  },

  approach: {
    title: "The kind of ABA we'd want for our own children",
    body: "Several of us have a child, a cousin or a family member on the spectrum. We built RightWay ABA because we knew care could be done better, and these are the standards we hold ourselves to with every family.",
    photo: {
      src: t("approach.jpg"),
      alt: "A therapist and a young boy building a tower of colorful blocks at a classroom table",
    },
    points: [
      ["You talk to clinicians", "Our intake and care team are BCBAs and experienced technicians, not outsourced coordinators reading a script."],
      ["One consistent team", "Your child works with people staffed specifically for them. We pay above market average so they stay."],
      ["Your BCBA is in the room", "In-person oversight, regularly, not a supervisor you only ever meet on a screen."],
      ["A real reply, every time", "Every inquiry gets a reply from a real person on our team within one business day."],
      ["If we're not the right fit", "We'll help you find a provider who is. Your child comes before our caseload."],
    ],
  },

  order: ["proofs", "where", "story", "services", "team", "reviews", "how", "approach", "faq", "start"],

  faqs: [
    {
      q: "What counties do you serve?",
      a: "We provide in-home and center-based ABA therapy across Bergen, Passaic, Hudson, Monmouth and Middlesex Counties. In-home services are available throughout each of these counties.",
    },
    {
      q: "Where are your centers?",
      a: "Paramus (11 Park Place), Piscataway (1642 Stelton Road) and Tinton Falls (44 Apple Street), all at We Rock the Spectrum; Jersey City (568 Communipaw Ave) at Little Milestones for Small Discoveries; and Pompton Plains (620B NJ-23) at So Big Child Development Partnership.",
    },
    {
      q: "Do you offer center-based or in-home ABA?",
      a: "Both. We offer center-based ABA at our sensory-friendly locations and in-home ABA where your child's therapist comes to you. Many families use a combination, depending on their child's goals and schedule.",
    },
    {
      q: "What insurance do you accept?",
      a: "We're in-network with most major NJ plans, including Horizon BCBS, Aetna, Anthem, Fidelis Care and Wellpoint, and we accept NJ FamilyCare/Medicaid. We verify your benefits at no cost and handle the authorization process for you.",
    },
    {
      q: "Do you require a diagnosis to begin?",
      a: "Insurance generally requires an autism diagnosis to cover ABA therapy. If your child hasn't been evaluated yet, we can help point you toward the right next step.",
    },
    {
      q: "Are your BCBAs in person?",
      a: "Yes. Our BCBAs provide in-person oversight and are in the room with your child's team regularly, unlike agencies that rely on fully remote supervision.",
    },
    {
      q: "Isn't ABA rigid and compliance-based?",
      a: "That's an outdated picture. Modern ABA is individualized and child-led, and we draw on newer approaches like acceptance and commitment therapy. Your child's plan is built around goals that are meaningful for your family.",
    },
  ],

  start: {
    title: "Start your ABA journey the right way",
    body: "Fill out the form and a member of our clinical team, a real person, will reach out, verify your insurance, answer your questions and walk you through each step. No pressure, no commitment.",
    formTitle: "Talk to a clinician, not a call center",
    formIntro: "A real reply within one business day. Call or text anytime: (201) 540-8704.",
  },

  footer: [
    ["Services", ["Center-based ABA", "In-home ABA", "Assessment & planning", "Parent training", "School-based ABA"]],
    ["Counties", ["Bergen County", "Passaic County", "Hudson County", "Middlesex County", "Monmouth County"]],
    ["About", ["About us", "Our team", "Insurance", "Make a referral", "Careers", "Blog", "Contact"]],
  ],
  copyrightName: "RightWay ABA",
  previewNote: "The center photos, team headshots, logo and words are your own. The service and approach pictures are the illustrations already on your site.",
};

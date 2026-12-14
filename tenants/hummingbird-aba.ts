import type { Tenant } from "./types";

// Facts read from hummingbirdaba.com on Dec 12 2026: home, /about-us, /meet-our-team, /testimonials,
// /our-services, /aba-services, /home-based-aba-therapy, /in-school-aba-therapy,
// /center-based-aba-therapy, /group-aba-therapy, /occupational-therapy, /how-to-start-services,
// /insurance-coverage, /intensive-behavioral-healthservices, /faq, /resources and /contact.
// The insurer list is the one on the home page, FAQ and service pages (the insurance page alone adds
// Cigna, so Cigna is left out until they confirm it). Service counties are the ten on the home page.
// Every photo is from their own site (owner uploads on Meet Our Team, About Us, Resources, the service
// pages and the home page). The Start band uses a crop of their 2026 team photo that leaves out two
// staff in shorts; Makenzie M.'s headshot (bare shoulders) is not used, so the team shows eight of
// their headshots. Family quotes are copied exactly from /testimonials; two end at an earlier sentence.
// The hero line is our own wording, built on their About page ("very capable of flying in their own way").
// Service descriptions are condensed from their pages for them to review.
// Dec 14 rework: insurer logos and the homepage membership badges (ACE, BACB, CASP, CEU, PA DHS, IBAO)
// are the original Wix media behind the logos on their home page, trimmed. The site links no social
// profile we can read (the home page only embeds a Facebook feed widget), so `socials` is left out.

const t = (p: string) => `/t/hummingbird-aba/${p}`;

export const hummingbirdAba: Tenant = {
  slug: "hummingbird-aba",
  name: "Hummingbird ABA Therapy",
  source: "https://www.hummingbirdaba.com",
  readOn: "Dec 12 2026",

  // Black lettering and a red bird: usable on light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 462, height: 379, alt: "Hummingbird ABA Therapy" },
  motif: "plain",
  font: "fraunces",
  theme: {
    brand: "#c8161d",
    onBrand: "#ffffff",
    onBrandMuted: "#ffe3df",
    brandDeep: "#a3121a",
    soft: "#fdf1ef",
    accent: "#f5a887",
    accentHover: "#f29770",
    onAccent: "#3a1208",
    accentSoft: "#fdebe3",
    ink: "#1f1414",
    ink2: "#5a4a49",
    line: "#efdcd8",
    deep: "#2b1416",
    onDeepMuted: "#e8c9c4",
  },

  contact: {
    phone: "(814) 380-9180",
    phoneHref: "tel:+18143809180",
    email: "info@hummingbirdaba.com",
    address: ["2160 Sandy Drive, Suite D", "State College, PA 16803"],
  },
  primaryAction: "Join our waitlist",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#story", label: "Our story" },
    { href: "#team", label: "Our team" },
    { href: "#reviews", label: "Families" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Helping kids",
    highlight: "fly their own way",
    sub: "Individualized, neurodiversity-affirming ABA therapy for children in Central Pennsylvania, at our State College center, at home, at school and in the community.",
    background: {
      src: t("hero-center-tablet.jpg"),
      alt: "Two Hummingbird staff members working with a young boy on a tablet at a table in the State College center",
      position: "62% center",
      mobilePosition: "50% center",
    },
    photos: [
      {
        src: t("inset-playground.jpg"),
        alt: "A Hummingbird staff member spinning two boys on a yellow playground spinner",
        position: "50% 40%",
      },
      {
        src: t("inset-books.jpg"),
        alt: "Two smiling children holding up their books",
        position: "50% 30%",
      },
    ],
    finderTitle: "Where we provide ABA",
  },

  areas: [{ name: "State College" }, { name: "Centre County" }, { name: "Central Pennsylvania" }],
  settings: [
    { icon: "pin", label: "At our State College center" },
    { icon: "home", label: "At home" },
    { icon: "school", label: "At school" },
    { icon: "trees", label: "In the community" },
    { icon: "video", label: "Via telehealth when needed" },
  ],

  proofs: [
    { icon: "shield", label: "Licensed Intensive Behavioral Health Services agency" },
    { icon: "pin", label: "Centre County's only ABA therapy center" },
    { icon: "users", label: "Over 100 children served since 2020" },
    { icon: "heart", label: "Medical Assistance and most major insurance plans accepted" },
    { icon: "award", label: "One of PA Women in Business' 50 to Follow for 2024" },
  ],

  services: {
    layout: "grid",
    title: "ABA wherever your child needs it",
    intro: "We recognize the individuality of each child's needs, so we offer a range of therapy options, in individual and group sessions, at our center, at home and at school.",
    draft: true,
    items: [
      {
        id: "center",
        short: "Center-based ABA",
        title: "Center-based ABA in State College",
        body: "Centre County's only ABA therapy center is a school-like setting where your child works with their 1:1 BHT and builds social skills and routines with peers. Each child has their own work area and materials, from 3 to 35 hours a week.",
        photo: t("svc-center.jpg"),
        alt: "A Hummingbird staff member beside a little boy working on a tablet at his own work table",
      },
      {
        id: "school",
        short: "In-school ABA",
        title: "In-school ABA with a 1:1 BHT",
        body: "With the school's approval, a Behavioral Health Technician supports your child in the classroom, at the times of day that are hardest, whether that is circle time or lunch and recess, in step with their teachers.",
        photo: t("svc-school.jpg"),
        alt: "A child in headphones working at a desk beside a staff member in a bright yellow classroom",
      },
      {
        id: "home",
        short: "Home-based ABA",
        title: "Home-based ABA",
        body: "Play-based, natural environment training at home, using your child's own things alongside the materials we bring. Home is a great place for toileting, dressing, teeth brushing and daily routines, with parents taking part in sessions.",
        photo: t("svc-home.jpg"),
        alt: "A Hummingbird staff member working with a boy on a matching activity and a tablet",
      },
      {
        id: "group",
        short: "Social skills groups",
        title: "Group ABA and social skills",
        body: "Small groups for current clients that focus on self-advocacy, communication with peers and building meaningful relationships. Groups are capped at 5 children, led by 2 to 3 BHTs with an ABA Supervisor overseeing.",
        photo: t("svc-group.jpg"),
        alt: "Children sitting together at a table with a staff member in the green group room",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy",
        body: "1:1 occupational therapy at our State College center for ages 2 to 21, with experience in sensory needs, fine motor skills and motor planning. OT is private pay, and current ABA clients receive 10% off.",
        photo: t("svc-ot.jpg"),
        alt: "A therapist coloring with two boys at a table covered in markers and worksheets",
      },
    ],
  },

  approach: {
    title: "Following your child's lead",
    body: "We believe in more than teaching children skills to reduce unsafe or problematic behaviors. We also teach self-advocacy and awareness, using neurodiversity-affirming practices, and we build on the strengths your child already has.",
    photo: {
      src: t("approach-sensory.jpg"),
      alt: "A Hummingbird staff member sitting on a mat with a young boy in the sensory room",
    },
    points: [
      ["Neurodiversity-affirming", "Acceptance and Commitment Therapy, Skills Based Treatment and trauma-informed care, with self-advocacy and awareness taught too."],
      ["A team around every child", "A Masters-level ABA Supervisor, either a BCBA or a licensed Behavior Consultant, with 1 to 3 Behavioral Health Technicians or Assistant Behavior Consultants."],
      ["Parents in the loop", "Your supervisor meets with you at least monthly to review progress and leads caregiver training, so skills carry over at home."],
      ["More training than required", "We provide 5 to 10% more training than Pennsylvania requires, and most BHTs receive 75 to 90 paid training hours in their first year."],
    ],
  },

  story: {
    eyebrow: "Why the hummingbird",
    title: "Small, resilient and able to fly every way",
    paragraphs: [
      "Hummingbird ABA Therapy was founded in 2020 by Julie Angstadt, after years of planning a way to help individuals recognize and reach their potential, and to advocate for neurodiverse and autistic voices.",
      "Hummingbirds are the smallest birds, and most experts agree they shouldn't be able to fly. Yet they fly forward and backward, at every angle. Neurodiverse people are often told what they cannot do. The hummingbird stands for their resilience, and for finding what works for them without changing who they are.",
      "Since then, Hummingbird has grown into the State College area's largest ABA agency, providing intensive behavioral health services to over 100 children.",
    ],
    photo: {
      src: t("story-julie-jared.jpg"),
      alt: "Founder Julie Angstadt smiling beside Jared B., Hummingbird's Client Services Director",
      caption: "Julie and Jared",
      position: "50% 35%",
    },
    signoff: { name: "Julie Angstadt", role: "Founder, Owner and Clinical Director" },
  },

  gallery: {
    eyebrow: "A day at Hummingbird",
    title: "Learning, playing and growing together",
    intro: "Circle time, crafts, sensory play and plenty of room to be themselves. Every photo here is of our own team and the children we work with.",
    items: [
      {
        src: t("gal-circle-time.jpg"),
        alt: "Staff and children gathered on a rainbow rug for circle time, with a staff member reading a book",
        caption: "Circle time",
      },
      {
        src: t("gal-crafts.jpg"),
        alt: "Two children painting at a craft table with a staff member",
        caption: "Crafts",
      },
      {
        src: t("gal-dress-up.jpg"),
        alt: "A girl in a crown and costume waving a star wand in a wooden playhouse",
        caption: "Dress-up",
        position: "50% 30%",
      },
      {
        src: t("gal-sensory.jpg"),
        alt: "A male staff member and colleagues playing with a child among colorful toys on the floor",
        caption: "Sensory play",
      },
      {
        src: t("gal-floor-play.jpg"),
        alt: "Children and a staff member playing on an alphabet mat beside a bookshelf",
        caption: "Floor play",
      },
      {
        src: t("gal-reading-rug.jpg"),
        alt: "A staff member sitting on an alphabet rug facing a young boy, beside a book display",
        caption: "Story corner",
        position: "50% 40%",
      },
      {
        src: t("gal-training.jpg"),
        alt: "Hummingbird staff seated at tables during a team training session",
        caption: "Staff training",
      },
      {
        src: t("gal-team-bowling.jpg"),
        alt: "The Hummingbird team posing together at a bowling night",
        caption: "Team night out",
      },
    ],
  },

  steps: {
    title: "How to start services",
    intro: "The time on our waitlist depends on staffing and the needs of the children ahead of yours. We stay in touch with waitlisted families throughout the year.",
    items: [
      { title: "Join the waitlist", body: "Complete our Waitlist Request Form, or call our Intake Coordinator at (814) 380-9180 x3." },
      { title: "Send your paperwork", body: "About 3 months before an opening, we send an intake packet and ask for a Written Order and your child's latest diagnostic report." },
      { title: "The ABA assessment", body: "Your ABA Supervisor spends 3 to 4 weeks observing your child at least 3 times, in different settings and situations." },
      { title: "Agree on a plan", body: "We review the results and recommended hours, settings and providers with you, then match your child with BHTs." },
      { title: "Services begin", body: "ABA typically starts within 15 days of the assessment, with check-ins and parent trainings along the way." },
    ],
  },

  voice: {
    quote: "While they may fly a bit differently, they are very capable of flying in their own way.",
    name: "Hummingbird ABA Therapy",
    role: "Why the hummingbird",
  },

  team: {
    title: "The people your child will know",
    intro: "Clinicians, supervisors and coordinators who celebrate the uniqueness of every child, with over 26 Behavioral Health Technicians working 1:1 alongside them.",
    style: "portrait",
    people: [
      {
        name: "Julie Angstadt, MA, BCBA, LBS, IBA",
        role: "Owner & Clinical Director",
        photo: t("team-julie.jpg"),
        alt: "Julie Angstadt",
        bio: "Founded Hummingbird to provide needed services while teaching individuals to advocate for themselves. She presents nationally on neurodiversity-affirming practices.",
      },
      { name: "Ashley F.", role: "Assistant Clinical Director", photo: t("team-ashley.jpg"), alt: "Ashley F." },
      { name: "Jared B.", role: "Client Services Director", photo: t("team-jared.jpg"), alt: "Jared B." },
      { name: "Tracy S., M.Ed, BCBA, LBS", role: "Board Certified Behavior Analyst", photo: t("team-tracy.jpg"), alt: "Tracy S." },
      { name: "Terry S., BS, ABC-ABA", role: "Assistant Case Supervisor", photo: t("team-terry.jpg"), alt: "Terry S." },
      { name: "Christian P., BS, ABC-ABA, RBT", role: "Clinical Team", photo: t("team-christian.jpg"), alt: "Christian P." },
      { name: "Josh A.", role: "Office and Technology Coordinator", photo: t("team-josh.jpg"), alt: "Josh A." },
      { name: "Cindy M., OTR/L", role: "Occupational Therapist", photo: t("team-cindy.jpg"), alt: "Cindy M." },
    ],
  },

  where: {
    title: "Centre County's only ABA therapy center",
    body: "Our center is at 2160 Sandy Drive in State College. We also provide ABA in homes, schools and community settings across ten Central Pennsylvania counties, and via telehealth when needed.",
    office: {
      label: "Therapy center",
      lines: ["2160 Sandy Drive, Suite D", "State College, PA 16803"],
    },
    extra: "Serving Centre, Huntingdon, Mifflin, Juniata, Northumberland, Snyder, Union, Blair, Lycoming and Clinton counties. Open Monday to Friday, 8am to 5pm.",
    photo: {
      src: t("where-team.jpg"),
      alt: "The Hummingbird ABA team gathered outdoors for their 2026 team photo",
    },
  },

  reviews: {
    title: "What our families say",
    intro: "Parents of children at Hummingbird, in their own words.",
    items: [
      {
        quote: "I was worried my child may be forced to go to a different school, but was so grateful that Hummingbird was able to advocate for my child and help them be successful in the public schools.",
        name: "Parent",
      },
      {
        quote: "When we shared we didn't want to focus on compliance goals, our BCBA reassured us that we didn't need to worry about that, and that increasing communication and functional skills would be the focus. Our BHTs have been nothing short of wonderful.",
        name: "Parent",
      },
      {
        quote: "I am so glad and lucky for my son to receive services with Hummingbird. Everyone really does care about the kids and has their best interest at heart.",
        name: "Parent",
        detail: "Parent of school-based ABA client",
      },
    ],
  },

  order: ["proofs", "services", "approach", "story", "gallery", "how", "voice", "team", "reviews", "faq", "where", "start"],

  faqs: [
    {
      q: "What is ABA?",
      a: "Applied Behavior Analysis is an evidence-based Intensive Behavioral Health Service known for improving communication, social skills, self-care and overall independence through a flexible, individualized approach. It is most often used with children with autism, and can also help with intellectual disabilities, Down Syndrome or severe ADHD.",
    },
    {
      q: "Who can receive ABA therapy with you?",
      a: "Our primary expertise is with children ages 2 to 10. We can occasionally take older children who have limited communication skills or struggle with daily living tasks that less intensive therapies have not helped.",
    },
    {
      q: "How many hours a week will my child receive?",
      a: "Most clients receive 10 to 25 hours of direct ABA therapy per week, in our center, at home or at school, though some have a clinical need for more or less. Your ABA Supervisor recommends hours after the initial assessment.",
    },
    {
      q: "What insurance do you accept?",
      a: "For ABA we accept Aetna, Geisinger, Capital Blue Cross, Highmark Blue Cross Blue Shield, UPMC, United Healthcare/Optum and Magellan, as well as PA Medical Assistance (CCBH). Without an autism diagnosis, commercial insurance does not typically cover ABA, but Medical Assistance will. Billing questions go to billing@hummingbirdaba.com.",
    },
    {
      q: "Do you offer occupational therapy?",
      a: "Yes. A licensed Occupational Therapist sees children ages 2 to 21 at our State College center. OT is private pay only, current ABA clients receive a 10% discount, and it requires a referral from your child's doctor. Email OT@hummingbirdaba.com to ask about an evaluation.",
    },
    {
      q: "Do you provide transportation to the center?",
      a: "We do not, but many clients get transportation from their IU or school district. If you travel from outside State College, ask your MA office about the Medical Assistance Transportation Program, which can reimburse roundtrip mileage.",
    },
    {
      q: "How do I get on the waitlist?",
      a: "Complete our ABA Waitlist Request Form, or call our Intake Coordinator at (814) 380-9180 x3 or email intake@hummingbirdaba.com.",
    },
  ],

  start: {
    title: "Let's get started",
    body: "Have a question or want to start behavioral services? We would love to hear from you.",
    formTitle: "Join our waitlist",
    formIntro: "Leave your details and our Intake Coordinator will reach out about next steps.",
  },

  footer: [
    ["Services", ["ABA services", "Home-based ABA", "In-school ABA", "Center-based ABA", "Group ABA therapy", "Occupational therapy"]],
    ["Resources", ["How to start services", "What is ABA?", "Insurance coverage", "FAQ", "Blog"]],
    ["About", ["About us", "Meet our team", "Testimonials", "Join our team", "Contact us"]],
  ],
  copyrightName: "Hummingbird ABA Therapy",
  previewNote: "All photos, the logo, the insurer logos and the badges are from your own website: your Meet Our Team, About Us and Resources pages, your service pages and your home page.",

  insurance: {
    title: "Insurance we accept",
    intro: "For ABA we accept these plans, as well as PA Medical Assistance through Community Care Behavioral Health.",
    items: [
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Geisinger", logo: t("ins-geisinger.png") },
      { name: "Capital Blue Cross", logo: t("ins-capital.png") },
      { name: "Highmark Blue Cross Blue Shield", logo: t("ins-highmark.png") },
      { name: "UPMC", logo: t("ins-upmc.png") },
      { name: "United Healthcare/Optum", logo: t("ins-uhc.png") },
      { name: "Magellan", logo: t("ins-magellan.png") },
      { name: "Community Care Behavioral Health (PA Medical Assistance)", logo: t("ins-ccbh.png") },
    ],
    note: "Without an autism diagnosis, commercial insurance does not typically cover ABA, but Medical Assistance will. Billing questions go to billing@hummingbirdaba.com.",
  },
  badges: [
    { name: "ACE Provider", logo: t("badge-ace.png") },
    { name: "BACB member", logo: t("badge-bacb.png") },
    { name: "Council of Autism Service Providers member", logo: t("badge-casp.png") },
    { name: "Certified CEU Provider", logo: t("badge-ceu.png") },
    { name: "Pennsylvania Department of Human Services", logo: t("badge-dhs.png") },
    { name: "IBAO", logo: t("badge-ibao.png") },
    { name: "PA Women in Business, 50 to Follow", detail: "Women-Owned Businesses for 2024" },
  ],
};

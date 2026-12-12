import type { Tenant } from "./types";

// Facts read from evergreenaba.com (GoDaddy Website Builder) on Dec 12 2026: home, /about-us,
// /our-facility, /prospective-clients, /next-steps, /contact, /careers, /calendar and /resources.
// Every photo is their own: the 17 photos on the Our Facility page (they carry no captions, so the
// captions here only name what is visible in each room) and the two owner photos on About Us.
// The home page itself only uses Getty stock images, none of which are used here.
// The logo is their own Logo.jpg, cut out to a transparent PNG and set side by side (trees, then the
// wordmark) so it reads at header height.
// Service, approach and step wording is condensed from /prospective-clients and /next-steps for
// them to review. No reviews or testimonials appear on their site.

const t = (p: string) => `/t/evergreen-aba/${p}`;

export const evergreenAba: Tenant = {
  slug: "evergreen-aba",
  name: "Evergreen ABA",
  source: "https://evergreenaba.com",
  readOn: "Dec 12 2026",

  // Dark green artwork: usable on light backgrounds only (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 826, height: 237, alt: "Evergreen ABA" },
  motif: "plain",
  font: "fraunces",
  theme: {
    brand: "#153b35",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe3dc",
    brandDeep: "#1d5a4d",
    soft: "#eef5f1",
    accent: "#8cc49a",
    accentHover: "#a3d2ae",
    onAccent: "#10302a",
    accentSoft: "#e7f3ea",
    ink: "#13261f",
    ink2: "#4b5f58",
    line: "#dce7e1",
    deep: "#0e2b26",
    onDeepMuted: "#b9d3ca",
  },

  contact: {
    phone: "(229) 733-5565",
    phoneHref: "tel:+12297335565",
    email: "admin@evergreenaba.com",
    address: ["496 Medlock Road", "Decatur, GA 30030"],
  },
  primaryAction: "Start an inquiry",

  nav: [
    { href: "#gallery", label: "Our clinic" },
    { href: "#story", label: "Who we are" },
    { href: "#team", label: "Owners" },
    { href: "#services", label: "Services" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "mosaic",
    lead: "Clinician-owned ABA",
    highlight: "in Decatur",
    sub: "Compassionate, individualized ABA therapy for autistic children and young people ages 2 to 21, in our clinic on Medlock Road. Proudly clinician-owned and operated, not private equity backed.",
    background: {
      src: t("hero-play-gym.jpg"),
      alt: "The play gym at Evergreen ABA, with a climbing dome, a wooden climbing frame and balance boards",
    },
    photos: [
      {
        src: t("hero-play-gym.jpg"),
        alt: "The play gym at Evergreen ABA, with a climbing dome, a wooden climbing frame and balance boards",
        caption: "Play gym",
        position: "45% center",
      },
      {
        src: t("hero-sensory-room.jpg"),
        alt: "A carpeted room with a ball pit, a pop-up tent, a green bean bag and soft foam blocks",
        caption: "Ball pit and tent",
        position: "center 65%",
      },
      {
        src: t("hero-pod-swing.jpg"),
        alt: "A green hanging pod swing and a small trampoline on a play mat",
        caption: "Pod swing",
        position: "center 60%",
      },
    ],
    finderTitle: "Find us in Decatur, Georgia",
  },

  areas: [{ name: "Decatur" }],
  settings: [
    { icon: "pin", label: "At our Decatur clinic" },
    { icon: "trees", label: "In the community" },
    { icon: "clock", label: "Monday to Friday, 8 am to 5 pm" },
  ],

  proofs: [
    { icon: "shield", label: "Clinician-owned, not private equity backed" },
    { icon: "users", label: "ABA for ages 2 to 21" },
    { icon: "award", label: "On-site BCBA support and supervision" },
    { icon: "heart", label: "In network with Aetna, Anthem, Cigna and GA Medicaid" },
  ],

  gallery: {
    eyebrow: "Take a look inside",
    title: "Our clinic on Medlock Road",
    intro: "Every room at 496 Medlock Road was set up for learning and play. Here is a first look, and we are happy to show you around in person.",
    items: [
      {
        src: t("tour-play-hall.jpg"),
        alt: "A play hall with PLAY on the wall, a wooden climbing frame with monkey bars and a climbing dome on a round rug",
        caption: "Play hall",
        position: "center 70%",
      },
      {
        src: t("tour-slide-room.jpg"),
        alt: "A room with a red slide, a checkered round rug, a small table and chairs and a toy shelf",
        caption: "Slide room",
        position: "center 70%",
      },
      {
        src: t("tour-table-room.jpg"),
        alt: "A child-sized table and chairs on a rug with animal drawings, beside a shelf of learning materials",
        caption: "Table and rug room",
        position: "center 70%",
      },
      {
        src: t("tour-tree-room.jpg"),
        alt: "A therapy room with tree decals on the wall, a small table and chairs and a white round rug",
        caption: "Tree room",
        position: "center 65%",
      },
      {
        src: t("tour-quiet-room.jpg"),
        alt: "A calm room with a grey round rug, a cube shelf, a desk and a cart of supplies",
        caption: "Quiet room",
        position: "center 70%",
      },
      {
        src: t("tour-green-room.jpg"),
        alt: "A room with a deep green wall, a bench, a kitchenette and a dark green mat",
        caption: "Green room and kitchenette",
        position: "center 60%",
      },
      {
        src: t("tour-hallway.jpg"),
        alt: "A bright hallway with small tree decals, leading to the green room",
        caption: "Hallway",
        position: "center 60%",
      },
      {
        src: t("tour-cubbies.jpg"),
        alt: "Wooden coat hooks along the wall beside the stairs",
        caption: "Coat hooks",
        position: "center 50%",
      },
    ],
  },

  story: {
    eyebrow: "Who we are",
    title: "Proudly clinician-owned and operated",
    paragraphs: [
      "Evergreen ABA is proudly clinician-owned and operated. We are not a private equity backed firm. We serve Decatur, Georgia and the surrounding areas from our clinic on Medlock Road.",
      "Our vision is to deliver individualized ABA therapy tailored to each client's needs, driven by clinical excellence, ethical integrity and a focus on meaningful outcomes.",
      "Our mission is to provide compassionate, personalized and ethically driven ABA therapy that empowers the Autistic population, promoting greater independence and delivering meaningful, long-term benefits for both clients and their families.",
      "From the start, our goal is not lifelong therapy. It is thoughtful titration and eventual discharge, so each child builds the skills to take part more independently at home, at school and in the community.",
    ],
    photo: {
      src: t("story-entry.jpg"),
      alt: "The front entry of the clinic, with the green Evergreen ABA sign on the wall and a small evergreen tree by the door",
      caption: "Our front entry",
      position: "center 55%",
    },
    signoff: { name: "Melanie & Michael", role: "Owners of Evergreen ABA" },
  },

  team: {
    title: "Meet the owners",
    intro: "A BCBA and an Air Force veteran, running the clinic day to day and supporting every family on their own journey.",
    style: "portrait",
    people: [
      {
        name: "Melanie Ackerman, M.Ed., BCBA, LBA, CAS",
        role: "Owner & Chief Executive Officer",
        photo: t("melanie.jpg"),
        alt: "Melanie Ackerman",
        bio: "Almost ten years in ABA and a BCBA since 2020. A Certified Autism Specialist and former inclusion teacher at Coralwood School, she previously led operations at a respected clinic north of Atlanta.",
      },
      {
        name: "Michael Stearns",
        role: "Owner & Chief Operating Officer",
        photo: t("michael.jpg"),
        alt: "Michael Stearns",
        bio: "An Air Force veteran who oversees daily operations and builds strong relationships with families, funding sources and referral partners, so every family has a seamless experience.",
      },
    ],
  },

  services: {
    title: "Care built around your child",
    intro: "Serving the autistic population from ages 2 to 21, with services that carry new skills from our clinic into home, school and community life.",
    draft: true,
    layout: "grid",
    items: [
      {
        id: "clinic",
        short: "Clinic-based ABA",
        title: "Clinic-based ABA with a BCBA on site",
        body: "ABA therapy in a supportive, enriched setting, with on-site BCBA assistance and supervision. Community-based support then helps your child use new skills in real life.",
        photo: t("svc-building.jpg"),
        alt: "The two-story brick clinic building and its parking area, from the Our Facility page",
      },
      {
        id: "social",
        short: "Social skills",
        title: "Social skills through guided peer play",
        body: "Social skills development through guided peer interactions, in rooms set up for play and movement.",
        photo: t("hero-play-gym.jpg"),
        alt: "A climbing dome, a wooden climbing frame and balance boards in the play gym",
      },
      {
        id: "parents",
        short: "Parent coaching",
        title: "Parent and caregiver coaching",
        body: "Practical strategies for parents and caregivers, so progress keeps going at home, at school and in the community.",
        photo: t("svc-work-table.jpg"),
        alt: "A white table and chairs in a room with framed nature prints",
      },
    ],
  },

  approach: {
    title: "Our approach",
    body: "Compassionate, science-based ABA therapy with an individualized plan for your child, and ethical, respectful care that values dignity. The ultimate goal is for children to move successfully into school, community and family life without needing intensive ABA.",
    photo: {
      src: t("approach-kitchen.jpg"),
      alt: "The clinic kitchen, with a round table and green chairs under a pendant light",
    },
    points: [
      ["Individualized plans", "Every plan is tailored to your child, with a focus on independence at home, at school and in the community."],
      ["Dignity first", "Ethical, respectful care that values dignity, grounded in compassionate, science-based ABA."],
      ["Every child welcome", "Children with aggressive or challenging behaviors are welcome, with safety and support always prioritized."],
      ["Built to graduate", "We plan for thoughtful titration and eventual discharge, not lifelong therapy."],
    ],
  },

  steps: {
    title: "What to expect",
    intro: "Intake can take several weeks while insurance approvals come through. Our team stays connected with your family every step of the way.",
    items: [
      { title: "Send an inquiry", body: "Complete a new client inquiry, call (229) 733-5565 or email admin@evergreenaba.com." },
      { title: "Visit the clinic", body: "Contact us to schedule a tour of our facility on Medlock Road." },
      { title: "Insurance approval", body: "We work through insurance approvals with you, and keep you updated while you wait." },
      { title: "Therapy begins", body: "Your child starts an individualized plan, with titration and eventual discharge as the goal." },
    ],
  },

  where: {
    title: "Visit us on Medlock Road",
    body: "Our clinic is at 496 Medlock Road, serving Decatur, Georgia and surrounding areas. Better yet, see us in person: contact us to schedule a tour.",
    office: {
      label: "Our clinic",
      lines: ["496 Medlock Road", "Decatur, GA 30030"],
    },
    extra: "Open Monday to Friday, 8:00 am to 5:00 pm. Please see our calendar for holiday closures.",
    photo: {
      src: t("where-front.jpg"),
      alt: "The Evergreen ABA sign and the 496 mailbox on the lawn in front of the brick clinic on Medlock Road",
    },
  },

  order: ["proofs", "gallery", "story", "team", "services", "approach", "how", "where", "faq", "start"],

  faqs: [
    {
      q: "What is ABA therapy?",
      a: "Applied Behavior Analysis is a research-based approach that helps individuals learn new skills and reduce behaviors that may interfere with development, learning and growth. Using strategies like positive reinforcement, ABA teaches skills in structured and everyday settings, from the classroom to the playground and community.",
    },
    {
      q: "What ages do you serve?",
      a: "We serve the autistic population from ages 2 to 21.",
    },
    {
      q: "Which insurance plans do you accept?",
      a: "We are in network with Cigna/Evernorth, Aetna, Anthem/Blue Cross & Blue Shield and GA Medicaid.",
    },
    {
      q: "How long does intake take?",
      a: "The intake process can take several weeks for insurance approvals, plus additional time once ongoing therapy is requested. Our team stays connected with you every step of the way.",
    },
    {
      q: "Do you work with children who have challenging behaviors?",
      a: "Yes. Children with aggressive or challenging behaviors are welcome, with safety and support always prioritized.",
    },
    {
      q: "Is ABA meant to last forever?",
      a: "No. Our goal is thoughtful titration and eventual discharge, so each child builds the skills to take part more independently in their home, school and community.",
    },
    {
      q: "Can we tour the clinic?",
      a: "Yes, please do. Contact us to schedule a tour of our facility at 496 Medlock Road.",
    },
  ],

  start: {
    title: "Let's talk about your child",
    body: "Tell us a little about your child and our team will reach out about next steps, insurance and a tour of the clinic.",
    formTitle: "New client inquiry",
    formIntro: "Leave your details and we will contact you.",
  },

  footer: [
    ["Families", ["Prospective clients", "Next steps", "Services", "FAQ", "Contact"]],
    ["Current clients", ["Calendar", "Resources"]],
    ["About", ["About us", "Our facility", "Our team", "Careers"]],
  ],
  copyrightName: "Evergreen ABA",
  previewNote: "Every photo and the logo are from your own website: your Our Facility page and the owner photos on About Us.",
};

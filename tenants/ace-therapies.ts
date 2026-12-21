import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from ace-therapies.com (WordPress, Newspaper theme), the practice's own site: home,
// /about-us, /aba, /occupational-therapy, /speech-language-therapy, /who-we-see, /merrionette-park, /naperville,
// /downers-grove, /staff-interviews, /podcasts, /publications, /frequently-asked-questions and /contact. Every fact
// and photo is logged with its page URL in aba-previews-src/ace-therapies/NOTES.md.
// Photos: all their own (2025 uploads): the clinic rooms of Naperville and the Downers Grove Adult Learning Center,
// therapy and outing photos from the home, OT and speech pages, and the round headshots from Staff Interviews.
// The 2021 stock images still on some pages are not used.
// Their hero button reads "? Schedule a consultation with the owner" (a broken emoji); the preview uses the clean
// wording. Cindy Mrotek's founder video and the three podcast features cannot be embedded in this skin, so the
// podcasts are named in her story and her guiding question from the ABA Speech episode is the voice quote.
// The site publishes no reviews or testimonials, so there is no reviews section, and no awards, so no badges.
// Logo: their header image.png (on a #f8f8f8 field); the field was knocked out to transparency and trimmed.
// Colours: the teal stars of the logo as the accent, a deep teal drawn from it for the bands, the logo's warm
// charcoal for text.

const t = (p: string) => `/t/ace-therapies/${p}`;

export const aceTherapies: Tenant = {
  slug: "ace-therapies",
  name: "a.c.e. Therapies",
  source: "https://www.ace-therapies.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 900, height: 231, alt: "a.c.e. therapies, developing futures" },
  motif: "plain",
  font: "outfit",
  theme: {
    brand: "#0e4f4b",
    onBrand: "#ffffff",
    onBrandMuted: "#c9ece8",
    brandDeep: "#0f7068",
    soft: "#e3f6f4",
    accent: "#49cabe",
    accentHover: "#6dd6cc",
    onAccent: "#132624",
    accentSoft: "#e8f8f6",
    ink: "#262a2a",
    ink2: "#515b5b",
    line: "#d3e6e3",
    deep: "#0a3532",
    onDeepMuted: "#b9ddd9",
  },

  contact: {
    phone: "(708) 792-0162",
    phoneHref: "tel:+17087920162",
    email: "info@ace-therapies.com",
    address: ["11560 S Kedzie Ave", "Merrionette Park, IL 60803"],
  },
  primaryAction: "Schedule a consultation with the owner",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#where", label: "Locations" },
    { href: "#team", label: "Our team" },
    { href: "#insurance", label: "Insurance" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Home: "Hope Starts Here. No matter the obstacle, your child can ace life."
    lead: "Your child can",
    highlight: "ace life",
    sub: "Hope starts here. ABA, occupational and speech therapy for children and young adults with autism, developmental delays and other disabilities, building confidence and independence one skill at a time.",
    background: {
      src: t("hero-bubbles.jpg"),
      alt: "A smiling boy waving his hands through soap bubbles in an a.c.e. therapy room",
      position: "42% 50%",
    },
    photos: [
      { src: t("hero-outing.jpg"), alt: "Two children sitting together on a big blue chair outside a pet center on an outing", position: "50% 45%" },
      { src: t("hero-writing.jpg"), alt: "A smiling girl at a table with a writing worksheet", position: "50% 30%" },
    ],
    finderTitle: "Find your nearest a.c.e. center",
  },

  areas: [{ name: "Merrionette Park" }, { name: "Naperville" }, { name: "Downers Grove" }],
  settings: [
    { icon: "pin", label: "In our centers" },
    { icon: "home", label: "In your home" },
  ],

  proofs: [
    { icon: "sparkles", label: "Accepting new clients" },
    { icon: "heart", label: "Family-owned, not part of a corporation" },
    { icon: "users", label: "ABA, OT and speech under one roof" },
    { icon: "calendar", label: "Ages 2 and up, including adults" },
    { icon: "shield", label: "Medicaid, BCBS, Cigna, Aetna and more" },
    { icon: "clock", label: "We reply within 24 hours" },
  ],

  // Home "Our Services", the service pages, /downers-grove and the special education help list
  services: {
    title: "Care that grows with your child",
    intro: "Behavior, occupational and speech therapists work side by side, so every plan builds the communication, daily living and social skills that matter at home, at school and in the community.",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "Applied Behavior Analysis",
        body: "One-to-one ABA with a Registered Behavior Technician, supervised by a Board Certified Behavior Analyst, with group time built in for social, play and communication skills with peers.",
        photo: t("svc-aba.jpg"),
        alt: "Therapists and children sitting on the floor around colorful letter cards during group time",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy",
        body: "Balance, coordination, sensory processing, fine and visual motor skills, handwriting and self-help skills, in the clinic or at home.",
        photo: t("svc-ot.jpg"),
        alt: "An occupational therapist smiling beside a young boy building with a pegboard toy",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech and language therapy",
        body: "Articulation, expressive and receptive language, motor speech disorders such as apraxia, AAC, feeding and social communication.",
        photo: t("svc-speech.jpg"),
        alt: "A group of children sitting on the floor of a bright therapy room for an activity",
      },
      {
        id: "adult",
        short: "Adult Learning Center",
        title: "Adult Learning Center",
        body: "In Downers Grove, adults and transition-aged learners build communication, daily living, vocational and community skills in real-world settings.",
        photo: t("svc-adult.jpg"),
        alt: "Two young adults drawing with sidewalk chalk together outside",
      },
      {
        id: "special-ed",
        short: "Special education help",
        title: "Special education help",
        body: "IEP assessments, record reviews, in-class student observations, help with the whole special education process and positive parenting lessons.",
        photo: t("svc-special-ed.jpg"),
        alt: "A therapist sitting on the floor with a toddler during a play activity",
      },
    ],
  },

  // Home "Why Families Choose a.c.e. Therapies"
  values: {
    title: "Why families choose a.c.e.",
    items: [
      "Family-owned and community-focused",
      "ABA, OT and speech under one roof",
      "Customized, evidence-based programs",
      "Small teams for consistent care",
    ],
  },

  // Home "How We Work" and Life Skills, /merrionette-park and /naperville
  approach: {
    title: "Small steps toward big life gains",
    body: "Parenting a child with unique needs can feel overwhelming, but you do not have to do it alone. We become part of your family's support team, walking beside you through every milestone and challenge, and we focus on practical skills with real-life experiences.",
    photo: { src: t("approach-outing.jpg"), alt: "An a.c.e. therapist and two young adults smiling at a table during a community outing" },
    points: [
      ["Daily life skills", "Toilet training, hygiene, independent dressing, chores and the routines that build independence."],
      ["Communication and self-regulation", "Expressing needs, coping with change, waiting and processing feelings."],
      ["Social skills and relationships", "Sharing, play, reading social cues and handling peer conflict, practiced with peers in group time."],
      ["School readiness and leisure", "Following directions and joining group routines, plus recreation and leisure skills for life beyond therapy."],
    ],
  },

  // Home and /about-us "How We Work"
  steps: {
    title: "How we work",
    intro: "Intake takes about six weeks in all, and we keep you informed every step of the way.",
    items: [
      { title: "Free consultation", body: "Talk with us by phone or email, whatever works best for you, and explore therapy options and insurance coverage." },
      { title: "Assessment", body: "A comprehensive evaluation of your child's strengths and needs." },
      { title: "Planning", body: "A customized roadmap with clear, achievable goals, from social skills to specific skill development." },
      { title: "Meet your team", body: "We visit your home and get to know your child's environment, or welcome you for an in-clinic orientation." },
      { title: "Ongoing support", body: "Regular progress reviews, plus IEP help, in-class observations and parent guidance when you need it." },
    ],
  },

  where: {
    title: "Three centers, one family team",
    body: "Our multidisciplinary centers in Merrionette Park and Naperville serve children ages 2 to 14, and our Adult Learning Center in Downers Grove serves ages 15 and older. Occupational and speech therapy are also offered in your home.",
    office: {
      label: "Our centers",
      lines: [
        "Merrionette Park: 11560 S Kedzie Ave, Merrionette Park, IL 60803",
        "Naperville: 603 E Diehl Rd, Suite 123, Naperville, IL 60563",
        "Downers Grove Adult Learning Center: 2600 Warrenville Rd, Suite 212, Downers Grove, IL 60515",
      ],
    },
    extra: "Our Naperville and Downers Grove centers are set up for natural environment teaching, from sensory gyms and play spaces to full kitchens for practicing daily living skills.",
  },

  // /staff-interviews (Cindy Mrotek), /about-us, /downers-grove and /podcasts
  story: {
    eyebrow: "Our story",
    title: "Independently owned, and personal",
    paragraphs: [
      "a.c.e. Therapies is owned and operated by a family impacted by the complex needs of a person with a disability. We are not part of a corporation, so we pay attention to the little things, because we are all in it together.",
      "Founder and CEO Cindy Mrotek has more than 20 years of experience building programs for people with autism and developmental disabilities. Her personal connection is her sister-in-law, Karyn, who had Down syndrome, and being both a caregiver and a clinician guides which skills she chooses to teach.",
      "She still works directly with children and adults, trains staff and advocates for families in the IEP process. She has shared her approach on the A Little Something Extra, Autism Blueprint and ABA Speech podcasts.",
    ],
    photo: { src: t("story-cindy.jpg"), alt: "Cindy Mrotek, founder and CEO of a.c.e. Therapies", caption: "Cindy Mrotek, founder", position: "50% 40%" },
    signoff: { name: "Cindy Mrotek, BCaBA, LBS1", role: "Founder and CEO, a.c.e. Therapies" },
  },

  // Cindy on the ABA Speech podcast (/podcasts and the homepage)
  voice: {
    quote: "Is this intervention going to make a client's world bigger?",
    name: "Cindy Mrotek",
    role: "founder and CEO, on her guiding question",
  },

  // /staff-interviews (headshots are already designed as circles)
  team: {
    title: "Meet the a.c.e. team",
    intro: "The behavior analysts, therapists and staff who work with your family, alongside founder Cindy Mrotek and our team of Registered Behavior Technicians.",
    style: "round",
    people: [
      { name: "Amanda Bagby, MA, BCBA, LBA", role: "Clinic Director, Merrionette Park", photo: t("team-amanda.jpg") },
      { name: "Donna Martinez, MA, BCBA, LBA", role: "Board Certified Behavior Analyst", photo: t("team-donna.jpg") },
      { name: "Greg Sauder, MOT, OTR/L, ASDCS", role: "Director of Therapy Services", photo: t("team-greg.jpg") },
      { name: "Jamie Mapel, MS, CCC-SLP", role: "Speech-Language Pathologist", photo: t("team-jamie.jpg") },
      { name: "Charlotte Wilson, OTR/L", role: "Occupational Therapist", photo: t("team-charlotte.jpg") },
      { name: "Emily Monbarren, CF-SLP", role: "Speech-Language Pathology Clinical Fellow", photo: t("team-emily.jpg") },
      { name: "Brandi Baldauf", role: "Chief of Staff", photo: t("team-brandi.jpg") },
      { name: "Greta Zilyte", role: "Community Outreach and Marketing Manager", photo: t("team-greta.jpg") },
      { name: "Michele Caporaso", role: "Office Manager", photo: t("team-michele.jpg") },
    ],
  },

  // /naperville and /downers-grove galleries, plus the OT, speech and home pages
  gallery: {
    title: "Set up for natural environment teaching",
    intro: "Sensory gyms, play spaces, life skills kitchens and plenty of outings, at our centers and out in the community.",
    items: [
      { src: t("gallery-swings.jpg"), alt: "Two children laughing on swings in the sensory gym", caption: "Sensory gym time", position: "50% 40%" },
      { src: t("gallery-gym.jpg"), alt: "The Naperville sensory gym with mats, a climbing wall and therapy balls", caption: "Naperville sensory gym", position: "50% 60%" },
      { src: t("gallery-reception.jpg"), alt: "The front desk of the Downers Grove Adult Learning Center with the a.c.e. therapies logo on the wall", caption: "Downers Grove", position: "50% 45%" },
      { src: t("gallery-play-corner.jpg"), alt: "A cozy play corner with a colorful alphabet rug and a play tent", position: "50% 60%" },
      { src: t("gallery-kitchen.jpg"), alt: "A full kitchen used for daily living skills at the Adult Learning Center", caption: "Life skills kitchen", position: "50% 55%" },
      { src: t("gallery-paintings.jpg"), alt: "Two young adults on a couch proudly holding up their paintings", caption: "Proud artists", position: "50% 45%" },
      { src: t("gallery-pet-store.jpg"), alt: "A girl and her therapist feeding a bird at a pet store", caption: "Community outings", position: "50% 40%" },
      { src: t("gallery-classroom.jpg"), alt: "A bright therapy room with a red table, green chairs and learning materials", position: "50% 60%" },
    ],
  },

  // Home and /frequently-asked-questions (names only; the site shows no insurer logos)
  insurance: {
    title: "Insurance we accept",
    intro: "We help gather your insurance information during intake so we can give you a verification of benefits before therapy starts.",
    items: [
      { name: "Meridian" },
      { name: "Blue Cross Community Health Plans" },
      { name: "Blue Cross Blue Shield PPO" },
      { name: "Cigna" },
      { name: "Aetna" },
      { name: "Magellan" },
      { name: "UnitedHealthcare (Optum, UMR, UBM)" },
    ],
    note: "Meridian and BCBS Community Health Plans (Medicaid) are accepted for ABA at our Naperville and Merrionette Park centers. BCBS PPO, Cigna, Aetna, Magellan and United Healthcare (Optum, UMR, UBM) are accepted at all locations.",
  },

  // Header and footer icons on every page
  socials: [
    { network: "facebook", href: "https://www.facebook.com/acetherapiesofficial/" },
    { network: "instagram", href: "https://www.instagram.com/ace.therapies/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/a-c-e-behavior-solutions/" },
  ],

  faqs: [
    {
      q: "How do we start receiving services?",
      a: "Call our team at 708-792-0162. We learn about your child's needs and guide you through intake, gathering your insurance information, diagnostic reports, any SLP or OT prescriptions and the intake packet so we can verify your benefits. Intake takes about six weeks in all.",
    },
    {
      q: "What if my child is not diagnosed?",
      a: "ABA requires a medical diagnosis of Autism Spectrum Disorder with a report from an approved provider, such as a neurologist, clinical psychologist or psychiatrist. Speech and occupational therapy do not need a diagnosis, but we do need a prescription from your child's doctor.",
    },
    {
      q: "What ages do you serve?",
      a: "Children ages 2 to 14 in our pediatric centers in Merrionette Park and Naperville, and ages 15 and older in our Adult Learning Center in Downers Grove, each with an individualized plan and flexible hours.",
    },
    {
      q: "How many hours of therapy will my child need?",
      a: "We set the hours based on clinical need, anywhere from 10 to 40 a week, and we work to accommodate your schedule. We do not believe in a one-size-fits-all solution.",
    },
    {
      q: "How long will my child need therapy?",
      a: "Our goal is to help your child gain the skills to thrive independently, not to keep them in therapy longer than necessary. We review goals and progress regularly and are always open with you about expectations and next steps.",
    },
    {
      q: "Do you offer therapy at home?",
      a: "Yes. Alongside our centers, our occupational and speech therapists offer in-home treatment so children can learn in their own natural environment.",
    },
    {
      q: "Which diagnoses do you work with?",
      a: "Autism, including profound autism, ADHD, sensory processing disorder, Down syndrome, developmental delays, speech and language disorders such as apraxia and dysarthria, cognitive-communication disorders and more.",
    },
  ],

  start: {
    title: "Let's take the first step together",
    body: "Schedule your free, confidential consultation and talk with our owner about how our team can help your child ace life. We respond within 24 hours.",
    formTitle: "Book a free consultation",
    formIntro: "Let us know a good time to reach you by email or phone.",
  },

  footer: [
    ["Services", ["ABA therapy", "Occupational therapy", "Speech therapy", "Adult Learning Center"]],
    ["Locations", ["Merrionette Park", "Naperville", "Downers Grove"]],
    ["Families", ["Our team", "FAQ", "Contact us"]],
  ],
  copyrightName: "a.c.e. Therapies",
  previewNote: "Every photo, headshot, the logo and the words are your own, from your current site.",
};

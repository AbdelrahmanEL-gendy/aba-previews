import type { Tenant } from "./types";

// Facts read on Dec 20 2026 from tlcgeorgia.com (Duda), the practice's own site: home, /our-team, /locations,
// /roswell-east, /roswell-west, /kennesaw, /gainesville, /cumming, /aba-therapy, /early-intervention-aba-therapy,
// /fly-aba-program, /food-school, /speech-and-language, /feeding-therapy, /occupational-therapy, /faq, /contact and
// /referrals. Every fact and photo is logged with its page URL in aba-previews-src/tlc-georgia/NOTES.md.
// Photos: all their own. The therapy-table photos, the lit clinic sign with a child (it reads "EST. 2013"), the
// classroom, the Northmeadow building, Food School and the outdoor shots come from their pages; the portraits come
// from Our Team. Amy Squires leads the story, so she is not repeated in the team grid. The small stock feeding
// photo and the Pexels landscape on the location pages are not used.
// Their header banner names four locations, but the menu and location pages list five (two Roswell clinics,
// Kennesaw, and in-home ABA in Gainesville and Cumming). The preview shows all five.
// Reviews: the testimonials on their homepage, verbatim, with the names as published. The one-line
// "Me gusta mucho este lugar!" is left off so the cards sit in two even rows.
// The mission is folded into the approach section (no separate voice band) to keep the phone page shorter.
// Logo: their own transparent "logo transparent-10 cropped.png", trimmed. Colours: the logo navy and the yellow gear
// (also their site's button navy and yellow).

const t = (p: string) => `/t/tlc-georgia/${p}`;

export const tlcGeorgia: Tenant = {
  slug: "tlc-georgia",
  name: "Therapy & Learning Center of Georgia",
  source: "https://www.tlcgeorgia.com",
  readOn: "Dec 20 2026",

  logo: { src: t("logo.png"), width: 900, height: 241, alt: "Therapy & Learning Center of Georgia" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#016097",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe6f5",
    brandDeep: "#016097",
    soft: "#e7f4fb",
    accent: "#fac415",
    accentHover: "#ffd54a",
    onAccent: "#10263a",
    accentSoft: "#fff5d1",
    ink: "#10263a",
    ink2: "#4a5b6b",
    line: "#d5e6f0",
    deep: "#063552",
    onDeepMuted: "#bcd9ec",
  },

  contact: {
    phone: "(678) 824-2145",
    phoneHref: "tel:+16788242145",
    email: "info@tlcgeorgia.com",
    fax: "(404) 937-2983",
  },
  primaryAction: "Make an appointment",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our team" },
    { href: "#reviews", label: "Families" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Mission: "specialized, multidisciplinary therapy services to address the whole child"
    lead: "Therapy that supports",
    highlight: "the whole child",
    sub: "ABA, speech, occupational and feeding therapy for children with autism and developmental delays, at our Roswell and Kennesaw clinics and in homes around Gainesville and Cumming. Spanish translators available.",
    background: {
      src: t("hero-therapist-girl.jpg"),
      alt: "A smiling therapist and a young girl working together at a small table in a TLC therapy room",
      position: "50% 55%",
    },
    photos: [
      { src: t("hero-sign.jpg"), alt: "A little girl standing beside the lit Therapy & Learning Center of Georgia sign", position: "72% 50%" },
      { src: t("hero-paint.jpg"), alt: "Two girls with paint on their hands and feet laughing during an art activity", position: "50% 40%" },
    ],
    finderTitle: "Five TLC locations in Georgia",
  },

  // The Locations menu on every page
  areas: [
    { name: "Roswell (Elkins)" },
    { name: "Roswell (Northmeadow)" },
    { name: "Kennesaw" },
    { name: "Gainesville" },
    { name: "Cumming" },
  ],
  settings: [
    { icon: "heart", label: "ABA therapy" },
    { icon: "users", label: "Spanish translators" },
  ],

  proofs: [
    { icon: "award", label: "Serving Georgia families since 2013" },
    { icon: "sparkles", label: "ABA, speech, OT and feeding therapy" },
    { icon: "users", label: "BCBAs, SLPs and OTs working as one team" },
    { icon: "pin", label: "Five locations, clinic and in-home" },
    { icon: "shield", label: "In network with Medicaid, Anthem BCBS, Aetna and more" },
    { icon: "calendar", label: "We reply within 48 hours" },
  ],

  // Home "TLC's P.A.C.T. service model", "Our Mission" and "Why Choose TLC?"; /aba-therapy support team
  approach: {
    title: "The P.A.C.T. model: together, stronger",
    body: "Our mission is to improve the lives of children and their families through specialized, multidisciplinary therapy that addresses the whole child. Under P.A.C.T., Professionals Achieving Collaboration in Therapy, our Board Certified Behavior Analysts, speech-language pathologists and occupational therapists plan together.",
    photo: { src: t("approach-table.jpg"), alt: "A TLC therapist smiling at a young girl with a blue bow during a table activity" },
    points: [
      ["Every discipline, one plan", "ABA, speech and OT collaborate on each child, so language, feeding and motor skills carry through the whole day."],
      ["A program for every child", "From full-day early intervention ABA with speech and OT built in, to short visits for speech or occupational therapy only."],
      ["One-on-one support", "Each child works 1:1 with a Registered Behavior Technician, under a BCBA who designs and supervises the program."],
      ["Parents as partners", "Parents attend regular meetings and learn strategies to use at home, so new skills grow beyond our walls."],
    ],
  },

  services: {
    title: "Everything your child needs in one place",
    intro: "From full-day ABA for toddlers to speech or OT visits after school, each program is built around your child.",
    items: [
      {
        id: "early-intervention",
        short: "Early intervention ABA",
        title: "Early intervention ABA",
        body: "A full-day program, Monday to Friday from 8:30 AM to 4 PM, for children with autism from about age two. Circle time, play, arts and crafts and 1:1 teaching, with speech and OT built into the day and school readiness throughout.",
        photo: t("svc-stacking.jpg"),
        alt: "A therapist helping a toddler stack colorful cups at a table",
      },
      {
        id: "fly",
        short: "FLY program",
        title: "FLY for ages 6 to 12",
        body: "Functional Learning for Youth brings like-aged children together to build friendships, daily living and communication skills. Full or half days at our Elkins Road clinic.",
        photo: t("svc-outdoors.jpg"),
        alt: "A smiling boy in a dinosaur shirt standing outdoors among autumn leaves",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech and language therapy",
        body: "Play-based individual speech, language and feeding therapy, with social skills groups in the summer and close work with the ABA team.",
        photo: t("approach-table.jpg"),
        alt: "A TLC therapist smiling at a young girl during a table activity",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy",
        body: "Fine and gross motor skills, sensory processing, handwriting and self-care, including Handwriting Without Tears, Sensory Integration Therapy and Therapeutic Listening.",
        photo: t("gallery-swing.jpg"),
        alt: "A smiling little girl in a playground swing",
      },
      {
        id: "feeding",
        short: "Feeding therapy",
        title: "Feeding therapy",
        body: "For picky eaters, food refusal, gagging or mealtime tantrums. Our SLPs use the SOS Approach to Feeding, working with our OTs on sensory and motor needs.",
        photo: t("gallery-food-school.jpg"),
        alt: "Children at a low table with their therapists during a group activity",
      },
      {
        id: "food-school",
        short: "Food School",
        title: "Food School",
        body: "A feeding group for our Roswell day program, led by an SOS-trained speech-language pathologist. Children explore new foods on their own terms, with their RBT beside them and parents always welcome to join.",
        photo: t("gallery-classroom.jpg"),
        alt: "A bright TLC classroom with small tables and a colorful rug",
      },
    ],
  },

  // /aba-therapy and /fly-aba-program FAQ, "What is the process for getting approved for services?", and /faq
  steps: {
    title: "How to get started",
    intro: "From your first call to your child's first session usually takes about six weeks. We guide you through each step.",
    items: [
      { title: "Reach out", body: "Call us or send a request. We get back to every family within 48 hours." },
      { title: "Send your documents", body: "An ABA intake form, a pediatrician referral, the evaluation diagnosing autism and a copy of your driver's license." },
      { title: "We check your benefits", body: "We verify your coverage, tell you the cost, and file out of network for you when needed." },
      { title: "Evaluation and plan", body: "Your child is evaluated and we share the treatment plan and our recommendation with you." },
      { title: "Therapy begins", body: "Care is usually authorized in six-month intervals, often for 20 to 40 hours a week of ABA." },
    ],
  },

  where: {
    title: "Five locations, one team",
    body: "Clinic-based ABA, speech and occupational therapy in Roswell and Kennesaw, and in-home ABA for families in and around Gainesville and Cumming. Our Roswell clinics also serve Alpharetta, Johns Creek and East Cobb; Kennesaw serves Marietta, Acworth, Woodstock and Canton.",
    office: {
      label: "Our locations",
      lines: [
        "Roswell (Elkins): 11285 Elkins Road, Suite G2, Roswell, GA 30076",
        "Roswell (Northmeadow): 1329 Northmeadow Parkway, Roswell, GA 30076",
        "Kennesaw: 3900 Legacy Park Boulevard, Suite A-100, Kennesaw, GA 30144",
        "Gainesville and Cumming: in-home ABA",
        "Monday to Friday, 8:30 AM to 5:30 PM",
      ],
    },
    extra: "Gainesville and Cumming families are enrolling now with no wait list. Spanish translators are available.",
  },

  // /our-team, "Meet The Founder"
  story: {
    eyebrow: "Our founder",
    title: "Started by an SLP and mom",
    paragraphs: [
      "Amy Squires is a speech-language pathologist and the founder and CEO of TLC Georgia. She studied psychology at James Madison University and earned her master's in Communication Sciences and Disorders at Florida Atlantic University, where she was named Graduate Student of the Year.",
      "She spent many of her early years training with Board Certified Behavior Analysts to prepare to work with children with autism. A mother of several children herself, she saw that families needed one safe place where their children could get ABA, speech, feeding and occupational therapy.",
      "Amy developed the P.A.C.T. service delivery model for her team, believing the best outcomes come when every discipline works together to meet the needs of children and their families.",
    ],
    photo: { src: t("team-amy.jpg"), alt: "Amy Squires, founder and CEO of Therapy & Learning Center of Georgia", caption: "Amy Squires, founder", position: "50% 30%" },
    signoff: { name: "Amy Squires, M.S., CCC-SLP", role: "Founder and CEO" },
  },

  // /our-team, "Our Team"
  team: {
    title: "The people behind TLC",
    intro: "Our clinical and operations leaders, alongside the BCBAs, RBTs and therapists who work with your child every day.",
    style: "portrait",
    people: [
      { name: "Bonnie Webster, M.C.D., CCC-SLP", role: "Clinical Director, Speech and OT", photo: t("team-bonnie.jpg") },
      { name: "Abigail Soffera, BCBA", role: "Director of ABA", photo: t("team-abigail.jpg") },
      { name: "Susan Marfice", role: "ABA Supervisor", photo: t("team-susan.jpg") },
      { name: "Mary White", role: "Human Resources Manager", photo: t("team-mary.jpg") },
      { name: "Tania Ordonez", role: "Operations Manager", photo: t("team-tania.jpg") },
    ],
  },

  // A look around, from their service and location pages
  gallery: {
    title: "A look inside TLC",
    intro: "Bright classrooms, group time at the table and plenty of play, at our clinics and beyond.",
    items: [
      { src: t("gallery-classroom.jpg"), alt: "A bright classroom with small tables, shelves of toys and a colorful alphabet rug", caption: "A TLC classroom", position: "50% 55%" },
      { src: t("gallery-northmeadow.jpg"), alt: "The brick building of the TLC Northmeadow clinic in Roswell", caption: "Our Northmeadow clinic in Roswell", position: "45% 55%" },
      { src: t("gallery-food-school.jpg"), alt: "Children and therapists gathered around a low table for a group activity", caption: "Group time at the table", position: "50% 60%" },
      { src: t("gallery-swing.jpg"), alt: "A smiling little girl with braids in a playground swing", caption: "Time to play outside", position: "50% 35%" },
      { src: t("gallery-chalk.jpg"), alt: "A toddler in sunglasses drawing with chalk on a wooden deck", caption: "Learning through play", position: "50% 45%" },
    ],
  },

  // Homepage testimonials, verbatim, with the names as published
  reviews: {
    title: "What our clients say",
    intro: "Parents and grandparents from Roswell, Kennesaw and beyond, in their own words.",
    items: [
      {
        quote: "Such an amazing place! Ms. Michelle is amazing and all the staff is so kind and helpful. My son has improved so much in just two months of being there.",
        name: "A happy Cobb County mom!",
      },
      {
        quote: "Play-based learning, evidence based practices,and also can include speech and OT, even feeding therapy. It has been wonderful for us and I've seen amazing improvements that were evident even after the first week.",
        name: "A happy mom in Kennesaw!",
      },
      {
        quote: "TLC Georgia-I cannot say enough wonderful things about the help our daughter received from this friendly and compassionate practice. Visualizing and Verbalizing as well as speech therapy to fix those R's (in just 2 months!)! Thank you!",
        name: "Susie",
      },
      {
        quote: "My grandson has been attending this location from the time they opened. They have the best staff. They have awesome communications from both the RBT's and the BCBA's. I have Bi-Weekly meetings with his BCBA and we are able to discuss progress and get recommendations. They have just increased their space and they know have a pre-k type of environment. This makes it so much better for the kids to work in peers. Did I mention they best part, each kid has their own RBT they work with daily. They switch the staff and kids up so they can work with different skill sets. They are also great for Speech Therapy and Occupational Therapy. My grandson is getting ready to start Feeding Therapy and setting it up and he will also get that during that day. You will not find a better place to go with such an awesome staff as this place!",
        name: "A happy Kennesaw Papa!",
      },
      {
        quote: "We have been taking our son to Therapy and Learning Center of Georgia since being diagnosed with a non-verbal learning disorder along with ADHD. We noticed our son had social difficulties & was very shy. We saw a pediatric neurologist who recommended a social group. Finding a child focused social group was very important and Mrs. Squires made sure that our son was in a group of children of the same age and similar diagnosis. After just a few sessions our son was more confident and was \"coming out of his shell\". Miss Amy's curriculum is fun, easy and interesting for a child to keep engaged. She also teaches at the Art Barn where friendly animals and art make a child feel more at ease and enables kids to be a kids! Our son is not as socially awkward after going to therapy at the art barn. The self confidence that Miss Amy helped my son develop is priceless.",
        name: "A very happy Mom in Canton",
      },
      {
        quote: "Muy vuen lugar recomendado las terapista son muy lindas y atentas mi niño las adoras 🤩aparte ablan español y inglés te ayudan con cual quiera duda q tengas las Admi the Elkins soy muy lindas y amables Jessica shagra isabeli recomendado.",
        name: "Un papa feliz en Roswell",
      },
    ],
  },

  // /faq, /contact and /aba-therapy (in-network lists differ by service; names only, no logos on the site)
  insurance: {
    title: "In network with most insurance companies",
    intro: "We check your benefits before therapy starts and file out of network for other insurers on your behalf.",
    items: [
      { name: "Medicaid" },
      { name: "Amerigroup" },
      { name: "CareSource" },
      { name: "Peach State Health Plan" },
      { name: "Anthem Blue Cross Blue Shield" },
      { name: "Aetna" },
      { name: "UnitedHealthcare" },
      { name: "Katie Beckett Deeming Waiver" },
    ],
    note: "In-network plans differ for ABA, speech and OT, so ask us about yours. We are also approved providers for Avita and Georgia Community Support and Solutions for camps and groups.",
  },

  // Social icons in the site header and footer (the Facebook page is still under their earlier name)
  socials: [
    { network: "facebook", href: "https://www.facebook.com/MiltonSpeechPathology/" },
    { network: "instagram", href: "https://www.instagram.com/tlcgeorgia/" },
    { network: "linkedin", href: "https://www.linkedin.com/company/therapy-and-learning-center-of-ga/" },
    { network: "youtube", href: "https://www.youtube.com/@amysquires8113" },
  ],

  order: ["proofs", "services", "approach", "gallery", "how", "story", "team", "reviews", "where", "faq", "start"],

  faqs: [
    {
      q: "Which insurance do you take?",
      a: "For ABA we are in network with Amerigroup, CareSource, Peach State, Medicaid, Anthem BCBS and Aetna, and we accept Katie Beckett. Speech therapy adds UnitedHealthcare, and occupational therapy takes BlueCross BlueShield, UnitedHealthcare, Medicaid, Amerigroup, CareSource and Peach State. We file out of network for other commercial plans.",
    },
    {
      q: "How much do services cost?",
      a: "It varies. If we are in network with your plan and it covers the therapy, you are charged the contracted rates. We check your benefits first and tell you the cost. Contact us about self-pay rates.",
    },
    {
      q: "What do I need to get started with ABA?",
      a: "Call our office and send an ABA intake form, a referral from your pediatrician, the psychological evaluation diagnosing your child with autism and a copy of your driver's license.",
    },
    {
      q: "How long until therapy starts?",
      a: "About six weeks from your first call. Children are generally authorized in six-month intervals, for 20 to 40 hours of ABA a week.",
    },
    {
      q: "What does a day in early intervention look like?",
      a: "The comprehensive program runs Monday to Friday, 8:30 AM to 4 PM. A typical day mixes OT, ABA with circle time, arts and crafts, play and centers, lunch, speech therapy and more ABA in the afternoon, all under one roof.",
    },
    {
      q: "Do you have a program for older children?",
      a: "Yes. FLY, our Functional Learning for Youth program, is for children ages 6 to 12, Monday to Friday from 9 AM to 5 PM with half-day options. It is offered at our Elkins Road location in Roswell.",
    },
    {
      q: "Can insurance pay for tutoring or camps?",
      a: "No. Tutoring, academic intervention and Orton-Gillingham services are not medical treatment, and insurers do not cover camps. We are approved providers for Avita and Georgia Community Support and Solutions for camps and groups.",
    },
  ],

  start: {
    title: "Make an appointment",
    body: "Tell us about your child and the location that suits you. We will contact you within 48 hours, and Spanish translators are available.",
    formTitle: "Request an appointment",
    formIntro: "Share your details and our team will answer your questions and explain the next steps.",
  },

  footer: [
    ["Services", ["Early intervention ABA", "FLY program", "Speech therapy", "Occupational therapy", "Feeding therapy"]],
    ["Locations", ["Roswell (Elkins)", "Roswell (Northmeadow)", "Kennesaw", "Gainesville", "Cumming"]],
    ["Families", ["Our team", "FAQ", "Contact us"]],
  ],
  copyrightName: "Therapy & Learning Center of Georgia",
  previewNote: "Every photo, portrait, the logo and the family reviews are your own, from your current site.",
};

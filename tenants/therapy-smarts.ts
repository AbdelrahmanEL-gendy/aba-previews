import type { Tenant } from "./types";

// Facts read from therapysmarts.net on Dec 12 2026: home, /our-mission, /our-promise, /our-team,
// /our-team/aba-team, /our-team/admin-team, /applied-behavioral-analysis-aba, /speech-language-therapy,
// /occupational-therapy, /feeding-therapy, /faq, /billing, /contact-us, /testimonials, /tour-our-clinics,
// /durham-pediatric-therapy and /chapel-hill-pediatric-therapy. Every fact is logged with its page in
// aba-previews-src/therapy-smarts/NOTES.md.
// The story and the voice quote come from Avani Shah's "To My Fellow Parents" letter on /our-promise,
// paraphrased closely (the quote is word for word). Reviews are copied exactly: Janet Domenico from
// /testimonials, the other two from the "Our Reviews from Parents" block on the homepage (the last one
// trimmed before its closing "Thank you!"). Every photo is their own, from their homepage slider, service
// pages, clinic pages and team pages. Team headshots are their own round cut-outs, so the style is "round".

const t = (p: string) => `/t/therapy-smarts/${p}`;

export const therapySmarts: Tenant = {
  slug: "therapy-smarts",
  name: "Therapy Smarts",
  source: "https://therapysmarts.net",
  readOn: "Dec 12 2026",

  // Their header logo (orange T mark, blue and orange wordmark, "Pediatric Therapy Services" line), trimmed
  logo: { src: t("logo.png"), width: 1200, height: 326, alt: "Therapy Smarts, Pediatric Therapy Services" },
  motif: "plain",
  font: "outfit",
  // Logo blue #23B7E6 and orange #E18B25, deepened where text sits on them
  theme: {
    brand: "#0d4a66",
    onBrand: "#ffffff",
    onBrandMuted: "#cfe6f2",
    brandDeep: "#0b6f99",
    soft: "#e6f6fc",
    accent: "#f0952d",
    accentHover: "#e0821a",
    onAccent: "#1c1206",
    accentSoft: "#fdebd5",
    ink: "#14262f",
    ink2: "#45585f",
    line: "#d9e8ef",
    deep: "#0a2f42",
    onDeepMuted: "#b9d3e0",
  },

  contact: {
    phone: "(919) 378-1340",
    phoneHref: "tel:+19193781340",
    email: "office@therapysmarts.net",
    fax: "(888) 975-6815",
    address: ["1920 NC-54, Suites 240 and 360", "Durham, NC 27713"],
  },
  primaryAction: "Request an evaluation",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#team", label: "Our team" },
    { href: "#how", label: "Getting started" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    // Their mission line: "Turning challenges into triumphs one child at a time"
    lead: "Challenges",
    highlight: "into triumphs",
    sub: "Therapist-led and family-owned since 2016. Play-based ABA, speech, occupational, feeding and physical therapy for children in Durham and Chapel Hill, all under one roof.",
    background: {
      src: t("hero.jpg"),
      alt: "A laughing boy hanging from a trapeze bar in front of the climbing wall, a therapist steadying him from behind",
      position: "50% 55%",
    },
    photos: [
      { src: t("hero-boys.jpg"), alt: "Two smiling boys lying side by side on a big blue cushion, chins in their hands", position: "50% 52%" },
      { src: t("hero-girl.jpg"), alt: "A little girl throwing both arms in the air and cheering", position: "50% 30%" },
    ],
    finderTitle: "Serving families across the Triangle",
  },

  areas: [
    { name: "Durham" },
    { name: "Chapel Hill" },
    { name: "Hillsborough" },
    { name: "Raleigh" },
    { name: "Cary" },
    { name: "Apex" },
    { name: "Morrisville" },
  ],
  settings: [
    { icon: "users", label: "Our two clinics" },
    { icon: "home", label: "Home or daycare (some zip codes)" },
    { icon: "video", label: "Teletherapy" },
    { icon: "clock", label: "Monday to Friday, 8 am to 5 pm" },
  ],

  // The awards have their own row under the hero (badges), so these stay on the practice itself
  proofs: [
    { icon: "heart", label: "Therapist-led and family-owned since 2016" },
    { icon: "sparkles", label: "Speech, OT, PT, feeding and ABA under one roof" },
    { icon: "pin", label: "Clinics in South Durham and Chapel Hill" },
    { icon: "shield", label: "In network with NC Medicaid, BCBS, Aetna, Cigna and UnitedHealthcare" },
  ],

  services: {
    layout: "grid",
    title: "Therapy that feels like play",
    intro: "FUNction Junction, our play-based ABA program, sits beside speech, occupational, feeding and physical therapy in the same clinics, so your child's whole team works under one roof.",
    items: [
      {
        id: "aba",
        short: "ABA therapy",
        title: "FUNction Junction ABA",
        body: "Child-led, play-based ABA for children 2 to 10 with autism, in a natural preschool setting. A BCBA's evaluation shapes each child's time, and children share a classroom with peers at a similar skill level. The full-day program for ages 2 to 5 runs 35 to 40 hours a week.",
        photo: t("svc-aba.jpg"),
        alt: "A boy building a Mr. Potato Head at a classroom table",
      },
      {
        id: "afterschool",
        short: "Afterschool ABA",
        title: "Afterschool ABA, ages 6 to 13",
        body: "Structured, skill-building support after the school day, 8 to 10 hours a week. Older learners work on problem solving, social communication, self-advocacy and self-regulation.",
        photo: t("svc-afterschool.jpg"),
        alt: "A therapist sitting on a play mat on a porch with a boy who is working on a card activity",
      },
      {
        id: "speech",
        short: "Speech therapy",
        title: "Speech and language therapy",
        body: "Clear speech sounds, vocabulary and grammar, the unspoken rules of conversation, and the oral motor skills behind eating. Our SLPs believe communication is the key to connection.",
        photo: t("svc-speech.jpg"),
        alt: "A speech therapist sitting on a floor mat with a boy, both holding a small toy between them",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy",
        body: "Help with daily routines, sensory processing, fine motor skills and self-care, so everyday hurdles turn into big accomplishments. Our therapists use our sensory gyms to help each child regulate and focus.",
        photo: t("svc-ot.jpg"),
        alt: "A therapist helping a toddler climb a wooden ladder",
      },
      {
        id: "feeding",
        short: "Feeding therapy",
        title: "Feeding therapy",
        body: "For picky eating, gagging, trouble chewing or swallowing, and hard moves to solid food. An occupational or speech therapist finds whether the cause is sensory, motor or both, then builds a plan around your child.",
        photo: t("svc-feeding.jpg"),
        alt: "A therapist and a boy flipping a tortilla in a pan together in the clinic kitchen",
      },
      {
        id: "pt",
        short: "Physical therapy",
        title: "Physical therapy",
        body: "Strength, balance and endurance, a safe walking pattern, and the coordination for running, jumping and climbing, plus help learning to use walkers or wheelchairs.",
        photo: t("svc-pt.jpg"),
        alt: "A girl balancing on colorful stepping stones in the clinic gym",
      },
    ],
  },

  approach: {
    // Homepage "About Us" list, and the line under the hero
    title: "Why families choose Therapy Smarts",
    body: "Through play therapy, exploration of their environment and joyful engagement, we help improve your child's communication, motor, behavior and social skills.",
    photo: { src: t("approach.jpg"), alt: "A boy giving his therapist a high five across a classroom table" },
    points: [
      ["Sensory-based spaces", "Supportive treatment rooms and one of the largest privately owned pediatric sensory gyms in the Triangle."],
      ["Play rooted in evidence", "Fun, engaging, play-based therapy built on evidence-based practice."],
      ["The whole child", "We believe in the ABLE, not the LABEL, and treat your child's full developmental picture."],
      ["Neurodiversity-affirming care", "Therapy that respects how your child thinks, learns and communicates."],
      ["Your child's whole team", "We collaborate with parents, caregivers, doctors and teachers so progress carries over to home, school and community."],
      ["Everything under one roof", "Speech, OT, PT, ABA, psychological evaluations and mental health services, without driving across town."],
    ],
  },

  where: {
    title: "Two clinics in the Triangle, a third on the way",
    body: "Visit us in South Durham at 1920 NC-54 or in Chapel Hill at 1130 Weaver Dairy Road. Our Northwest Durham clinic at 2741 Campus Walk Avenue opens in January 2027.",
    office: { label: "South Durham clinic", lines: ["1920 NC-54, Suites 240 and 360", "Durham, NC 27713"] },
    extra: "We serve families from Durham, Southpoint, Raleigh and Morrisville at our Durham clinic, and from Chapel Hill, Carrboro, Hillsborough and North Chatham in Chapel Hill. Call us for an in-person or virtual tour.",
    photo: { src: t("where-ribbon.jpg"), alt: "The Therapy Smarts team cutting a ribbon under orange and blue balloons outside a Therapy Smarts clinic" },
  },

  team: {
    title: "The people your child will know",
    intro: "A therapist-led team, from the founder to the BCBAs and behavior technicians your child sees every week.",
    style: "round",
    people: [
      {
        name: "Avani Shah",
        role: "Founder & CEO, Multilingual SLP",
        photo: t("team-avani.jpg"),
        alt: "Avani Shah",
      },
      { name: "Sarup Shah", role: "Chief Financial and Operations Officer", photo: t("team-sarup.jpg"), alt: "Sarup Shah" },
      { name: "Ms. Lindsey", role: "ABA Clinic Manager & BCBA", photo: t("team-lindsey.jpg"), alt: "Ms. Lindsey" },
      { name: "Ms. Aubrey", role: "ABA Clinic Manager & BCBA", photo: t("team-aubrey.jpg"), alt: "Ms. Aubrey" },
      { name: "Ms. Daija", role: "Senior Board Certified Behavior Analyst", photo: t("team-daija.jpg"), alt: "Ms. Daija" },
      { name: "Ms. Kasie", role: "Board Certified Behavior Analyst", photo: t("team-kasie.jpg"), alt: "Ms. Kasie" },
      { name: "Mr. Je'von", role: "Qualified Autism Services Practitioner Supervisor", photo: t("team-jevon.jpg"), alt: "Mr. Je'von" },
      { name: "Mr. Carson", role: "Registered Behavior Technician I", photo: t("team-carson.jpg"), alt: "Mr. Carson" },
    ],
  },

  gallery: {
    eyebrow: "Take a tour",
    title: "A look inside our clinics",
    intro: "Rooms built for children, and one of the largest privately owned pediatric sensory gyms in the Triangle, designed to help children feel safe and ready for their next milestone.",
    items: [
      { src: t("gallery-gym.jpg"), alt: "The long sensory gym with platform swings, a nest swing, a roll bolster and an orange climbing house", caption: "Our sensory gym", position: "50% 60%" },
      { src: t("gallery-kitchen.jpg"), alt: "A little girl cooking at a play kitchen on a colorful foam floor", caption: "Pretend play", position: "50% 55%" },
      { src: t("gallery-boy.jpg"), alt: "A boy holding a tall orange toy and concentrating", caption: "Learning through play", position: "50% 35%" },
      { src: t("gallery-floor.jpg"), alt: "A toddler fitting shapes into a puzzle board on the gym floor while her therapist watches", caption: "Floor time", position: "40% 55%" },
      { src: t("gallery-table.jpg"), alt: "A boy standing at a small table with his therapist and a yellow chair", caption: "Table work", position: "50% 60%" },
      { src: t("gallery-busy-board.jpg"), alt: "A little girl exploring a big wooden busy board on the wall", caption: "The busy board", position: "60% 50%" },
      { src: t("gallery-letters.jpg"), alt: "A therapist and a boy reading a flip book on a rainbow rug in front of an alphabet wall", caption: "Letters and stories", position: "50% 60%" },
      { src: t("gallery-reading.jpg"), alt: "A toddler holding up a picture book in front of his therapist", caption: "Story time", position: "45% 40%" },
    ],
  },

  // Avani Shah's "To My Fellow Parents" letter on /our-promise, paraphrased closely
  story: {
    eyebrow: "Our promise",
    title: "A letter to my fellow parents",
    paragraphs: [
      "Imagine a place where your child is loved and cherished as if they were family, where the staff greet them with kindness and warmth and the rooms are full of laughter. Love here is not a passing feeling. It is a choice our team makes, with compassion, understanding and patience for every child.",
      "Our core values guide everything we do: passion, collaboration, gratitude, empowerment, excellence and FUNctional. Our therapists work hand in hand with families, help each child find the courage to try new things, and cheer for every small victory.",
      "It is not all serious business. We believe in having fun while working toward each child's maximum FUNctional potential, and we bring speech, OT, PT, feeding, ABA and mental health care together under one roof, so you spend less time in traffic and more time with your child.",
    ],
    photo: {
      src: t("story.jpg"),
      alt: "A boy in a firefighter costume exploring a wall busy board with his therapist",
      caption: "Since 2016",
      position: "50% 55%",
    },
    signoff: { name: "Avani Shah", role: "Founder & CEO" },
  },

  voice: {
    quote: "We believe in the power of love to transform lives, and we make it our mission to love your child like our own.",
    name: "Avani Shah",
    role: "Founder & CEO",
  },

  values: {
    title: "Our core values",
    items: ["Passion", "Collaboration", "Gratitude", "Empowerment", "Excellence", "FUNctional"],
  },

  // Copied exactly from /testimonials (first) and the homepage review block (second and third)
  reviews: {
    title: "What our parents say",
    intro: "From our testimonials page and the parent reviews on our homepage.",
    items: [
      {
        quote: "Avani, gave our son the gift of communication. We could never repay her for everything she has done for him, she takes her job so seriously and works so hard. We feel lucky to have her in our life. Everyone who knows our son is amazed at the progress he has made in one year. We know this would have never happened without Avani’s dedication and commitment to her profession. She is such a caring person that is why our son responded to her so well. We consider her a good friend and plan to keep her in our life. Thank you.",
        name: "Janet Domenico",
      },
      {
        quote: "We’ve had a very positive experience with Therapy Smarts. Glendaly is absolutely amazing, always excited to see our son, and very encouraging. She teaches him as well as us to be able to help him at home and our appointments are nothing but enjoyable. We have seen lots of improvement and look forward to more",
        name: "Patricia Najarian",
      },
      {
        quote: "I want to thank you therapy smarts for everything they have done for my daughter so far. I want to thank her therapist Sebastian and her ABA assistant, Kiara being her speech therapist, and Jamal for OT. They all have been good with aylin and they have shown the care they have for her improvement.",
        name: "Ebelyn Antunez",
      },
    ],
  },

  steps: {
    title: "How to get started",
    intro: "Getting started is simple, and we guide you every step of the way. If your insurance needs a referral, we request the orders from your pediatrician for you.",
    items: [
      { title: "Call or send a referral", body: "Call (919) 378-1340 or complete the referral form. We gather a few basic details about your child." },
      { title: "We check your coverage", body: "We verify your insurance and give you a clear cost estimate before services begin, so there are no surprises." },
      { title: "Your child's evaluation", body: "A licensed therapist or BCBA spends 1 to 2 hours getting to know your child, starting with play so they feel comfortable." },
      { title: "A plan, then therapy", body: "We review the results with you and outline the type, frequency and length of sessions your child needs." },
    ],
  },

  order: ["proofs", "services", "where", "reviews", "values", "gallery", "approach", "story", "voice", "team", "how", "start", "faq"],

  // Home "We've got you covered!" block shows these nine logos (/wp-content/uploads/2023/06/Picture-1..9.png,
  // white knocked out); the plan names without a logo are from /billing and /faq. Superbills: home.
  insurance: {
    title: "Insurance we accept",
    intro: "We are in network and file claims for these plans, and we verify your coverage and give you a clear cost estimate before services begin.",
    items: [
      { name: "NC Medicaid", logo: t("ins-nc-medicaid.png") },
      { name: "Blue Cross NC", logo: t("ins-bcbs-nc.png") },
      { name: "UnitedHealthcare", logo: t("ins-uhc.png") },
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Cigna", logo: t("ins-cigna.png") },
      { name: "AmeriHealth Caritas North Carolina", logo: t("ins-amerihealth.png") },
      { name: "Carolina Complete Health", logo: t("ins-carolina-complete.png") },
      { name: "UnitedHealthcare Community Plan", logo: t("ins-uhc-community.png") },
      { name: "WellCare", logo: t("ins-wellcare.png") },
      { name: "UMR" },
      { name: "Healthy Blue" },
      { name: "Alliance" },
      { name: "Vaya Health" },
      { name: "Trillium" },
      { name: "Partners" },
    ],
    note: "BCBS covers all plans except Blue Home, and Aetna all except Duke Select. With an out-of-network plan, we offer superbills you can submit yourself, and we also have a private pay rate.",
  },

  // Recognition named on /our-team, the speech and OT pages and /in-the-media (Awards and Recognitions).
  // No badge or logo artwork exists on their site (only photo posters), so these are set as type.
  badges: [
    { name: "Inc. 5000", detail: "No. 1,792 in 2025 and No. 1,218 in 2026 among America's fastest-growing companies" },
    { name: "Best of Durham 2026", detail: "A community favorite, voted by local readers" },
    { name: "Best of Chapel Hill 2026", detail: "A community favorite, voted by local readers" },
    { name: "FAST 100 honoree, 2026", detail: "Fastest-growing Asian American-owned businesses, USPAACC" },
  ],

  // Footer icons on every page, plus the Google listing the homepage reviews link to
  socials: [
    { network: "facebook", href: "https://www.facebook.com/therapysmarts" },
    { network: "youtube", href: "https://www.youtube.com/@therapysmartsinc" },
    { network: "linkedin", href: "https://www.linkedin.com/company/therapysmarts/" },
    { network: "instagram", href: "https://www.instagram.com/therapysmarts/" },
    { network: "google", href: "https://maps.app.goo.gl/KZC4Yi6niDgbewji8" },
  ],

  faqs: [
    {
      q: "Is my little one's development on track?",
      a: "Early intervention is key. Our online milestone check lets you look at your child's developmental progress from ages 1 to 6, and you can call us at (919) 378-1340 to talk through anything you notice.",
    },
    {
      q: "What ages do you work with?",
      a: "Children from infancy through adolescence. Speech, OT and PT are available from birth to 21. Our full-day ABA program is for ages 2 to 5, and our afterschool ABA program is for ages 6 to 13.",
    },
    {
      q: "Do I need a referral from a doctor?",
      a: "Give us a call at (919) 378-1340 to get started. If your insurance requires a referral, we handle requesting the orders from your pediatrician.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We are in network with NC Medicaid, BCBS (all except Blue Home), UnitedHealthcare, UMR, Aetna (all except Duke Select) and Cigna, plus managed care plans including Amerihealth Caritas, Healthy Blue, Carolina Complete Health, Wellcare of NC, Alliance, Vaya Health, Trillium and Partners. We also offer a private pay rate.",
    },
    {
      q: "How long is the wait for an appointment?",
      a: "Our goal is to schedule within 1 to 3 weeks of a referral. Morning slots before 3 pm have the shortest waits. After-school times are in high demand and can take longer.",
    },
    {
      q: "Can I sit in on my child's sessions?",
      a: "Yes. We strongly encourage caregiver involvement, and coaching for parents is part of our services. Your therapist will help you decide when to observe, join in or wait.",
    },
    {
      q: "Can I tour the clinic first?",
      a: "Yes. We welcome in-person and virtual tours, so you can see our space and meet our team before your child's first visit.",
    },
    {
      q: "Can therapy happen at home or online?",
      a: "Most therapy happens in our Durham and Chapel Hill clinics, where children can use our sensory gyms and equipment. We also see children at home or daycare in certain zip codes, and teletherapy may be available when clinically appropriate.",
    },
    {
      q: "Do you offer evaluations for autism?",
      a: "Yes. Our psychologist works with children from 2.5 years and offers autism, ADHD and anxiety evaluations, as well as educational and IQ testing.",
    },
  ],

  start: {
    title: "Let's take the first step together",
    body: "Tell us a little about your child, and our team will help you choose the right next step, verify your insurance and schedule an evaluation.",
    formTitle: "Request an evaluation",
    formIntro: "Our office is open Monday to Friday, 8 am to 5 pm.",
  },

  footer: [
    ["Services", ["ABA therapy", "Afterschool ABA", "Speech therapy", "Occupational therapy", "Feeding therapy", "Physical therapy"]],
    ["Clinics", ["South Durham", "Chapel Hill", "Northwest Durham, opening January 2027"]],
    ["About", ["Our team", "Our promise", "FAQ", "Contact"]],
  ],
  copyrightName: "Therapy Smarts, Inc",
  previewNote: "Every photo here is your own, from your homepage, service, clinic and team pages. The parent quotes are copied exactly from your testimonials page and homepage reviews, and the insurer logos are the ones on your homepage.",
};

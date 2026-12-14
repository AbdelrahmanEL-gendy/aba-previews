import type { Tenant } from "./types";

// Facts read from lamatherapies.com on Dec 12 2026: home, /aba, /speech-language, /ot, /new-patients,
// /meet-the-team, /get-started and /insurance-fees. Full facts log with page URLs in
// aba-previews-src/lama-therapy/NOTES.md.
// Clinics: the header says "Carrollwood | Lutz"; the footer lists 1315 W Fletcher Ave, Tampa, FL 33612
// and 2530 Green Forest Lane, Lutz, FL 33558; the Get Started form offers "Carrollwood Clinic" and "Lutz Clinic".
// ABA insurance: the /insurance-fees ABA section shows Cigna, Aetna, Florida Blue and UnitedHealthcare logos
// and says "We are not a Medicaid provider for ABA."
// Photos: all are their own. The six office photos on /new-patients and the staff headshots on /meet-the-team
// and /aba. The service photos on their homepage and service pages are licensed stock and are not used.
// Headshots are cropped to head and shoulders.
// Dec 14 (v2, paedia skin): insurer logos from /insurance-fees (Aetna.jpg, Cigna.jpg, FloridaBlue.jpg,
// UnitedHealthcare.jpg) and the homepage badge row (ASHA certified member, NBCOT, Tampa Bay Chamber 2025 Small
// Business of the Year finalist, 2026 People's Choice Best of the Best bronze) harvested into ins-* and badge-*.
// Socials: the Facebook and Instagram links on every page.

const t = (p: string) => `/t/lama-therapy/${p}`;

export const lamaTherapy: Tenant = {
  slug: "lama-therapy",
  name: "Lama Pediatric Therapy",
  source: "https://lamatherapies.com",
  readOn: "Dec 12 2026",

  // Navy lettering with the llama mark and "Speech, OT, ABA", transparent PNG (the footer puts it on a white pill)
  logo: { src: t("logo.png"), width: 900, height: 161, alt: "Lama Pediatric Therapy: Speech, OT, ABA" },
  motif: "plain",
  font: "nunito",
  // From their Elementor kit: primary #1C5373, secondary #DFACA8, cream #FDF9F4
  theme: {
    brand: "#1c5373",
    onBrand: "#ffffff",
    onBrandMuted: "#d6e5ee",
    brandDeep: "#1c5373",
    soft: "#fbf4ec",
    accent: "#dfaca8",
    accentHover: "#e8bdb9",
    onAccent: "#212426",
    accentSoft: "#f6e3e1",
    ink: "#212426",
    ink2: "#4d5357",
    line: "#ebe1d6",
    deep: "#163f58",
    onDeepMuted: "#c9dbe6",
  },

  contact: {
    phone: "813-269-4879",
    phoneHref: "tel:+18132694879",
    email: "Admin@LamaTherapies.com",
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#team", label: "Meet the team" },
    { href: "#how", label: "New patients" },
    { href: "#where", label: "Our clinics" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "full",
    lead: "Pediatric therapy",
    highlight: "in Tampa",
    tail: "",
    sub: "Speech and language therapy, ABA and occupational therapy at our clinics in Carrollwood and Lutz, because every child deserves specialized care for their unique needs. Hablamos Español.",
    background: {
      src: t("hero-gym.jpg"),
      alt: "The sensory gym at Lama Pediatric Therapy, with a hanging swing, a climbing frame and a crash mat",
      position: "62% 55%",
      mobilePosition: "66% 55%",
    },
    finderTitle: "Find your nearest clinic",
  },

  areas: [{ name: "Carrollwood" }, { name: "Lutz" }],
  settings: [
    { icon: "pin", label: "In our clinic" },
    { icon: "home", label: "At home, school or daycare for ABA" },
  ],

  proofs: [
    { icon: "users", label: "Speech, ABA and OT in one practice" },
    { icon: "heart", label: "Hablamos Español, with bilingual therapists" },
    { icon: "calendar", label: "A 6-month plan of care for every child" },
    { icon: "shield", label: "Aetna, Cigna, Florida Blue and UnitedHealthcare for ABA" },
  ],

  approach: {
    title: "Every child deserves specialized care",
    body: "Our team of experienced and compassionate therapists is committed to unlocking the potential of every child. We build each child's care around goals we set together with you during the evaluation, and share session summaries with ideas for carryover at home.",
    photo: {
      src: t("waiting-room.jpg"),
      alt: "The waiting room at Lama Pediatric Therapy, with a blue sofa, leather chairs and toys for children",
    },
    points: [
      ["Respect", "Your therapists treat you and your child with respect, and communicate openly and honestly with you."],
      ["Safe, quality care", "Safe, high-quality care, with treatment options based on evidence-based practices."],
      ["Goals made with you", "Your child's care is structured around specific goals, developed in collaboration with you."],
      ["Help at home", "Session summaries with suggestions for home carryover, so progress continues between visits."],
    ],
  },

  values: {
    title: "What our ABA therapists focus on",
    items: ["Skill acquisition", "Challenging behavior reduction", "Data collection and analysis", "Promoting independence", "Generalization"],
  },

  services: {
    title: "Three therapies, one team that knows your child",
    intro: "Speech, ABA, feeding and OT all happen in the same clinic spaces, so a child who needs more than one service sees one familiar team.",
    layout: "grid",
    items: [
      {
        id: "speech",
        short: "Speech + Language",
        title: "Speech + language therapy",
        body: "Articulation, receptive and expressive language, stuttering, feeding and AAC. We specialize in early intervention and see children from age one up to their teens. Hablamos Español.",
        photo: t("svc-speech.jpg"),
        alt: "A bright therapy room at Lama Pediatric Therapy with small tables and chairs",
      },
      {
        id: "aba",
        short: "ABA therapy",
        title: "Behavioral (ABA) therapy",
        body: "Tailored to your unique child, never one size fits all. Our goals do not seek to mask autism; we focus on functional skills such as communication and daily living skills.",
        photo: t("svc-aba.jpg"),
        alt: "A therapy room with a small trampoline, a slide, white chairs and shelves of toys",
      },
      {
        id: "ot",
        short: "Occupational therapy",
        title: "Occupational therapy",
        body: "Fine motor, gross motor, sensory processing, self-care and play skills, so your child gains independence in the daily tasks they find hard.",
        photo: t("svc-ot.jpg"),
        alt: "A carpeted therapy room with a hanging pod chair, a play kitchen and a teepee in the next room",
      },
    ],
  },

  team: {
    title: "Meet some of our team",
    intro: "Colleen leads a team of BCBAs, speech-language pathologists, occupational therapists and registered behavior technicians across our two clinics.",
    style: "portrait",
    people: [
      {
        name: "Colleen Lama, M.S., CCC-SLP, BCBA",
        role: "Owner",
        photo: t("team-colleen.jpg"),
        alt: "Colleen Lama",
        bio: "A speech-language pathologist with over ten years in pediatric speech therapy, and a BCBA since 2015. She specializes in early intervention and feeding difficulties.",
      },
      {
        name: "Emilee, M.S., BCBA",
        role: "Lead BCBA and Student Coordinator",
        photo: t("team-emilee.jpg"),
        alt: "Emilee, Lead BCBA",
        bio: "Found ABA while serving in the Peace Corps in the Philippines, then worked as an RBT in early intervention. She now mentors future behavior analysts.",
      },
      {
        name: "Sarah, M.A., BCBA",
        role: "Clinical Supervisor",
        photo: t("team-sarah.jpg"),
        alt: "Sarah, Clinical Supervisor",
        bio: "Provides clinical oversight across the ABA program, from BCBA supervision to program development, and works closely with therapists and families.",
      },
      {
        name: "Amy, M.A., BCBA",
        role: "Clinic Coordinator",
        photo: t("team-amy.jpg"),
        alt: "Amy, Clinic Coordinator",
        bio: "Eight years as a speech-language pathology assistant before becoming a BCBA, which gives her a unique view of interdisciplinary care.",
      },
      {
        name: "Maria, M.A., BCBA",
        role: "Bilingual Behavior Analyst",
        photo: t("team-maria.jpg"),
        alt: "Maria, bilingual BCBA",
        bio: "In ABA since 2021, growing from RBT to BCaBA to BCBA, with experience in school, clinic, community and home settings.",
      },
      {
        name: "Nathalie, M.S., BCBA",
        role: "Bilingual Behavior Analyst",
        photo: t("team-nathalie.jpg"),
        alt: "Nathalie, bilingual BCBA",
        bio: "In ABA since 2019, starting as an RBT. She works with children from 2.5 years old into adulthood.",
      },
      {
        name: "Morgan, M.S., CCC-SLP",
        role: "Lead Speech-Language Pathologist",
        photo: t("team-morgan.jpg"),
        alt: "Morgan, lead SLP",
        bio: "An Inside Out Level 2 sensory certified SLP passionate about thinking outside the box when it comes to functional communication.",
      },
      {
        name: "Logan, OTD",
        role: "Lead Occupational Therapist",
        photo: t("team-logan.jpg"),
        alt: "Logan, lead occupational therapist",
        bio: "Six years in pediatric OT and a believer in child-led play and family-centered care, because progress happens when therapy is engaging.",
      },
    ],
  },

  steps: {
    title: "Getting your child started is easy",
    intro: "As Leo the Llama says, getting started with LPT is easy. Call us at 813-269-4879 or fill out the form below, and our office will guide you from there.",
    items: [
      { title: "Chat with our office", body: "Tell us about your child's delays and needs, your insurance and the services you would like." },
      { title: "Referral and benefits check", body: "We complete an insurance referral and benefits check, and request authorization where it is needed." },
      { title: "Assessment at our clinic", body: "Your child's therapist uses standardized measures and a caregiver interview, then reviews the results with you before you leave." },
      { title: "Your first session", body: "We schedule your first session, where we complete a 6-month plan of care together." },
    ],
  },

  where: {
    title: "Two clinics, Carrollwood and Lutz",
    body: "Our clinic spaces are where our clinicians see children for speech, ABA, feeding and OT, so you will see toys and tools for every service we offer. We encourage showing your child photos of our space before you arrive, so it already feels familiar.",
    extra: "Carrollwood: 1315 W Fletcher Ave, Tampa, FL 33612. Lutz: 2530 Green Forest Lane, Lutz, FL 33558.",
  },

  story: {
    eyebrow: "Our story",
    title: "Speech and behavior, from the same person",
    paragraphs: [
      "Lama Pediatric Therapy is owned by Colleen Lama, M.S., CCC-SLP, BCBA. A graduate of Florida State University, Colleen is a licensed speech-language pathologist with over ten years of experience in pediatric speech and language therapy.",
      "In 2015 she expanded her education and became a Board Certified Behavior Analyst. She combines her speech-language and applied behavior analysis skills to provide quality therapy, and she specializes in early intervention and feeding difficulties.",
      "That same combination runs through the practice today: speech-language pathologists, occupational therapists, BCBAs and registered behavior technicians working with children and their families, at home and in the clinic.",
    ],
    photo: {
      src: t("clinic-building.jpg"),
      alt: "The front of a Lama Pediatric Therapy clinic, a single-story building under a large oak tree",
      position: "center 60%",
    },
    signoff: { name: "Colleen Lama", role: "Owner, Lama Pediatric Therapy" },
  },

  voice: {
    quote: "There is no one right way of thinking, learning, or behaving. We believe that children’s differences are not deficits.",
    name: "Lama Pediatric Therapy",
    role: "Our ABA approach",
  },

  reviews: {
    title: "From an LPT parent",
    intro: "One family's words about speech, ABA and OT at Lama Pediatric Therapy.",
    items: [
      {
        quote:
          "My 3-year-old has been with Lama for a little over a year now in ABA, Speech, and OT, and we absolutely love them. I cannot say enough good things about every single person who interacts with him there. He’s made the most progress this year, even acquiring a few words. They understand his strengths and care about him, and I am so impressed with his development. He loves his therapists and runs right up to the door every day.",
        name: "Jessica",
        detail: "LPT parent",
      },
    ],
  },

  order: ["proofs", "values", "services", "team", "how", "approach", "story", "voice", "reviews", "where", "faq", "start"],

  faqs: [
    {
      q: "What insurance do you accept?",
      a: "For ABA we accept Aetna, Cigna, Florida Blue and UnitedHealthcare. We are not a Medicaid provider for ABA. For speech therapy we accept Aetna, Tricare, UHC, Sunshine, Cigna, CMS, BCBS and Simply. Private pay rates are available, and we are a direct provider of the Family Empowerment Scholarship.",
    },
    {
      q: "How often is ABA?",
      a: "This varies for each child. We make an individualized plan that fits your child's needs and your family's schedule. Some schedules are three days a week for two or three hours, once a week for an hour, or five days a week for five hours a day.",
    },
    {
      q: "Who provides ABA therapy?",
      a: "ABA is a team approach. A BCBA performs the initial assessment and writes a 6-month plan of care, then trains and supervises the registered behavior technicians who work with your child. Parents also take part in parent training led by a BCBA.",
    },
    {
      q: "How long is the initial ABA appointment?",
      a: "Typically about an hour of face-to-face time with your child and family. We complete a standardized test, observe your child in natural settings and interview caregivers, then write a report on the skills to work on.",
    },
    {
      q: "What ages do you see for speech therapy?",
      a: "We see children from one up to teenagers. We specialize in early intervention, and we also serve school-aged children in articulation, language, fluency and more.",
    },
    {
      q: "Do you offer feeding therapy?",
      a: "Yes. Our speech therapists treat sensory aversions that affect eating, Colleen specializes in feeding difficulties, and our OT team includes a therapist trained in the SOS Approach to Feeding.",
    },
    {
      q: "Do I join my child for the session?",
      a: "You absolutely can. Sometimes we recommend your child comes back on their own to limit distractions, and we always review the session with you during the last 5 minutes, with ideas for carryover at home.",
    },
    {
      q: "Is there a waitlist?",
      a: "We may have a waitlist. When you contact us, we will add your child's information to it if needed.",
    },
  ],

  start: {
    title: "Take the first step to therapy with LPT",
    body: "Tell us about your child and the services you would like. If you prefer to speak to someone, call us at 813-269-4879.",
    formTitle: "Get started",
    formIntro: "Leave your details and our office will reach out to talk about your child's needs.",
  },

  footer: [
    ["Services", ["Speech + Language", "ABA therapy", "Occupational therapy"]],
    ["New patients", ["Steps to therapy", "Insurance and fees", "FAQ", "Contact us"]],
    ["About", ["Meet the team", "Carrollwood", "Lutz", "Blog"]],
  ],
  copyrightName: "Lama Pediatric Therapy",
  insurance: {
    title: "Insurance we accept for ABA",
    intro: "We are not a Medicaid provider for ABA. Private pay rates are available, and we are a direct provider of the Family Empowerment Scholarship.",
    items: [
      { name: "Aetna", logo: t("ins-aetna.png") },
      { name: "Cigna", logo: t("ins-cigna.png") },
      { name: "Florida Blue", logo: t("ins-florida-blue.png") },
      { name: "UnitedHealthcare", logo: t("ins-unitedhealthcare.png") },
    ],
  },
  badges: [
    { name: "People's Choice Best of the Best 2026, Bronze", logo: t("badge-best-of-the-best.png"), detail: "Memberships and awards" },
    { name: "Tampa Bay Chamber 2025 Small Business of the Year finalist", logo: t("badge-tampa-bay-chamber.png"), detail: "Memberships and awards" },
    { name: "American Speech-Language-Hearing Association, certified member", logo: t("badge-asha.png"), detail: "Memberships and awards" },
    { name: "National Board for Certification in Occupational Therapy", logo: t("badge-nbcot.png"), detail: "Memberships and awards" },
  ],
  socials: [
    { network: "facebook", href: "https://www.facebook.com/speechtherapytampa" },
    { network: "instagram", href: "https://www.instagram.com/lamapediatrictherapy" },
  ],
  previewNote:
    "Every photo on this page is your own: your clinic rooms and building from your New Patients page, and your team headshots. The insurer logos and badges are the ones on your site. No stock photos are used.",
};

import type { Tenant } from "./types";

// Facts read from brightsideabatherapy.com on Dec 12 2026: home, /aba-services-for-autism,
// /in-center-services, /in-home-aba-therapy, /hybrid-aba-therapy, /what-is-aba-therapy, /our-mission,
// /florida-aba-therapy-service-areas-brightside-aba, /aba-therapy-tampa-fl (Riverview), /lakeland,
// /aba-therapy-in-sun-city-center-fl, /aba-therapy-in-bradenton-fl, /aba-therapy-oldsmar-fl,
// /aba-therapy-virginia, /aba-therapy-fayetteville-nc, /careers, /meet-our-staff, /blog, /contact,
// /brightside-gallery, /aba-therapy-graduation-wall, /what-parents-say-about-us and /our-parents-love-us.
// Also read, but not used because the homepage and menu don't list them: /new-jersey,
// /nebraska-aba-therapy, /aba-therapy-in-orlando-fl, /aba-therapy-in-colorado-springs-colorado and the
// New Mexico "coming soon" page. The homepage and menu name Florida, Virginia and North Carolina.
// Service copy is condensed from their own service pages. The story is their Our Mission page, lightly
// trimmed. Reviews are quoted word for word: names from /what-parents-say-about-us, the "Father in
// Riverview, FL" style labels from /our-parents-love-us.
// Every photo is their own, from their gallery, graduation wall and homepage. The sensory gym with the
// hexagon ceiling lights and the pink climbing wall appear in their "Riverview, FL Center Walkthrough"
// video thumbnail, so only those are captioned as Riverview. Team is left out: /meet-our-staff names
// only Ashley Mohr, with no headshot.

const t = (p: string) => `/t/brightside-aba/${p}`;

export const brightsideAba: Tenant = {
  slug: "brightside-aba",
  name: "Brightside ABA Therapy",
  source: "https://brightsideabatherapy.com",
  readOn: "Dec 12 2026",

  // Their round sun logo; the name inside it is too small to read at header size, so the wordmark sits beside it
  logo: { src: t("logo.png"), width: 389, height: 400, alt: "", wordmark: "Brightside ABA Therapy" },
  motif: "plain",
  font: "poppins",
  theme: {
    brand: "#1f1a22",
    onBrand: "#ffffff",
    onBrandMuted: "#d8ccd6",
    brandDeep: "#b3246f",
    soft: "#fcf0f6",
    accent: "#c92c7f",
    accentHover: "#b0226d",
    onAccent: "#ffffff",
    accentSoft: "#fff6c4",
    ink: "#1f1a22",
    ink2: "#564c58",
    line: "#ecdfe8",
    deep: "#18141b",
    onDeepMuted: "#cfc3cd",
  },

  contact: {
    phone: "1-877-276-0626",
    phoneHref: "tel:+18772760626",
    email: "info@brightsideabatherapy.com",
    fax: "800-378-7240",
  },
  primaryAction: "Get started",

  nav: [
    { href: "#services", label: "Services" },
    { href: "#how", label: "Getting started" },
    { href: "#where", label: "Locations" },
    { href: "#faq", label: "FAQ" },
  ],

  hero: {
    layout: "split",
    // Homepage banner: "Evolution from Support to Independence"
    lead: "From support to",
    highlight: "independence",
    sub: "Personalized one-on-one ABA therapy for children with autism, at home, at school and in our centers across Florida, Virginia and North Carolina.",
    background: {
      src: t("hero-slide.webp"),
      alt: "A smiling boy sitting at the bottom of the green slide in the sensory gym at a Brightside center",
      position: "50% 22%",
    },
    finderTitle: "Find care near you",
  },

  areas: [
    { name: "Riverview, FL" },
    { name: "Sun City Center, FL" },
    { name: "Lakeland, FL" },
    { name: "Bradenton, FL" },
    { name: "Oldsmar, FL" },
    { name: "Virginia Beach, VA" },
    { name: "Fayetteville, NC" },
  ],
  settings: [
    { icon: "home", label: "At home" },
    { icon: "users", label: "At a Brightside center, where available" },
    { icon: "school", label: "At school, in certain locations" },
  ],

  proofs: [
    { icon: "heart", label: "Personalized one-on-one care" },
    { icon: "award", label: "Over a decade of ABA experience" },
    { icon: "shield", label: "Cigna, Aetna, United Healthcare and Tricare accepted" },
    { icon: "pin", label: "Serving Florida, Virginia and North Carolina" },
  ],

  gallery: {
    eyebrow: "Brightside gallery",
    title: "A sneak peek inside our centers",
    intro: "We're all about transparency, in your child's journey and in how we do ABA therapy. This is where the work happens: the sensory gym, the climbing wall, the swings and the quiet corners in between.",
    items: [
      {
        src: t("gallery-hug.webp"),
        alt: "A therapist in a pink Brightside shirt holding a boy who hugs him in front of the green climbing wall",
        caption: "A big hug at the climbing wall",
        position: "50% 30%",
      },
      {
        src: t("gallery-climbing-wall.webp"),
        alt: "A boy holding the ropes of a swing in front of the pink climbing wall at the Riverview center",
        caption: "The pink climbing wall",
        position: "50% 28%",
      },
      {
        src: t("gallery-pod-swing.webp"),
        alt: "A boy in a Sonic shirt sitting in a blue pod swing and holding up a peace sign",
        caption: "The pod swing",
        position: "50% 32%",
      },
      {
        src: t("gallery-bean-bags.webp"),
        alt: "A smiling girl peeking out from between big green bean bags",
        caption: "Hiding in the bean bags",
        position: "50% 50%",
      },
      {
        src: t("gallery-nest-swing.webp"),
        alt: "A corner of the sensory gym with hexagon ceiling lights, a nest swing, a ladder and a hot air balloon cutout",
        caption: "Sensory gym, Riverview",
        position: "50% 60%",
      },
      {
        src: t("gallery-play-houses.webp"),
        alt: "Two little play houses, a painted tree, a blue slide and a yellow and white hot air balloon cutout in a play room",
        caption: "Play houses and a slide",
        position: "50% 60%",
      },
      {
        src: t("gallery-soft-corner.webp"),
        alt: "A pink foam sofa with a flower cushion on an orange checkered rug",
        caption: "A soft, quiet corner",
        position: "50% 62%",
      },
      {
        src: t("gallery-spinner.webp"),
        alt: "A boy sitting on a blue spinning seat on the carpet, with the pink and yellow striped wall behind him",
        caption: "On the spinning seat",
        position: "50% 50%",
      },
    ],
  },

  approach: {
    // Homepage, "What Makes us Different?"
    title: "Every child shines in their own spotlight",
    body: "Our ABA therapy services are intentionally focused on a select number of children, so each one gets a personalized plan. We don't believe in a one-size-fits-all approach. We believe in focused attention, care tailored to your child, and clear communication with you at every step.",
    photo: { src: t("approach-smile.webp"), alt: "A boy in a Marvel shirt lying on the carpet and laughing, a foam building piece in his hand" },
    points: [
      ["You review the plan first", "After the initial treatment plan is written, we send it to you to review and sign off, so you are comfortable with it before therapy starts."],
      ["A BCBA in the session every week", "Your child's BCBA supervisor joins a session at least once a week to observe and adjust the program."],
      ["Parent training built in", "In weekly or bi-weekly parent training sessions, you learn what your child is working on and how to carry those skills into home life."],
      ["Honest documentation", "Every session is documented in real time, and the services we provide are exactly the services we bill to your insurance."],
    ],
  },

  services: {
    layout: "stack",
    // Sun City Center page: "a treatment plan that meets your child where they are"
    title: "Care that meets your child where they are",
    intro: "Center-based, in-home, in-school or a mix. Options depend on your location, and we walk you through them on the first call.",
    items: [
      {
        id: "center",
        short: "Center-based ABA",
        title: "Full-day programs in our centers",
        body: "For children ages 1 to 8. A structured day with peers, where your child can practice social skills and follow a schedule like school's, building the confidence for a smooth move into a mainstream classroom.",
        photo: t("svc-center.webp"),
        alt: "A smiling boy hanging from a wooden bar in front of a hot air balloon mural at a Brightside center",
      },
      {
        id: "home",
        short: "In-home ABA",
        title: "Therapy in the comfort of home",
        body: "Your BCBA writes a treatment plan and we match your child with a behavior technician who suits them. Both come to the first session, then your BCBA visits weekly to supervise and adjust the program.",
        photo: t("svc-home.webp"),
        alt: "Two boys building with foam pieces on an alphabet mat while their therapist sits with them",
      },
      {
        id: "hybrid",
        short: "Hybrid ABA",
        title: "A mix of home and center",
        body: "Some children go to school for half the day and join our center for the second half. Others need mornings at the center and sessions at home. We plan around your child and your family's schedule.",
        photo: t("svc-hybrid.webp"),
        alt: "A boy in a white shirt smiling up at the camera at a Brightside center",
      },
      {
        id: "school",
        short: "In-school ABA",
        title: "Support in your child's school",
        body: "Individualized support in your child's classroom, for success both academically and socially. We help with the details, like the school's permission for an outside therapy team and your insurance coverage.",
        photo: t("svc-school.webp"),
        alt: "A boy working at the Circle Time board with his therapist at a Brightside center",
      },
      {
        id: "speech-ot",
        short: "Speech and OT",
        title: "Speech and occupational therapy under one roof",
        body: "Our Riverview and Sun City Center centers host speech and occupational therapy providers who work closely with our team, so your child can receive more than one therapy in the same place. When clinically recommended, it becomes part of the ABA plan.",
        photo: t("svc-speech-ot.webp"),
        alt: "A therapist in a pink Brightside shirt smiling beside a boy working at a table",
      },
      {
        id: "parents",
        short: "Parent training",
        title: "Parent training and support",
        body: "Your BCBA meets with you regularly to talk through your child's progress and your questions. You learn what your child is working on and how to use those skills at home when the behavior technician isn't there.",
        photo: t("svc-parents.webp"),
        alt: "A graduate in a blue cap and gown holding his ABA therapy diploma with his mom and dad at the graduation wall",
      },
    ],
  },

  // Our Mission page, in their words (trimmed, and the em dashes taken out)
  story: {
    eyebrow: "Our mission",
    title: "Why we focus on the Brightside",
    paragraphs: [
      "As professionals in the field for over a decade, we understand how overwhelming an autism diagnosis can be. Whether your child has recently been diagnosed or you've been navigating this journey for a while, the options can feel endless and the process daunting.",
      "From the very first phone call, we strive to provide that personal care for you and your child. Our office staff, BCBAs and behavior technicians all share the same mission: to do whatever we can to help your child make progress while maintaining clear communication with you.",
      "We don't just see the progress they make today. We see the future they deserve: a life where they can confidently navigate the world, embrace their unique strengths, and live with fulfillment and happiness.",
    ],
    photo: {
      src: t("story-graduate.webp"),
      alt: "A young graduate in a blue cap and gown in front of the pink and yellow striped wall at a Brightside center",
      caption: "Graduation day",
    },
  },

  steps: {
    title: "From first call to first session",
    intro: "We have tweaked each step over the years, so getting started is one less thing for your family to keep track of. Quick question on a busy day? Text us.",
    items: [
      { title: "Call or text us", body: "Call 1-877-276-0626 or text 848-213-0797. We explain our services, verify your insurance benefits and review your child's diagnosis." },
      { title: "BCBA assessment", body: "After the intake paperwork, an assessment specialist evaluates your child to set the goals for the next 6 months." },
      { title: "Insurance approval", body: "We send the report to your insurance. Once hours are approved, we set the schedule and a start date with you." },
      { title: "Therapy begins", body: "Sessions start at home, at our center or at school, and your BCBA joins at least once a week." },
    ],
  },

  where: {
    title: "Care close to home in three states",
    body: "Centers in Riverview, Sun City Center and Lakeland, Florida, and in Fayetteville, North Carolina. In-home and school-based therapy across the Tampa area, Manatee County, Virginia Beach and Norfolk, and Cumberland County.",
    office: {
      label: "Riverview center",
      lines: ["2906 S. Falkenburg Rd.", "Riverview, FL 33578"],
    },
    extra: "Options depend on where you live. Some areas have center-based and in-home therapy, others in-home only, and a Bradenton center is coming soon. Call or text and we'll tell you what's available near you.",
    photo: {
      src: t("where-gym.webp"),
      alt: "The sensory gym at the Riverview center, with hexagon ceiling lights, a climbing frame, rope swings and colorful soft mats",
    },
  },

  // Quoted word for word from /what-parents-say-about-us; the detail labels are from /our-parents-love-us
  reviews: {
    title: "What parents say about us",
    intro: "Families in Riverview and Lakeland, in their own words.",
    items: [
      {
        quote: "The therapists have become more than just professionals; they’re partners who celebrate every victory with us. Their warmth and encouragement make each step forward feel like a leap towards a brighter future.",
        name: "Anthony Sabatino",
        detail: "Father in Riverview, FL",
      },
      {
        quote: "This facility has been nothing short of amazing for my son. The communication with the therapists and what they are working on with him has been such a big help in how I navigate with him in my parenting. They have been so helpful and I noticed a big change in my son within 6 months of him being there.",
        name: "Stacy Jackson",
        detail: "Mom in Riverview, FL",
      },
      {
        quote: "They have met all our expectations from the very first call, initial evaluation, working with our insurance, scheduling, billing, our son's RBT and BCBA. They have always gone above and beyond working with our goals, concerns, scheduling difficulties, etc.",
        name: "Quoc Le",
        detail: "Father in Lakeland, FL",
      },
    ],
  },

  order: ["proofs", "gallery", "services", "story", "approach", "how", "where", "reviews", "faq", "start"],

  faqs: [
    {
      q: "Does my child need an autism diagnosis?",
      a: "Yes, in most cases. We need to validate an official autism diagnosis before ABA therapy starts. There are a few exceptions, so call us to talk through your child's situation.",
    },
    {
      q: "Do you offer in-home and center-based therapy?",
      a: "Yes, but options depend on your location. In some areas we offer both center-based and in-home ABA therapy. In others, we offer in-home services only.",
    },
    {
      q: "How many hours of therapy will my child get?",
      a: "It depends on how many hours your insurance authorizes, your child's age and the initial assessment. ABA generally means around 20 hours a week at a minimum, and we also work with children authorized for up to 40 hours a week.",
    },
    {
      q: "Which insurance do you accept?",
      a: "We work with Tricare, Cigna, Aetna, United Healthcare, Blue Cross Blue Shield and Carefirst, and with Medicaid outside Florida. Our intake team verifies your benefits on the first call.",
    },
    {
      q: "What ages do you work with?",
      a: "We care for children with autism from infancy to young adulthood. Our full-day center programs are for children ages 1 to 8.",
    },
    {
      q: "What will my child work on?",
      a: "Goals are personal to your child. Common ones include expressive and receptive language, potty training, food tolerance, school readiness, social skills, self care, community safety and reducing behaviors such as eloping.",
    },
    {
      q: "What happens when my child graduates?",
      a: "Graduation means your child has met all the goals set in their initial assessment, a milestone we celebrate with every family. You can meet some of our recent graduates on our Graduation Wall.",
    },
    {
      q: "Can I text instead of calling?",
      a: "Yes. Our dedicated text line, 848-213-0797, is there for quick questions during your busy day.",
    },
  ],

  start: {
    title: "Let's focus on the Brightside together",
    body: "Tell us a little about your child, and our intake team will walk you through insurance, scheduling and next steps. Prefer to text? Our text line is 848-213-0797.",
    formTitle: "Apply for ABA therapy",
    formIntro: "Our intake team is available Monday to Friday, 8:30 am to 5:30 pm Eastern.",
  },

  footer: [
    ["Services", ["Center-based ABA", "In-home ABA", "Hybrid ABA", "In-school ABA", "Parent training"]],
    ["Locations", ["Riverview, FL", "Sun City Center, FL", "Lakeland, FL", "Bradenton, FL", "Virginia Beach, VA", "Fayetteville, NC"]],
    ["About", ["Our mission", "What is ABA therapy", "Graduation wall", "What parents say", "Meet our staff", "Careers", "Blog", "Contact"]],
  ],
  copyrightName: "Brightside ABA",
  previewNote: "Every photo here is your own, from your gallery, graduation wall and homepage. The words come from your own pages, and the parent quotes are copied exactly from your What Parents Say page.",
};

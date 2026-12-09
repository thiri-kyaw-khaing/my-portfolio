export const siteConfig = {
  name: "Thiri Kyaw Khaing",
  role: "Business Analyst | UI/UX Designer | Software Engineer",
  email: "thirikyawkhaing04@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/thiri-kyaw-khaing-70992b380?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  github: "https://github.com/thiri-kyaw-khaing",
  resumeUrl: "/ThiriKyawKhaing_BusinessAnalyst.pdf",
  intro:
    "Hi, I'm Thiri Kyaw Khaing. I build digital experiences that are both visually engaging and strategically designed. As a Software Engineering student specializing in Frontend Development, UI/UX Design, and Business Analysis, I combine technical expertise with user-centered thinking to create scalable and impactful solutions.",
};

export const languages = [
  { name: "Burmese", level: "Native" },
  { name: "English", level: "Full professional" },
  { name: "Chinese", level: "HSK Level 3 completed" },
  { name: "Thai", level: "Basic" },
];

export type SkillGroup = {
  title: string;
  accent: string;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    accent: "from-amber-500 to-orange-400",
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    title: "Design",
    accent: "from-orange-400 to-yellow-300",
    skills: [
      { name: "UI/UX Design", level: 90 },
      { name: "Figma", level: 92 },
      { name: "Wireframing", level: 88 },
      { name: "Canva", level: 85 },
      { name: "Prototyping", level: 86 },
    ],
  },
  {
    title: "Business Analysis",
    accent: "from-yellow-500 to-amber-300",
    skills: [
      { name: "Requirements Elicitation", level: 88 },
      { name: "User Stories", level: 90 },
      { name: "Process Modeling", level: 82 },
      { name: "Stakeholder Communication", level: 88 },
      { name: "Agile / Scrum", level: 85 },
    ],
  },
  {
    title: "Tools",
    accent: "from-amber-400 to-orange-500",
    skills: [
      { name: "Git", level: 88 },
      { name: "Docker", level: 70 },
      { name: "Postman", level: 84 },
      { name: "Playwright", level: 80 },
      { name: "Jira", level: 86 },
      { name: "VS Code", level: 94 },
    ],
  },
];

export type ProjectCategory = "fullstack" | "ba" | "uiux";

export const projectCategories: {
  id: ProjectCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "uiux", label: "UI/UX Design" },
  { id: "ba", label: "Business Analyst" },
];

export type ProjectLink = {
  label: string;
  href: string;
  icon: "demo" | "github" | "case" | "design" | "walkthrough";
};

export type CaseStudyScreen = {
  image: string;
  alt: string;
  caption: string;
  /** Intrinsic size in px. Only the stacked layout reads these. */
  width?: number;
  height?: number;
  /** Heading above the screen (stacked layout). */
  label?: string;
  /** "popup" screens show at natural size beside their caption instead of in a browser frame (stacked layout). */
  kind?: "page" | "popup";
};

export type CaseStudyDecision = {
  title: string;
  detail: string;
};

export type ProjectCaseStudy = {
  slug: string;
  /** Must match a Project.title exactly, for linking from the project card. */
  projectTitle: string;
  role: string;
  year: string;
  overview: string;
  problem: string;
  features: string[];
  decisions: CaseStudyDecision[];
  /** Reuses the same screen format as the homepage spotlight. Omitted when no real screens exist yet. */
  walkthrough?: {
    intro: string;
    frame: "mobile" | "browser";
    /** "grid" (default) is a row of small tiles; "stacked" is one large screen per row. */
    layout?: "grid" | "stacked";
    screens: CaseStudyScreen[];
  };
};

export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "thrivre-v2",
    projectTitle: "Thrivre V2.0 — Career Services Website Redesign",
    role: "UX/UI Design Intern",
    year: "2026",
    overview:
      "A redesign of Thrivre's career-services website, built around its main offering, the Get a New Job Package. As the UX/UI Design Intern I handled research, wireframes, UI design, the interactive prototype and the design system, from the requirements meeting through to the Figma prototype.",
    problem:
      "Professionals and students shared one message, so neither group could see what was meant for them. Sign-up and package screening also ran manually through LINE and Google Forms, with no clear step-by-step path on the site.",
    features: [
      "Professionals-first homepage with the primary call to action on the Get a New Job Package",
      "Separate Students & Fresh Graduates page",
      "Package eligibility form with resume upload, replacing the Google Form; the owner reviews each application and replies by email",
      "Fallback path: applicants who aren't accepted are shown the individual services",
    ],
    decisions: [
      {
        title: "One main path",
        detail:
          "The package has its own nav item, a hero button and a \"Check your eligibility\" button, so the main offering is easy to find from anywhere on the site.",
      },
      {
        title: "Screening before payment",
        detail:
          "A short on-site form with resume upload replaces the Google Form. The owner decides who qualifies first, and payment details only appear once an applicant is confirmed.",
      },
      {
        title: "No dead ends",
        detail:
          "If the package isn't a fit, the form and the page banner point to individual services, so a visitor who isn't accepted still has a clear next step.",
      },
      {
        title: "Trust before price",
        detail:
          "The 5.0 Google rating and university logos sit directly under the hero, so visitors see proof of results before they reach any pricing.",
      },
    ],
    walkthrough: {
      intro:
        "Five screens from the Figma prototype at full desktop size. Use \"View full page\" to see any page from top to bottom. Prices and bank details are blurred.",
      frame: "browser",
      layout: "stacked",
      screens: [
        {
          image: "/case-studies/thrivre/01-home.webp",
          alt: "Thrivre homepage with a hero, university logos, the Get a New Job Package, individual services, reviews and FAQs",
          caption:
            "The homepage leads with professionals. Two hero buttons put the Get a New Job Package first, and the Google rating and university logos sit right underneath as proof. Further down, the package comes first and the individual services follow, with results, reviews and FAQs closing the page.",
          width: 1440,
          height: 9214,
          label: "Home",
          kind: "page",
        },
        {
          image: "/case-studies/thrivre/02-package.webp",
          alt: "Get a New Job Package page with who it is for, what is included, six steps, staged payment and FAQs",
          caption:
            "A dedicated package page says who it's for and who it isn't, what's included, how it works in six steps and how payment is staged, then asks for one thing: check your eligibility.",
          width: 1440,
          height: 8477,
          label: "Get a New Job Package",
          kind: "page",
        },
        {
          image: "/case-studies/thrivre/03-students.webp",
          alt: "Students and fresh graduates page with a student benefit, a four-stage career journey and a services table",
          caption:
            "A separate page for students and fresh graduates. It opens with the student benefit, lays out a four-stage journey (explore, prepare, practice, apply) and groups services by where the student is. The package stays visible, but only after a careful review.",
          width: 1440,
          height: 4703,
          label: "Students & Fresh Graduates",
          kind: "page",
        },
        {
          image: "/case-studies/thrivre/04-eligibility.png",
          alt: "Check your eligibility pop-up with name, email, role, salary, reason and resume upload fields",
          caption:
            "The Google Form became a pop-up on the site. It collects the basics, a resume and consent, and promises a personal reply by email within 24 hours.",
          width: 696,
          height: 1349,
          label: "Eligibility form",
          kind: "popup",
        },
        {
          image: "/case-studies/thrivre/05-payment.png",
          alt: "Pay by bank transfer pop-up with blurred account details, numbered instructions and upload fields",
          caption:
            "For individual services, step two shows the transfer details and numbered instructions, then collects the payment slip and resume in one place. Students also upload an ID or transcript to get their discount.",
          width: 600,
          height: 1572,
          label: "Payment step",
          kind: "popup",
        },
      ],
    },
  },
  {
    slug: "doi-tung-dashboard",
    projectTitle: "Doi Tung Training Dashboard — Web UI/UX Design",
    role: "UI/UX Design",
    year: "2025 — Present",
    overview:
      "A role-based web dashboard for Doi Tung Foundation's Training & Record Management System, designed for two different users on the same team: a manager tracking department training, and an admin overseeing the whole organization.",
    problem:
      "Staff training records were split across manual processes with no single view of who was trained, when, or by whom. Managers had no fast way to check department status, register staff for a session, or avoid double-booking someone already registered.",
    features: [
      "Role-based entry point that routes Manager and Staff into distinct experiences from the first screen",
      "Manager dashboard with department KPI cards and an embedded training calendar",
      "Staff registration flow that flags already-registered participants inline",
      "Org-wide admin dashboard with training-hours and participation-rate trend charts",
      "Centralized notifications feed and an OJT records table with attendance status",
    ],
    decisions: [
      {
        title: "Split by role before login",
        detail:
          "Manager and staff needs overlap so little that merging them into one dashboard would have meant hiding most of the UI behind conditionals. Splitting at the entry point kept each experience focused.",
      },
      {
        title: "KPIs before the calendar, not instead of it",
        detail:
          "Early drafts led with just the calendar. Checking that against what a manager actually looks for first — headcount, active training, hours — showed the numbers needed to come first, with the calendar as the follow-up.",
      },
      {
        title: "Surface conflicts inline, not after submission",
        detail:
          "Rather than letting a manager select an already-registered staff member and fail on submit, the registration list flags that status directly next to their name.",
      },
      {
        title: "Give admin a different shape of dashboard entirely",
        detail:
          "An admin isn't managing a single day — they're watching trends. Swapping the calendar for training-hours and participation-rate charts matched the actual question admins ask: is engagement going up or down?",
      },
    ],
    walkthrough: {
      intro: "Six screens from the live app, each shaped around what that role actually needs to do.",
      frame: "browser",
      layout: "stacked",
      screens: [
        {
          image: "/case-studies/doi-tung/01-role-select.png",
          width: 1151,
          height: 778,
          label: "Role selection",
          kind: "page",
          alt: "Role selection landing screen offering Manager or Staff entry points",
          caption: "Splits the app by role right away — Manager or Staff — instead of one generic login.",
        },
        {
          image: "/case-studies/doi-tung/02-manager-dashboard.png",
          width: 1151,
          height: 1199,
          label: "Manager dashboard",
          kind: "page",
          alt: "Manager dashboard with department KPI cards and an embedded training calendar",
          caption: "Manager view leads with department KPIs, then a calendar for what's scheduled next.",
        },
        {
          image: "/case-studies/doi-tung/03-register-staff.png",
          width: 672,
          height: 743,
          label: "Register staff",
          kind: "popup",
          alt: "Register staff checklist showing staff list with an already-registered badge",
          caption: "Registration list flags who's already signed up, so no one gets double-booked.",
        },
        {
          image: "/case-studies/doi-tung/04-admin-dashboard.png",
          width: 1151,
          height: 1002,
          label: "Admin dashboard",
          kind: "page",
          alt: "Admin dashboard with training hours and participation rate trend charts",
          caption: "Admin gets trend charts instead of a calendar — built for spotting patterns, not single days.",
        },
        {
          image: "/case-studies/doi-tung/05-notifications.png",
          width: 1271,
          height: 965,
          label: "Notifications",
          kind: "page",
          alt: "Notifications feed listing training reminders and updates with unread items highlighted",
          caption: "One feed for every training update, with unread items highlighted in green.",
        },
        {
          image: "/case-studies/doi-tung/06-ojt-records.png",
          width: 1337,
          height: 1139,
          label: "OJT records",
          kind: "page",
          alt: "OJT records table showing attendance status per course",
          caption: "A single table for attendance status — Attended, Register, Absent — per course.",
        },
      ],
    },
  },
  {
    slug: "ratewise",
    projectTitle: "RateWise — UI Design",
    role: "UI Design",
    year: "2025",
    overview:
      "A UI design for RateWise, a platform where Mae Fah Luang University students search, rate, and review courses and professors before registration.",
    problem:
      "Students choosing electives had no reliable way to compare courses or professors beyond word of mouth. The interface needed to make searching, comparing, and reviewing fast enough that students would actually use it, not browse once and leave.",
    features: [
      "Course and professor search with fast, readable results",
      "Rating and review submission flow with minimal required steps",
      "Responsive layouts that hold up across desktop and mobile browsing",
      "Consistent typography and spacing system applied across every screen",
    ],
    decisions: [
      {
        title: "Optimized for scanning, not reading",
        detail:
          "Students comparing several courses back to back need to scan ratings, not read paragraphs. Layouts lead with scores and short tags before any long-form review text.",
      },
      {
        title: "Kept the review form short on purpose",
        detail:
          "The more fields a review form has, the fewer reviews get submitted. The submission flow was trimmed to the minimum that still produces a useful review.",
      },
      {
        title: "One consistent pattern for every list",
        detail:
          "Course lists, professor lists, and review lists all reuse the same card and typography pattern, so the interface stays predictable as students move between sections.",
      },
    ],
    walkthrough: {
      intro: "Four screens from the live app, and the reasoning behind each one.",
      frame: "browser",
      layout: "stacked",
      screens: [
        {
          image: "/case-studies/ratewise/01-home.png",
          width: 1280,
          height: 1025,
          label: "Home",
          kind: "page",
          alt: "RateWise home screen with search, filters, stat cards, and top-rated professors and courses",
          caption:
            "Search and filters sit above three at-a-glance stats, with top-rated professors and popular courses surfaced immediately below.",
        },
        {
          image: "/case-studies/ratewise/02-courses.png",
          width: 1280,
          height: 1180,
          label: "Courses",
          kind: "page",
          alt: "RateWise course listing grid with ratings, review counts, and credit badges",
          caption:
            "Course cards lead with the rating and review count before the description, so students can compare at a glance.",
        },
        {
          image: "/case-studies/ratewise/03-professors.png",
          width: 1280,
          height: 1180,
          label: "Professors",
          kind: "page",
          alt: "RateWise professor listing grid with photo, department, email, and rating",
          caption:
            "Professor cards pair a photo with department, contact, and rating — enough to judge fit before opening a profile.",
        },
        {
          image: "/case-studies/ratewise/04-my-reviews.png",
          width: 1280,
          height: 1180,
          label: "My reviews",
          kind: "page",
          alt: "RateWise My Reviews screen with tabs for All Review, Courses, and Professors",
          caption:
            "A tabbed view separates a student's own course and professor reviews, so managing past feedback doesn't mean scrolling through everyone else's.",
        },
      ],
    },
  },
  {
    slug: "mfu-election",
    projectTitle: "MFU Student Election — UI Design",
    role: "UI Design",
    year: "2025 — Present",
    overview:
      "Interface design for a secure, web-based voting platform for MFU's International Student Election — candidate browsing, ballot casting, and results — designed alongside the business analysis work behind the same system.",
    problem:
      "The existing election process had no digital, auditable voting flow. The design needed to reduce voter error and build enough visible trust that students would believe their vote was actually counted correctly.",
    features: [
      "Candidate browsing screens with clear, comparable information per candidate",
      "A ballot-casting flow designed to prevent accidental or duplicate votes",
      "Results views built for transparency after voting closes",
      "Accessible, high-contrast UI suited to a one-time, high-stakes interaction",
    ],
    decisions: [
      {
        title: "Design for a voter who's never used it before",
        detail:
          "Unlike a habitual app, most students touch this flow exactly once. Every screen favors clarity and confirmation over speed, since a confused voter is worse than a slightly slower one.",
      },
      {
        title: "Make the irreversible step feel irreversible",
        detail:
          "Casting a ballot needed an explicit confirmation step, visually distinct from routine navigation, so no one submits a vote by accident while scrolling.",
      },
      {
        title: "Built the UI alongside the requirements, not after them",
        detail:
          "This project paired directly with the AS-IS/TO-BE process models from the business analysis case study, so screens map to documented requirements instead of guessed-at ones.",
      },
    ],
    walkthrough: {
      intro: "Three screens from the live app, and the reasoning behind each one.",
      frame: "browser",
      layout: "stacked",
      screens: [
        {
          image: "/case-studies/mfu-election/01-sign-in.png",
          width: 1440,
          height: 1024,
          label: "Sign in",
          kind: "page",
          alt: "Voting app sign-in screen with email and password fields",
          caption:
            "Sign-in is deliberately plain — one form, no distractions — since the only job of this screen is to confirm a student is who they say they are before anything else happens.",
        },
        {
          image: "/case-studies/mfu-election/02-candidates.png",
          width: 1440,
          height: 1024,
          label: "Candidates",
          kind: "page",
          alt: "Candidate browsing screen with position tabs and a Vote button on each candidate card",
          caption:
            "Positions are tabbed across the top and every candidate gets the same card layout with a clear Vote button, so comparing candidates within a position stays consistent race to race.",
        },
        {
          image: "/case-studies/mfu-election/03-results.png",
          width: 1440,
          height: 1024,
          label: "Results",
          kind: "page",
          alt: "Election results screen with a horizontal bar chart of vote percentages per candidate",
          caption:
            "Results reuse the same position tabs as voting, then switch to horizontal bars ranked by percentage — a format built for a quick, transparent read once polls close.",
        },
      ],
    },
  },
  {
    slug: "finfocus",
    projectTitle: "FinFocus — Mobile Finance Management App",
    role: "Mobile UI/UX & Flutter Frontend",
    year: "2025",
    overview:
      "A mobile finance management app focused on quick expense logging and reviewing spend against a monthly goal. I designed it in Figma and built the Flutter frontend.",
    problem:
      "Personal finance apps often lose users at the logging step — if adding an expense takes too long, people stop doing it within a week. FinFocus needed an entry flow fast enough to survive daily use, plus two lenses for reviewing where money actually went: by category and by time.",
    features: [
      "Balance-first home dashboard with one-tap category shortcuts",
      "A three-field expense entry form per category",
      "Category breakdown view with running totals",
      "Month-filterable history paired with a goal / spent / saving summary",
    ],
    decisions: [
      {
        title: "Lead with one number",
        detail:
          "The home screen shows available balance before anything else, with category shortcuts directly beneath it, so logging an expense never takes more than two taps.",
      },
      {
        title: "Three fields, no more",
        detail:
          "Each entry form is deliberately just amount, date, and note — trading flexibility for speed, since most entries get logged in the moment, not reviewed later.",
      },
      {
        title: "Two lenses on the same data",
        detail:
          "Category view sums totals so users can spot overspending at a glance; History pairs a month filter with a goal/spent/saving header, giving the same data a time-based read.",
      },
    ],
    walkthrough: {
      intro:
        "Four screens from the FinFocus prototype and the reasoning behind each one — from first glance at the dashboard to reviewing spend against a goal.",
      frame: "mobile",
      screens: [
        {
          image: "/case-studies/finfocus/01-home.png",
          alt: "FinFocus home dashboard showing available balance and category shortcuts",
          caption:
            "The dashboard leads with one number — available balance — and puts category shortcuts directly beneath it, so logging a new expense never takes more than two taps from the home screen.",
        },
        {
          image: "/case-studies/finfocus/02-expense-entry.png",
          alt: "FinFocus expense entry form for the Food category with amount, date, and note fields",
          caption:
            "Each category's entry form is deliberately three fields — amount, date, note. Cutting it down to the essentials trades flexibility for speed, since most entries get logged in the moment.",
        },
        {
          image: "/case-studies/finfocus/03-category.png",
          alt: "FinFocus category breakdown screen listing spending totals per category",
          caption:
            "Category view sums totals instead of listing every transaction, so a user can spot which category is eating their budget at a glance before drilling into individual entries.",
        },
        {
          image: "/case-studies/finfocus/04-history.png",
          alt: "FinFocus history screen with monthly filter and goal, spent, and saving totals",
          caption:
            "History pairs a month-by-month filter with a goal / spent / saving summary up top, giving the category view a time-based counterpart for tracking progress against a monthly goal.",
        },
      ],
    },
  },
  {
    slug: "liffquestly",
    projectTitle: "LiffQuestly — LIFF Reward Campaign App",
    role: "Mobile UI/UX",
    year: "Hackathon",
    overview:
      "A reward-campaign app built for LINE's in-chat mini-app framework (LIFF), designed during a hackathon around discovering quests, completing tasks, and redeeming rewards.",
    problem:
      "LIFF apps live inside a chat window, not a home screen — users arrive with low intent and a small window of attention. The design needed to hook someone browsing a chat into completing a quest within a single short session, on a hackathon timeline that left no room for a slow, iterative process.",
    features: [
      "Campaign discovery screen for browsing active quests",
      "A task-completion flow scoped for a single short session",
      "Reward redemption screen closing the loop",
      "A playful visual identity built for in-chat, mobile-first use",
    ],
    decisions: [
      {
        title: "Designed for a chat window, not a home screen",
        detail:
          "LIFF apps open inside LINE itself, so the UI had to read clearly in a compact embedded viewport rather than assume full-screen mobile space.",
      },
      {
        title: "Shrunk the funnel to fit a hackathon session",
        detail:
          "With limited time to build and test, the quest-to-reward flow was kept to three screens instead of a fuller app structure, so the core loop could actually ship.",
      },
      {
        title: "Playful over corporate",
        detail:
          "Since the app lives inside a casual chat context, the visual identity leaned bright and game-like rather than adopting a typical utility-app look.",
      },
    ],
  },
  {
    slug: "getwhatyouneed",
    projectTitle: "GetWhatYouNeed (GWN) — E-Commerce App",
    role: "Mobile UI/UX",
    year: "2025",
    overview:
      "A mobile e-commerce app design for GetWhatYouNeed (GWN), from browsing and search through cart and checkout to order tracking.",
    problem:
      "A general marketplace app spanning very different categories needed to feel focused rather than cluttered — fast enough for someone hunting a specific product, but still able to surface flash sales and recommendations without competing for attention.",
    features: [
      "Category-first home screen with quick shortcuts, a flash-sale countdown, and personalized recommendations",
      "Search results with sorting, filtering, ratings, units sold, and discounted prices",
      "Product detail screens with variant selection, seller info, and reviews",
      "A full checkout flow — delivery address, shipping method, and payment — before placing an order",
      "Order confirmation and delivery tracking with courier details and a status timeline",
    ],
    decisions: [
      {
        title: "Result cards support comparison at a glance",
        detail:
          "Rating, units sold, and discount appear on each card, so shoppers can compare products without opening each one.",
      },
      {
        title: "Flash sale gets a countdown, not just a badge",
        detail:
          "A live countdown timer next to flash-sale items creates urgency that a plain percentage-off badge can't, without needing extra screens.",
      },
      {
        title: "Checkout surfaces shipping trade-offs upfront",
        detail:
          "Standard, Express, and Same-Day delivery are shown side-by-side with price and delivery date before payment, so the cost of speed is a clear, upfront choice rather than a surprise at the end.",
      },
    ],
    walkthrough: {
      intro: "Eight screens that follow one purchase, from browsing to delivery.",
      frame: "mobile",
      screens: [
        {
          image: "/case-studies/getwhatyouneed/01-home.png",
          alt: "GetWhatYouNeed home screen with category shortcuts, a banner, and a flash sale countdown",
          caption:
            "Home leads with five category shortcuts before anything else, then a flash-sale countdown — so browsing starts with a destination, not an endless feed.",
        },
        {
          image: "/case-studies/getwhatyouneed/02-categories.png",
          alt: "GetWhatYouNeed categories screen with a side rail and Electronics subcategory tiles",
          caption:
            "Categories sit in a side rail with subcategory tiles beside it, so a shopper can switch from Electronics to Fashion without going back.",
        },
        {
          image: "/case-studies/getwhatyouneed/03-search.png",
          alt: "GetWhatYouNeed search results for headphones with sort chips, a filter and product cards",
          caption:
            "Every result card shows the rating, units sold and discounted price, with sorting and filtering one tap away.",
        },
        {
          image: "/case-studies/getwhatyouneed/04-product-detail.png",
          alt: "GetWhatYouNeed product detail screen for Sony headphones with color, quantity, and seller info",
          caption:
            "Product detail keeps color, quantity, and the seller's rating on one screen, with Add to Cart and Buy Now separated so a confident buyer can skip the cart entirely.",
        },
        {
          image: "/case-studies/getwhatyouneed/05-cart.png",
          alt: "GetWhatYouNeed cart with items grouped by official store, a voucher field and an order summary",
          caption:
            "The cart groups items by store and shows voucher, shipping and total together, so the cost is clear before checkout.",
        },
        {
          image: "/case-studies/getwhatyouneed/06-checkout.png",
          alt: "GetWhatYouNeed checkout screen with delivery address, items, and shipping method options",
          caption:
            "Checkout shows delivery address, items, and shipping method on one scroll — no multi-step wizard — so the total cost is visible before the final tap.",
        },
        {
          image: "/case-studies/getwhatyouneed/07-order-placed.png",
          alt: "GetWhatYouNeed order confirmation with order number, payment status and a Track My Order button",
          caption:
            "Confirmation repeats the order number, payment status and estimated delivery, then makes tracking the main action.",
        },
        {
          image: "/case-studies/getwhatyouneed/08-track-order.png",
          alt: "GetWhatYouNeed order tracking screen with courier details and a delivery progress timeline",
          caption:
            "A step-by-step timeline shows where the parcel is, with the courier's tracking number and a call button on the same screen.",
        },
      ],
    },
  },
];

export type Project = {
  title: string;
  year: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    title: "Doi Tung Training Plan Management System",
    year: "2025 — Present",
    category: "fullstack",
    description:
      "Senior project: a responsive training management dashboard built with Next.js and TypeScript. Integrated frontend components with REST APIs for participant and training data, designed relational database structures in MySQL, and built reusable UI components optimized for desktop and mobile.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "MySQL"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/channyein-thu/training-plan-Doi-Tung",
        icon: "github",
      },
      {
        label: "Figma Design",
        href: "https://www.figma.com/design/e0WscmFOFsSuAGxI7ZPfG0/Training-Plan-and-Record-Application?node-id=0-1&t=J6oXIRwur2Ddj56B-1",
        icon: "design",
      },
    ],
  },
  {
    title: "RateWise — Course & Professor Review Platform",
    year: "2025",
    category: "fullstack",
    description:
      "A review platform where students rate and review courses and professors. Implemented dynamic routing, reusable components, and responsive interfaces with Next.js, developed TypeScript frontend features integrated with REST APIs, and designed structured data models for courses, professors, and reviews.",
    tech: ["Next.js", "React", "TypeScript", "Node.js"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/channyein-thu/Rate-wise",
        icon: "github",
      },
      {
        label: "Figma Design",
        href: "https://www.figma.com/design/hybhd16GDjBvoTeMNBA0VM/C-P-Review-Hub---3NCODE?node-id=0-1&t=qfH8I0o3OVIXQrZD-1",
        icon: "design",
      },
    ],
  },
  {
    title: "Furniture E-Commerce Website",
    year: "2024",
    category: "fullstack",
    description:
      "A responsive e-commerce website for browsing and purchasing furniture. Implemented shopping cart functionality, product pages, and user authentication, integrating the frontend with backend REST APIs and a MySQL database while applying responsive design principles across devices.",
    tech: ["React", "Node.js", "REST APIs", "MySQL"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/thiri-kyaw-khaing/furniture-app",
        icon: "github",
      },
    ],
  },
  {
    title: "E-Commerce Shopping App",
    year: "2025",
    category: "fullstack",
    description:
      "A responsive e-commerce shopping application built with React and TypeScript. Implemented product browsing, cart management, and checkout flows with reusable, strongly-typed components and a fast Vite build pipeline.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/thiri-kyaw-khaing/e-commerce-shopping-app",
        icon: "github",
      },
    ],
  },
  {
    title: "Thrivre V2.0 — Career Services Website Redesign",
    year: "2026",
    category: "uiux",
    description:
      "Internship project: a redesign of Thrivre's career-services website around its Get a New Job Package. Handled research, wireframes, UI design, the interactive prototype and the design system in Figma, including the eligibility form, the Students page and the service payment flow.",
    tech: ["Figma", "UX Research", "Wireframing", "Prototyping", "Design System"],
    links: [
      {
        label: "Case Study",
        href: "/case-study/thrivre-v2",
        icon: "walkthrough",
      },
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/proto/HxTSC6TOjY1c5WwdHg0fRK/Thrivre-V_2?node-id=126-14&t=bCsjv2OA700F64JW-1",
        icon: "design",
      },
    ],
  },
  {
    title: "Doi Tung Training Dashboard — Web UI/UX Design",
    year: "2025 — Present",
    category: "uiux",
    description:
      "Web UI/UX and dashboard design for the Doi Tung training management system. Designed a user-friendly dashboard focused on usability and information organization, created responsive layouts and intuitive navigation flows for managing schedules and participants, and developed reusable design components with consistent interface patterns in Figma.",
    tech: ["Figma", "Web UI/UX Design", "Dashboard Design", "Design System"],
    links: [
      {
        label: "Case Study",
        href: "/case-study/doi-tung-dashboard",
        icon: "walkthrough",
      },
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/design/e0WscmFOFsSuAGxI7ZPfG0/Training-Plan-and-Record-Application?node-id=0-1&t=J6oXIRwur2Ddj56B-1",
        icon: "design",
      },
    ],
  },
  {
    title: "RateWise — UI Design",
    year: "2025",
    category: "uiux",
    description:
      "UI design for a review platform that lets students browse and review courses and professors efficiently. Created wireframes and responsive interface layouts focused on readability and interaction, improved user flow and navigation for easier course discovery and review submission, and applied consistent typography, spacing, and modern UI principles.",
    tech: ["Figma", "UI Design", "Responsive Web Design", "Wireframing"],
    links: [
      {
        label: "Case Study",
        href: "/case-study/ratewise",
        icon: "walkthrough",
      },
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/design/hybhd16GDjBvoTeMNBA0VM/C-P-Review-Hub---3NCODE?node-id=0-1&t=qfH8I0o3OVIXQrZD-1",
        icon: "design",
      },
    ],
  },
  {
    title: "MFU Student Election — UI Design",
    year: "2025 — Present",
    category: "uiux",
    description:
      "Interface design for the MFU International Student Election platform. Designed clear, trustworthy voting flows in Figma — candidate browsing, ballot casting, and result views — with an emphasis on transparency, accessibility, and reducing voter error.",
    tech: ["Figma", "UI Design", "Wireframing", "Prototyping"],
    links: [
      {
        label: "Case Study",
        href: "/case-study/mfu-election",
        icon: "walkthrough",
      },
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/design/F9vnGLbfyARlatMVY40EgZ/Untitled?node-id=0-1&t=CKRolCh5XvGb9Aus-1",
        icon: "design",
      },
    ],
  },
  {
    title: "FinFocus — Mobile Finance Management App",
    year: "2025",
    category: "uiux",
    description:
      "A mobile finance management app focused on expense tracking and financial organization. Designed it in Figma and built the Flutter frontend. Created low- and high-fidelity wireframes for dashboard, transaction history, and budget management flows, and built interactive, responsive prototypes in Figma with an emphasis on accessibility and clean visual hierarchy.",
    tech: ["Figma", "Flutter", "Mobile UI/UX", "Wireframing", "Prototyping"],
    links: [
      {
        label: "Case Study",
        href: "/case-study/finfocus",
        icon: "walkthrough",
      },
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/design/4x1NYQOdQqjmhspPZFx9Se/Mobile-App?node-id=0-1&t=rWj2QiKyliKwwkUj-1",
        icon: "design",
      },
    ],
  },
  {
    title: "LiffQuestly — LIFF Reward Campaign App",
    year: "Hackathon",
    category: "uiux",
    description:
      "Hackathon project: a reward campaign app built on the LINE Front-end Framework (LIFF). Designed the quest and reward journey in Figma — campaign discovery, task completion, and reward redemption flows — with a playful visual identity optimized for in-chat mobile use.",
    tech: ["Figma", "LIFF", "Mobile UI/UX", "Prototyping"],
    links: [
      {
        label: "Case Study",
        href: "/case-study/liffquestly",
        icon: "walkthrough",
      },
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/design/vU9zgPGwl4YzWAtjVvgZ9C/LIFFQuestly?node-id=0-1&t=5Go7tjlWkhGIKJao-1",
        icon: "design",
      },
    ],
  },
  {
    title: "GetWhatYouNeed (GWN) — E-Commerce App",
    year: "2025",
    category: "uiux",
    description:
      "A mobile e-commerce app designed in Figma with Plus Jakarta Sans, covering category browsing, flash sales, search, product details, cart, checkout, and order tracking.",
    tech: ["Figma", "Mobile UI/UX", "E-Commerce", "Design System"],
    links: [
      {
        label: "Case Study",
        href: "/case-study/getwhatyouneed",
        icon: "walkthrough",
      },
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/design/C6gM6XAcqPPd6f7S0ZUgh1/Untitled?node-id=3-27577&t=ytNkuQ4xzXM8dlA4-1",
        icon: "design",
      },
    ],
  },
  {
    title: "MFU International Student Election System",
    year: "2025 — Present",
    category: "ba",
    description:
      "Business analysis case study in requirements engineering: analyzed the existing student election process, documented functional and non-functional requirements for a secure web-based election platform, created user stories, use cases, and acceptance criteria, and designed AS-IS / TO-BE process models backed by stakeholder analysis and risk assessments.",
    tech: [
      "Requirements Engineering",
      "User Stories",
      "AS-IS / TO-BE",
      "Agile",
    ],
    links: [
      {
        label: "Case Study PDF",
        href: "/case-studies/mfu-student-election-case-study.pdf",
        icon: "case",
      },
      {
        label: "Figma Design",
        href: "https://www.figma.com/design/F9vnGLbfyARlatMVY40EgZ/Untitled?node-id=0-1&t=CKRolCh5XvGb9Aus-1",
        icon: "design",
      },
    ],
  },
  {
    title: "Training Plan Management System — BA Case Study",
    year: "2025 — Present",
    category: "ba",
    description:
      "Process optimization case study: analyzed manual, spreadsheet-and-email training workflows to identify inefficiencies, documented requirements for a centralized system, created user stories and process flows connecting trainers, administrators, and participants, and defined business rules for scheduling consistency and role-based access control.",
    tech: [
      "Process Modeling",
      "Requirements Documentation",
      "Business Rules",
      "Agile",
    ],
    links: [
      {
        label: "Case Study PDF",
        href: "/case-studies/doi-tung-training-plan-case-study.pdf",
        icon: "case",
      },
      {
        label: "Figma Design",
        href: "https://www.figma.com/design/e0WscmFOFsSuAGxI7ZPfG0/Training-Plan-and-Record-Application?node-id=0-1&t=J6oXIRwur2Ddj56B-1",
        icon: "design",
      },
    ],
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  type: "experience" | "education" | "achievement";
  tags?: string[];
  photos?: { src: string; alt: string }[];
  /** Optional proof (certificate image) shown as a link on the card. */
  certificate?: string;
};

export const timeline: TimelineItem[] = [
  {
    period: "Sep 2026 — Present",
    title: "Software Developer (Contract)",
    org: "Retail technology startup",
    description:
      "Built the inventory module (multi-unit-of-measure) and user management module of a POS / ERP system, designing the screens in Figma and implementing them in Next.js. Worked branch-per-task with every pull request reviewed by the tech lead, and prioritised scope using MoSCoW. Repositories are private.",
    type: "experience",
    tags: ["Next.js", "Golang", "Figma", "POS / ERP"],
  },
  {
    period: "Sep — Nov 2026",
    title: "UX/UI Design Intern",
    org: "Thrivre",
    description:
      "Designed the V2.0 redesign of Thrivre's career-services website — research, wireframes, UI, prototype and design system. Recognised with a Certificate of Internship signed by the Founder & CEO.",
    type: "experience",
    certificate: "/certificates/thrivre-internship.jpg",
  },
  {
    period: "2 Aug 2026",
    title: "First Prize — SE Code Connect Workshop",
    org: "Mae Fah Luang University",
    description:
      "Our team won first prize, solving real problems under time pressure and applying several testing techniques to a live build to catch bugs before they grew.",
    type: "achievement",
    tags: ["Playwright", "Postman", "Next.js", "Go (Gin)"],
    photos: [
      {
        src: "/achievements/se-code-connect-award.jpg",
        alt: "Thiri and teammates receiving the first prize envelope",
      },
      {
        src: "/achievements/se-code-connect-prize.jpg",
        alt: "Thiri holding the first prize envelope",
      },
    ],
  },
  {
    period: "2024",
    title: "Business Analyst — Team Projects",
    org: "University Capstone",
    description:
      "Elicited requirements from stakeholders, wrote user stories, and modeled processes to align development teams in Agile/Scrum settings using Jira.",
    type: "experience",
  },
  {
    period: "2023 — Present",
    title: "B.Eng. Software Engineering",
    org: "Mae Fah Luang University",
    description:
      "Specializing in Frontend Development, UI/UX Design, and Business Analysis. Coursework in software architecture, HCI, and agile project management.",
    type: "education",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  description: string;
  image: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    title: "Get Started with Jira",
    issuer: "Coursera",
    year: "2026",
    description:
      "Hands-on guided project in Jira: creating an Agile project, setting up a Kanban board with epics, tasks and work-in-progress limits, and managing the workflow and roadmap. For my Business Analyst work, this means breaking requirements into trackable items, helping teams prioritise, and giving stakeholders a clear view of progress.",
    image: "/certificates/coursera-jira.jpg",
    verifyUrl: "https://coursera.org/verify/4T1ZTCBC29D3",
  },
  {
    title: "Business Analysis & Process Management",
    issuer: "Coursera",
    year: "2026",
    description:
      "Hands-on guided project covering business analysis fundamentals — mapping processes, documenting requirements, and applying process management techniques to improve business workflows.",
    image: "/certificates/coursera-business-analysis.jpg",
    verifyUrl: "https://coursera.org/verify/WIBV31P5L2SE",
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    year: "2026",
    description:
      "Anthropic's AI Fluency curriculum on collaborating with AI effectively and responsibly — the 4D framework of Delegation, Description, Discernment, and Diligence for real-world AI workflows.",
    image: "/certificates/anthropic-ai-fluency.jpg",
  },
  {
    title: "Foundations of Digital Marketing and E-commerce",
    issuer: "Google",
    year: "2025",
    description:
      "First course of the Google Digital Marketing & E-commerce Professional Certificate — core concepts of digital marketing, e-commerce, and measuring campaign performance.",
    image: "/certificates/google-digital-marketing.jpg",
    verifyUrl: "https://coursera.org/verify/M6VQ316UJ166",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

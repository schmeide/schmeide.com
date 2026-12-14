import { appHref } from "@/lib/href";
import type { AppHref } from "@/lib/href";
import { placeholder as markPending } from "@/lib/placeholder";
import { heroImage, problemImage } from "./images";
import type { StartingPointId } from "@/lib/starting-points";
import type { SiteContent, TeamMember, UseCaseContent } from "./types";

export const PRODUCT_NAME = "Schmeide";

export const DOMAIN = "schmeide.com";

export const SITE_URL = `https://${DOMAIN}`;

export const APP_URL: AppHref = "https://schmeide.app";

export const PLACEHOLDER_LABEL = "Placeholder";

const placeholder = (note: string, fallback: string | null = null) =>
  markPending(`${PLACEHOLDER_LABEL}: ${note}`, fallback);

const CONTACT_EMAIL = placeholder("contact email address");

const FOUNDERS: readonly TeamMember[] = [
  {
    name: placeholder("founder name"),
    role: placeholder("founder role"),
    bio: placeholder("founder bio"),
    photo: null,
  },
  {
    name: placeholder("founder name"),
    role: placeholder("founder role"),
    bio: placeholder("founder bio"),
    photo: null,
  },
];

const CUSTOMER_STORIES = [
  placeholder("first customer case study"),
  placeholder("customer testimonial"),
  placeholder(
    "more customer stories",
    "Stories from the first businesses will appear here.",
  ),
] as const;

const OWNERSHIP_FAQ_ANSWER = placeholder(
  "confirm export works for a customer, then use: You own the code and the data. You can download both whenever you want: the code as a git repository and the data as a full copy of your database.",
);

type UseCaseSeed = {
  readonly slug: string;
  readonly startingPoint: StartingPointId;
  readonly navLabel: string;
  readonly trade: string;
  readonly thing: string;
};

const tradePage = ({
  slug,
  startingPoint,
  navLabel,
  trade,
  thing,
}: UseCaseSeed): UseCaseContent => ({
  href: `/for/${slug}/`,
  slug,
  startingPoint,
  navLabel,
  trade,
  title: `${navLabel} for ${trade}`,
  description: `Software for ${thing} at ${trade}, built from your answers and a plan you approve.`,
  heading: `What do you use for ${thing} today, and what must not change?`,
  lead: `Tell us how you handle ${thing} now. We start from what you already have, not from a blank page.`,
  pain: placeholder(
    `the spreadsheet problem for ${trade}, in a real owner's words`,
  ),
  sampleSpec: {
    users: placeholder(`sample plan for ${thing}: who uses it`),
    does: placeholder(`sample plan for ${thing}: what it does`),
    screens: placeholder(`sample plan for ${thing}: screens`),
    keeps: placeholder(`sample plan for ${thing}: what it keeps`),
    replaces: placeholder(`sample plan for ${thing}: what it replaces`),
  },
  screenshots: placeholder(`screenshots of a real sample build for ${thing}`),
});

const TAGLINE =
  "Tell us about your business. We will build the software for it.";

export const site = {
  meta: {
    title: `${PRODUCT_NAME}: software for your small business, built and run for you`,
    tagline: TAGLINE,
    description: `${PRODUCT_NAME} builds software for small businesses. We ask questions, write up a plan you can read, build only what you approve, and keep it running.`,
  },

  mainCta: {
    invite: { label: "Get early access", href: "/early-access/" },
    open: {
      label: "Sign up",
      href: appHref(APP_URL, { name: "go", intent: "describe" }),
    },
  },

  nav: {
    label: "Main",
    menuLabel: "Menu",
    skipLinkLabel: "Skip to main content",
    links: [
      { label: "How it works", href: "#how" },
      { label: "What you get", href: "#what-you-get" },
      { label: "Questions", href: "#faq" },
    ],
    signIn: {
      label: "Sign in",
      href: appHref(APP_URL, { name: "go", intent: "sign-in" }),
    },
  },

  hero: {
    heading: {
      before: "Tell us about your business. We will build the ",
      highlight: "software",
      after: " for it.",
    },
    accountability: placeholder(
      "confirm hosting and upkeep, then use: We build it, host it, and keep it working. You never write a prompt or fix a bug.",
      "We do the building. You answer our questions in your own words.",
    ),
    lead: "For small businesses. We ask good questions, write up a plan in plain language, and build only what you approve.",
    secondaryCta: { label: "How it works", href: "#how" },
    conversation: {
      label: "Example conversation",
      ownerSpeaker: "Business owner",
      ourSpeaker: PRODUCT_NAME,
      ownerMessage:
        "I run a small bakery. I want people to order custom cakes online and pick a time to collect them.",
      questions: [
        "How far ahead do people usually order?",
        "Do you take a deposit, or payment in full?",
        "Which parts of a cake can customers change?",
      ],
      caption:
        "We keep asking until we understand. Then we write it up as a plan.",
    },
    image: heroImage,
  },

  problem: {
    heading: "Good software is still hard to get",
    lead: "You know your business. Getting software built for it is the hard part.",
    points: [
      {
        title: "Hiring developers is slow and costly",
        body: "Finding a team, explaining your business to them and managing the work is a job of its own. You already have one.",
      },
      {
        title: "Ready-made tools fit someone else",
        body: "Apps off the shelf are made for the average business. Yours has its own way of taking orders, booking time and getting paid.",
      },
      {
        title: "One-prompt AI builders stop at the demo",
        body: "You type a sentence and get an app. It looks finished until real customers use it. Then the missing details show up.",
      },
      {
        title: "Launch day is the start, not the end",
        body: "Software needs hosting, updates and someone watching when things go wrong. That work does not stop.",
      },
    ],
    image: problemImage,
  },

  howItWorks: {
    heading: "From your idea to a running business",
    lead: "Six steps. You are in the loop for the decisions. We handle the rest.",
    ownerLabel: "You",
    weLabel: "We",
    checksLabel: "Before it moves on",
    phases: [
      {
        id: "understand",
        title: "First, we understand your business",
        summary: "Nothing is built yet. We get it right on paper first.",
      },
      {
        id: "run",
        title: "Then, we build it and run it safely",
        summary:
          "We build what you approved, and every piece is checked before it ships.",
      },
    ],
    steps: [
      {
        id: "questions",
        phase: "understand",
        title: "We ask questions",
        description:
          "About your business, your customers and what you want to happen. We keep asking until we understand.",
        ownerDoes: "Answer in your own words. No technical terms needed.",
        weDo: "Ask, listen and write down what we learn.",
        isApprovalGate: false,
        checks: [],
      },
      {
        id: "spec",
        phase: "understand",
        title: "You review the spec",
        description:
          "We write the spec: what it does, the screens it has and the information it keeps. Tell us what to change.",
        ownerDoes: "Read the spec and say what is wrong or missing.",
        weDo: "Write it in plain language, then revise it until it fits.",
        isApprovalGate: false,
        checks: [],
      },
      {
        id: "approval",
        phase: "understand",
        title: "You say yes",
        description:
          "Nothing is built until you approve. This is the most important step.",
        ownerDoes: "Approve the spec when it matches what you want.",
        weDo: "Split the approved spec into pieces of work.",
        isApprovalGate: true,
        checks: ["Your approval"],
      },
      {
        id: "build",
        phase: "run",
        title: "We build it",
        description:
          "In small pieces. The plan is split into large goals, then tasks, then small units of work.",
        ownerDoes: "Nothing is required. You can follow the progress.",
        weDo: "Build each piece and check it against the plan.",
        isApprovalGate: false,
        checks: ["Each piece passes its checks", "The whole is checked again"],
      },
      {
        id: "launch",
        phase: "run",
        title: "It goes live",
        description:
          "It runs in the browser, on a phone and on a computer. You try the working copy first, then put it live.",
        ownerDoes:
          "Put it live when you are happy, then share it with your customers.",
        weDo: "Keep a working copy and a live copy, so your customers only see what you put live.",
        isApprovalGate: false,
        checks: [],
      },
      {
        id: "care",
        phase: "run",
        title: "We look after it",
        description:
          "We keep improving it. Each change goes to the working copy first, and goes live only when you say so.",
        ownerDoes: "Tell us what you want next.",
        weDo: "Make the changes you ask for and check them.",
        isApprovalGate: false,
        checks: ["Every update passes the same checks"],
      },
    ],
  },

  whatYouGet: {
    heading: "What you get",
    lead: "Not only an app. Software that is hosted for you, with changes you put live yourself.",
    items: [
      {
        title: "Software made for your business",
        body: "Built from your answers and the plan you approved. Not a template with your logo on it.",
      },
      {
        title: "Real hosting",
        body: "Your software runs on real servers, not on a demo link. You do not set up or manage any of it.",
      },
      {
        title: "Someone watching",
        body: placeholder("monitoring, to be confirmed by a founder"),
      },
      {
        title: "Safe updates",
        body: "Changes go to a working copy first. You try them there, and put them live when you are happy.",
      },
      {
        title: "One dashboard",
        body: placeholder(
          "one dashboard for usage and cost, to be confirmed by a founder",
        ),
      },
      {
        title: "Your code and your data",
        body: placeholder(
          "confirm export works for a customer, then use: Download both whenever you want.",
        ),
      },
      {
        title: "Work that continues",
        body: "We keep improving your software after launch. Every change goes through the same checks.",
      },
    ],
    preview: {
      usageLabel: "Usage",
      costLabel: "Costs",
      caption: placeholder(
        "dashboard illustration, hidden until a founder confirms one dashboard for usage and cost",
      ),
    },
  },

  whyDifferent: {
    heading: "Good input in, checked output out",
    lead: "Software a business can run on does not come from one prompt. It comes from understanding the business first and checking the work before it ships.",
    items: [
      {
        title: "The whole job, in one service",
        body: "Questions, a written plan, building, hosting and upkeep. You do not stitch five tools together.",
      },
      {
        title: "Understanding before code",
        body: "We do not start from a single sentence. We start from many questions and a written plan you approved.",
      },
      {
        title: "Run by people who keep software running",
        body: "Our background is production operations: the work of keeping live systems healthy.",
      },
      {
        title: "Continuous work, with checks",
        body: "Work on your software continues around the clock. Nothing ships until it passes its checks.",
      },
    ],
  },

  proof: {
    heading: "We use it ourselves",
    lead: "We are early, and we would rather show you one real thing than a wall of logos.",
    quark: {
      title: "Quark",
      body: "We built Quark with this factory, and we run it with the factory today.",
    },
    details: [
      placeholder("what Quark is, in one plain sentence"),
      placeholder("a link to Quark"),
      placeholder("Quark screenshots"),
      placeholder(
        "whether to mention the open-source factory repo, which is early and still being designed",
      ),
    ],
    stories: CUSTOMER_STORIES,
    examplesLinkLabel: "See what the factory has built",
  },

  team: {
    heading: "Who is behind it",
    lead: "Our background is production operations, also called site reliability engineering (SRE). That is the work of keeping live software running.",
    members: FOUNDERS,
    aboutLinkLabel: "More about who is behind it",
  },

  earlyAccess: {
    heading: "Get on the early-access list",
    lead: "We are starting with a small group of businesses. Tell us a little about yours.",
    explainer: placeholder(
      "what early access includes",
      "Early access means we work with a few businesses at a time, starting with people on this list.",
    ),
    pricing: placeholder(
      "pricing to be decided",
      "Pricing is not set yet. Joining the list is free and commits you to nothing.",
    ),
    pricingLinkLabel: "See how pricing works",
  },

  earlyAccessPage: {
    href: "/early-access/",
    navLabel: "Early access",
    title: "Early access",
    description: `${PRODUCT_NAME} is open by invitation for now. Join the early-access list and tell us about your business.`,
    lead: `${PRODUCT_NAME} is open by invitation for now. Join the list and tell us a little about your business.`,
  },

  contactPage: {
    href: "/contact/",
    navLabel: "Contact",
    title: "Contact",
    description: `How to reach the people behind ${PRODUCT_NAME} or ask for early access.`,
    lead: "Ask for early access if you want to try the service, or write to us directly about anything else.",
    emailHeading: "Email",
    email: CONTACT_EMAIL,
    earlyAccessHeading: "Looking for a demo or early access?",
    earlyAccessBody:
      "Use the early-access form so your request lands in the queue we read every day.",
    earlyAccessLink: { label: "Request early access", href: "/early-access/" },
  },

  howItWorksPage: {
    href: "/how-it-works/",
    navLabel: "How it works",
    title: "How it works",
    description: `The six steps ${PRODUCT_NAME} uses: questions, a written plan, approval, building, going live and ongoing updates.`,
    lead: "A closer look at what you do, what we do, and what gets checked at every step before your software goes live.",
    stepDetails: [
      {
        stepId: "questions",
        detail:
          "You start by describing what you need in a sentence or two, or picking a starting point. We ask one question at a time in plain words while a written plan fills in beside your answers, or you can write requests one line at a time.",
        screenshot: placeholder(
          "real screenshot of the interview from a build of the sample invoicing requests",
        ),
      },
      {
        stepId: "spec",
        detail:
          "When you press Write the spec, we write a plain-language document covering what the app does, the screens it has, and the information it keeps. If anything is off, you can change your requests and generate the spec again before building starts.",
        screenshot: placeholder(
          "real screenshot of the spec from a build of the sample invoicing requests",
        ),
      },
      {
        stepId: "approval",
        detail:
          "Nothing is built until you read the spec and approve it. Before that click, no code is generated and no server is started for your app.",
        screenshot: null,
      },
      {
        stepId: "build",
        detail:
          "Once approved, a fresh project workspace is prepared and built against the spec. Independent checks verify the code, automated tests, production build and phone-sized screens while a live log shows each step.",
        screenshot: placeholder(
          "real screenshot of the build log from a build of the sample invoicing requests",
        ),
      },
      {
        stepId: "launch",
        detail:
          "Every app has a working copy for you to test and a live copy for your customers. You check the working copy first in your browser and put it live only when you decide it is ready.",
        screenshot: placeholder(
          "real screenshot of a live app built from the sample invoicing requests",
        ),
      },
      {
        stepId: "care",
        detail:
          "After launch, you request changes in plain words. Each change builds on the working copy, runs through the same checks, and leaves the live copy alone until you promote the new version.",
        screenshot: null,
      },
    ],
    recovery: {
      heading: "When a build fails or an update goes wrong",
      lead: "Software builds and changes can fail. Here is what happens instead of leaving you with a broken site.",
      points: [
        {
          title: "Checks catch failures before anything goes live",
          body: "Every build runs independent checks on the code, tests, build and phone screens. When a check fails, the builder gets the failure output and tries to fix it, up to three rounds.",
        },
        {
          title: "Plain output and a way to try again",
          body: "If checks still fail after those fix rounds, the build stops and shows what went wrong. You can describe what to fix and try again without losing your project.",
        },
        {
          title: "Your live app stays untouched",
          body: "Updates run on a separate working copy with its own database. If an update goes wrong there, your live app keeps running as before, and you can throw the working changes away.",
        },
        {
          title: "Every passed version keeps its snapshot",
          body: "Each passed version keeps its own code snapshot, so throwing away unpromoted changes returns your working copy to what is already live.",
        },
      ],
    },
    ctaHeading: "Ready to start?",
    ctaLead: {
      invite:
        "Ask for early access and tell us what your business runs on today.",
      open: "Describe what your business needs and read a written plan before anything is built.",
    },
  },

  examplesPage: {
    href: "/examples/",
    navLabel: "Examples",
    title: "Examples",
    description: `Real software built with ${PRODUCT_NAME}, with what was asked for, what was built and measured runs.`,
    lead: "What the factory has built so far, shown with the starting requests, screenshots and honest facts.",
    examplesHeading: "Built by the factory",
    askedForLabel: "What was asked for",
    builtLabel: "What was built",
    measuredHeading: "Measured facts",
    measuredNote: "Measured on one run, not a promise.",
    examples: [
      {
        id: "quark",
        title: "Quark",
        askedFor: placeholder("what was asked for when building Quark"),
        built: placeholder("confirmed description of what Quark does"),
        screenshots: placeholder("Quark screenshots"),
        measured: placeholder("confirmed measured facts for Quark, if any"),
      },
      {
        id: "invoicing",
        title: "Invoicing app",
        askedFor: placeholder("confirmed sample invoicing requests summary"),
        built: placeholder("confirmed summary of the built invoicing app"),
        screenshots: placeholder(
          "real screenshots of the built sample invoicing app",
        ),
        measured: placeholder(
          "confirmed measured build facts for the invoicing sample",
        ),
      },
      {
        id: "contact-book",
        title: "Contact book",
        askedFor: placeholder("confirmed contact book request summary"),
        built: placeholder("confirmed summary of the built contact book"),
        screenshots: placeholder("real screenshots of the built contact book"),
        measured: placeholder(
          "confirmed publishable measured facts for the contact book run",
        ),
      },
      {
        id: "todo-list",
        title: "To-do list",
        askedFor: placeholder("confirmed to-do list request summary"),
        built: placeholder("confirmed summary of the built to-do list"),
        screenshots: placeholder("real screenshots of the built to-do list"),
        measured: placeholder(
          "confirmed publishable measured facts for the to-do list run",
        ),
      },
    ],
    storiesHeading: "Stories from businesses",
    storiesLead: "What owners built and how they run their day with it.",
    stories: CUSTOMER_STORIES,
    ctaHeading: "Want something built for your business?",
    ctaLead: {
      invite: "Ask for early access and tell us what you run on today.",
      open: "Describe what you need and review a written plan first.",
    },
  },

  aboutPage: {
    href: "/about/",
    navLabel: "About",
    title: "About",
    description: `Who is behind ${PRODUCT_NAME} and why our background is production operations.`,
    lead: "We are builders with a background in production operations who think small businesses deserve real, maintained software.",
    foundersHeading: "Founders",
    foundersLead: placeholder(
      "short introduction to the founders once confirmed",
    ),
    members: FOUNDERS,
    operationsHeading: "Our background in production operations",
    operationsBody: [
      "Our background is site reliability engineering (SRE), which is the work of keeping live software running safely. That means watching systems after launch, rolling out updates carefully and recovering cleanly when something fails.",
      "Most tools focus only on generating first-draft code. Keeping software healthy for paying customers day after day is an operations job as much as a coding job.",
    ],
    beliefHeading: `Why ${PRODUCT_NAME} exists`,
    beliefBody: [
      "One-shot prompting does not produce software a business can run on. Good software starts with good input: thorough questions, a written plan you understand and approve, and clear checks on the output.",
      "Every piece of work must pass those checks before it ships, and changes go to a working copy before you put them live for your customers.",
    ],
    contactHeading: "Talk to us",
    contactLead:
      "If you have a question about the company or want to reach us directly, write anytime.",
    contactLink: { label: "Contact us", href: "/contact/" },
    ctaHeading: "Work with us",
    ctaLead: {
      invite:
        "We are onboarding a small group of businesses first. Ask for early access to join the list.",
      open: "Tell us about your business and start with a written plan.",
    },
  },

  pricingPage: {
    href: "/pricing/",
    navLabel: "Pricing",
    title: "Pricing",
    description: `How ${PRODUCT_NAME} pricing works: free to describe and read your plan, paid plans for building and hosting.`,
    lead: "Describe your software and read its written plan for free. Building and running your app uses a paid plan.",
    howPricingWorksHeading: "How pricing works",
    howPricingWorksPoints: [
      {
        title: "Questions and your written plan are free",
        body: "You can describe your business, answer questions and review the full written plan at no cost.",
      },
      {
        title: "Building requires a paid plan",
        body: "There is no free first build. When you approve the written plan and choose a plan, we start building and hosting your software.",
      },
      {
        title: "Plain US dollars, no credits",
        body: "Plans are priced in straightforward US dollars rather than invented credits or token math.",
      },
    ],
    failedBuildNote: placeholder(
      "confirm whether failed build checks are absorbed, then use: If our build fails a check, the fix is on us.",
    ),
    plansHeading: "Plans",
    priceLabel: "Price",
    includedLabel: "Included",
    beyondLabel: "Beyond the monthly allowance",
    planCtaLabel: {
      invite: "Ask for early access",
      open: "Choose this plan",
    },
    plans: [
      {
        id: "starter",
        name: "Starter",
        summary: placeholder("short summary of who Starter is for"),
        price: placeholder("Starter monthly price in US dollars"),
        included: [
          placeholder("Starter number of live apps included"),
          placeholder("Starter monthly building allowance in US dollars"),
        ],
        beyondAllowance: placeholder("Starter over-allowance rate or policy"),
      },
      {
        id: "business",
        name: "Business",
        summary: placeholder("short summary of who Business is for"),
        price: placeholder("Business monthly price in US dollars"),
        included: [
          placeholder("Business number of live apps included"),
          placeholder("Business monthly building allowance in US dollars"),
        ],
        beyondAllowance: placeholder("Business over-allowance rate or policy"),
      },
    ],
    faq: {
      heading: "Billing questions",
      lead: "Plain answers on plans, changes and leaving.",
      items: [
        {
          question: "What counts as building?",
          answer: placeholder(
            "confirm which actions count toward the monthly building allowance",
          ),
        },
        {
          question: "What happens if I stop paying?",
          answer: placeholder(
            "confirm what happens to hosted apps and data when a subscription stops",
          ),
        },
        {
          question: "Can I leave with my code and data?",
          answer: OWNERSHIP_FAQ_ANSWER,
        },
      ],
    },
  },

  useCasePage: {
    painHeading: "The spreadsheet today",
    specHeading: "A sample plan",
    specLead: `Before anything is built, ${PRODUCT_NAME} writes a plan in plain words. This is what one looks like for a business like this.`,
    specParts: {
      users: "Who uses it",
      does: "What it does",
      screens: "Screens",
      keeps: "What it keeps",
      replaces: "What it replaces",
    },
    screenshotsHeading: "What it looks like",
    ctaHeading: "Start from here",
    ctaLead: {
      invite:
        "Ask for early access. Your request will say this is where you want to start.",
      open: "Sign up, then pick this starting point in the app.",
    },
  },

  useCases: [
    tradePage({
      slug: "invoicing",
      startingPoint: "invoices",
      navLabel: "Invoicing",
      trade: "a service business",
      thing: "invoices",
    }),
    tradePage({
      slug: "bookings",
      startingPoint: "bookings",
      navLabel: "Bookings",
      trade: "a studio",
      thing: "bookings",
    }),
    tradePage({
      slug: "stock",
      startingPoint: "stock-list",
      navLabel: "Stock",
      trade: "a shop",
      thing: "stock",
    }),
    tradePage({
      slug: "job-tracking",
      startingPoint: "job-tracker",
      navLabel: "Job tracking",
      trade: "a contractor",
      thing: "tracking jobs",
    }),
  ],

  faq: {
    heading: "Fair questions",
    lead: "If yours is not here, ask us when you join.",
    items: [
      {
        question: "Do I need to know how to code?",
        answer:
          "No. You tell us about your business and read the plan we write. We handle the technical side.",
      },
      {
        question: "What kind of software do you build?",
        answer: placeholder(
          "the kinds of software we build, to be confirmed",
          "Software a small business runs on, such as taking orders or bookings online. Tell us what you need and we will say honestly whether it fits.",
        ),
      },
      {
        question: "What is automated, and what does a person check?",
        answer: placeholder(
          "what a person reviews on our side, to be confirmed",
          "Much of the building is automated, and every piece must pass checks before it ships. You read and approve the written plan before anything is built.",
        ),
      },
      {
        question: "Who owns the software?",
        answer: OWNERSHIP_FAQ_ANSWER,
      },
      {
        question: "What happens if something breaks?",
        answer: placeholder("support details, monitoring and rollback"),
      },
      {
        question: "What can my software not do yet?",
        answer:
          "It runs in the browser, on a phone and on a computer. We do not make apps for the app stores, and it cannot connect to your other tools yet.",
      },
      {
        question: "Is there anything you will not build?",
        answer: placeholder("list to be confirmed"),
      },
      {
        question: "How long does it take?",
        answer:
          "It depends on what you need. We will not promise a date before we understand the work.",
      },
      {
        question: "What does it cost?",
        answer: placeholder(
          "pricing to be decided",
          "Pricing is not set yet. Joining the list is free.",
        ),
      },
    ],
  },

  finalCta: {
    heading: "Tell us about your business",
    lead: "Join the early-access list. It takes a minute.",
  },

  footer: {
    name: PRODUCT_NAME,
    domain: DOMAIN,
    copyright: "Copyright",
    contact: CONTACT_EMAIL,
    pagesLabel: "Pages",
    legalLabel: "Legal",
    legalLinks: [
      { label: "Privacy", href: "/privacy/" },
      { label: "Terms", href: "/terms/" },
      { label: "Acceptable use", href: "/acceptable-use/" },
    ],
  },

  waitlistForm: {
    fields: {
      name: { label: "Your name", example: null },
      email: { label: "Email", example: null },
      business: {
        label: "Your business, in one line",
        example: "For example: a bakery that wants online orders",
      },
      who: { label: "I am", example: null },
      message: {
        label: "Anything else you want to share (optional)",
        example: "For example: what you use today, or a good time to talk",
      },
    },
    roles: {
      owner: "A business owner",
      investor: "An investor",
      other: "Something else",
    },
    errors: {
      name_required: "Enter your name.",
      name_too_long: "Keep your name to 100 characters or fewer.",
      email_required: "Enter your email address.",
      email_invalid: "That email address does not look right. Check it again.",
      business_required: "Tell us about your business in one line.",
      business_too_long: "Keep this to 280 characters or fewer.",
      who_required: "Choose the option that fits you.",
      message_too_long: "Keep your message to 1,000 characters or fewer.",
    },
    honeypotLabel: "Leave this field empty",
    submitLabel: "Join the list",
    submittingLabel: "Sending",
    saved:
      "Thank you. You are on the list. A person will read your request, and we will write back if we can take you on.",
    unconfigured:
      "Sign-ups are not open yet, so your details were not saved. Check back soon.",
    failed: "Something went wrong and your details were not saved. Try again.",
    needsJavaScript:
      "This form needs JavaScript. Turn it on in your browser to join the list.",
  },

  privacy: {
    href: "/privacy/",
    title: "Privacy",
    description: `How ${PRODUCT_NAME} handles your information.`,
    versionLabel: "Version",
    version: placeholder("privacy policy version id"),
    lastChangedLabel: "Last changed",
    lastChanged: placeholder("privacy policy last changed date"),
    body: placeholder(
      "legal text to be supplied",
      "We are still writing this page.",
    ),
    sections: [
      {
        heading: "Information collected on this site",
        paragraphs: [
          placeholder(
            "privacy text covering what the request form collects (name, email, business, role, optional message, starting point) and where it is stored",
          ),
        ],
      },
      {
        heading: "Information stored in the app",
        paragraphs: [
          placeholder(
            "privacy text covering account data, built app data and retention",
          ),
        ],
      },
    ],
    homeLink: { label: "Back to the home page", href: "/" },
  },

  terms: {
    href: "/terms/",
    title: "Terms",
    description: `The terms for using ${PRODUCT_NAME}.`,
    versionLabel: "Version",
    version: placeholder("terms version id"),
    lastChangedLabel: "Last changed",
    lastChanged: placeholder("terms last changed date"),
    body: placeholder(
      "legal text to be supplied",
      "We are still writing this page.",
    ),
    sections: [
      {
        heading: "Using the service",
        paragraphs: [placeholder("lawyer-supplied terms of service text")],
      },
    ],
    homeLink: { label: "Back to the home page", href: "/" },
  },

  acceptableUse: {
    href: "/acceptable-use/",
    title: "Acceptable use",
    description: `What ${PRODUCT_NAME} will not build and the rules for using built apps.`,
    versionLabel: "Version",
    version: placeholder("acceptable use rules version id"),
    lastChangedLabel: "Last changed",
    lastChanged: placeholder("acceptable use rules last changed date"),
    body: placeholder(
      "legal text to be supplied",
      "We are still writing this page.",
    ),
    sections: [
      {
        heading: "What we will not build",
        paragraphs: [
          placeholder(
            "acceptable use text covering what the factory will not build and restricted uses",
          ),
        ],
      },
    ],
    homeLink: { label: "Back to the home page", href: "/" },
  },

  notFound: {
    heading: "This page does not exist",
    body: "The link may be old or mistyped.",
    homeLink: { label: "Back to the home page", href: "/" },
  },
} as const satisfies SiteContent;

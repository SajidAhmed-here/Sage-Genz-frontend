/**
 * Brand facts, taken from the Sage Brand Book (Issue 01, Nov 2026) and
 * Brand in Real Life (Issue 02). Every page reads from here, so a phone number
 * or a claim can only ever be wrong in one place.
 *
 * Claims rule (Brand Book 06B): if we can't prove it today, we don't say it.
 * No ratings, no named reviews, no visa/CAS support, and no provider names.
 */

export const site = {
  name: "Sage Education Consultancy",
  oneLiner:
    "Sage helps people work out their next step in education, and introduces them to providers who can get them there.",
  tagline: "Your next step, explained plainly.",
  phone: "07424 755735",
  phoneHref: "tel:+447424755735",
  email: "sageconsultuk@gmail.com",
  /** The book gives the handle but not the platform, so it is shown as text. */
  social: "@sageconsultuk",
  independent:
    "Independent. Not a college, university, UCAS or government service.",
  disclaimer:
    "Sage Education Consultancy is an independent service, not affiliated with any college, university, UCAS or government careers service. We do not guarantee admission.",
  /** Brand Book 06B: "True. Say how Sage is paid, plainly." */
  howWereFunded:
    "Our guidance is free to you. If you enrol on a course with one of the providers we work with, that provider pays Sage. You never pay us.",
} as const;

/**
 * Cities with at least one live course in the partner course guide.
 * Brand Book 06B: a city may only be listed if it has a live course, so this
 * comes from the course data rather than the brand book's original eight.
 */
import { courseCities } from "./courses";
export const cities = courseCities;

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
/** "Ten", for headlines like "Ten cities." */
export const cityCountWord = numberWords[cities.length] ?? String(cities.length);

/** Brand Book 06 — the four myths and the approved answers. */
export const myths = [
  {
    myth: "Too old?",
    fact: "There's no upper age limit. Plenty of people start a degree in their 30s, 40s and beyond.",
  },
  {
    myth: "No A-levels?",
    fact: "Foundation years and Access courses exist for exactly this. Some routes look at experience too.",
  },
  {
    myth: "Can't afford it?",
    fact: "Eligible UK students can get a tuition fee loan, repaid only above an earnings threshold.",
  },
  {
    myth: "Work full-time?",
    fact: "Some courses run on evenings or set days. We'll show you which.",
  },
] as const;

/** Brand Book 01B — four lines, one station. */
export const audiences = [
  {
    line: "Line 01",
    who: "College leavers",
    detail: "18–24",
    quote: "I've finished college and I don't know what's next.",
    weSay: "Lots of routes, explained simply.",
  },
  {
    line: "Line 02",
    who: "Career changers",
    detail: "Any age",
    quote: "I missed out on a degree and it still bugs me.",
    weSay: "It's not too late. Mature entry exists for this.",
  },
  {
    line: "Line 03",
    who: "New to the UK",
    detail: "Settled here",
    quote: "I don't know how the system works here.",
    weSay: "UK study and student finance, in plain English.",
  },
  {
    line: "Line 04",
    who: "Parents & carers",
    detail: "Supporting",
    quote: "Is this legit, and what will it cost us?",
    weSay: "Who we are, what's free, how we're paid.",
  },
] as const;

/**
 * Everyone we help, in full: the four audiences plus people returning to
 * education. The home carousel links each card to its section on /who-we-help
 * (`#slug`). Every line here is taken from wording already used on the site.
 */
export const profiles = [
  {
    ...audiences[0],
    slug: "college-leavers",
    helpWith: [
      "What your options actually are after college.",
      "Foundation year degrees, HNDs and top-up degrees, side by side.",
      "Entry requirements, costs and deadlines, explained simply.",
    ],
  },
  {
    ...audiences[1],
    slug: "career-changers",
    helpWith: [
      "Mature entry, and what providers look for.",
      "Degrees with a foundation year if you don't have the standard A-levels.",
      "Courses on evenings or set days, so study fits around work.",
    ],
  },
  {
    ...audiences[2],
    slug: "new-to-uk",
    helpWith: [
      "How UK study and qualifications work.",
      "How student finance works, and the eligibility rules.",
      "What to expect when applying, step by step.",
    ],
  },
  {
    ...audiences[3],
    slug: "parents-carers",
    helpWith: [
      "Who Sage is, and that we're independent.",
      "What's free: the call and the guidance.",
      "How we're paid, plainly.",
    ],
  },
  {
    line: "Line 05",
    who: "Returning to education",
    detail: "30s, 40s and beyond",
    quote: "Is it too late for me?",
    weSay: "There's no upper age limit.",
    slug: "returning",
    helpWith: [
      "There's no upper age limit. Plenty of people start a degree in their 30s, 40s and beyond.",
      "Degrees with a foundation year if you've been out of education for a while.",
      "Some courses run on evenings or set days. We'll show you which.",
    ],
  },
] as const;

/** Brand Book 01 — what Sage does, in three steps. */
export const steps = [
  {
    n: "01",
    short: "Call",
    title: "A proper chat",
    body: "Free, 15 minutes. What you studied, what you want, what's in the way.",
  },
  {
    n: "02",
    short: "Shortlist",
    title: "A shortlist",
    body: "Three or four real routes, with entry requirements, costs and deadlines.",
  },
  {
    n: "03",
    short: "Apply",
    title: "Introductions",
    body: "To providers we work with, and help with the application.",
  },
] as const;

/** Brand Book 01 — what we are not. */
export const whatWeAreNot = [
  "Not a college, a university or UCAS. Providers make every admissions decision.",
  "Not a government careers service, and not part of anyone's school or college.",
  "Never a guarantee. Honest guidance, not promised places, grades or money.",
] as const;

/** Brand Book 08D — one number, one condition, one source. Always. */
export const tuitionClaim = {
  figure: "£0",
  label: "Upfront tuition for eligible UK students*",
  condition:
    "*Tuition fee loan, repaid above an earnings threshold. Subject to eligibility.",
  source: "Source: Student Finance England",
} as const;

/** The main course levels, explained (matches the levels in courses.ts). */
export const routes = [
  {
    id: "foundation",
    name: "Degree with a foundation year",
    what: "An extra first year that prepares you for the full degree.",
    suits: "You don't have the standard A-level entry requirements, or you've been out of education for a while.",
  },
  {
    id: "hnd",
    name: "HNDs and foundation degrees",
    what: "Practical, career-focused qualifications that can later be topped up to a full degree.",
    suits: "You want a shorter, job-focused qualification first.",
  },
  {
    id: "topup",
    name: "Top-up degree",
    what: "A final year that turns an HND or foundation degree into a full honours degree.",
    suits: "You already have an HND or foundation degree.",
  },
  {
    id: "masters",
    name: "Master's degree",
    what: "Postgraduate study on campus, with some courses available online and part-time.",
    suits: "You already have a degree and want to specialise or change direction.",
  },
] as const;

import Image from "next/image";
import Link from "next/link";
import { Container, IconBadge, TextLink } from "./ui";
import {
  IconBook,
  IconBriefcase,
  IconCap,
  IconChat,
  IconCheck,
  IconLayers,
  IconList,
  IconPin,
  IconRoute,
  IconShield,
} from "./icons";
import { cities, cityCountWord, routes, site, steps, tuitionClaim, whatWeAreNot } from "@/lib/site";
import { bookHref } from "@/lib/nav";

import imgCall from "@/assets/photos/pages/phone-call.jpg";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

/** Two-tone heading: plain first line, accent second line. */
export function Headline({
  as: Tag = "h2",
  line1,
  line2,
  id,
  className = "",
  size = "lg",
}: {
  as?: "h1" | "h2";
  line1: string;
  line2: React.ReactNode;
  id?: string;
  className?: string;
  /** "md" for headings that sit in a narrow column beside other content;
      "fit" leaves the size to the caller (e.g. sized to fill its column). */
  size?: "lg" | "md" | "fit";
}) {
  const sizeCls =
    size === "fit" ? "" : size === "md" ? "text-[clamp(2.3rem,4.2vw,3.75rem)]" : "text-[clamp(2.5rem,6vw,5rem)]";
  return (
    <Tag id={id} className={`headline ${sizeCls} ${className}`}>
      {line1}
      <br />
      <em>{line2}</em>
    </Tag>
  );
}

/** Numbered spec-sheet label: "01 / How it works". Numbers count up per page (CSS counter). */
export function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`kicker label-mono ${light ? "text-white/70" : "text-char/70"}`}>{children}</p>;
}

/** Decorative barcode, as on the brand book's poster references. */
export function Barcode({ className = "" }: { className?: string }) {
  // A fixed pattern of bar widths so it renders the same on server and client.
  const bars = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2];
  let x = 0;
  const rects = bars.map((w, i) => {
    const r = i % 2 === 0 ? <rect key={i} x={x} y={0} width={w} height={34} /> : null;
    x += w + 1;
    return r;
  });
  return (
    <svg viewBox={`0 0 ${x} 44`} className={className} aria-hidden="true" fill="currentColor">
      {rects}
      <text x={0} y={43} fontSize={7} fontFamily="var(--font-plex-mono), monospace" letterSpacing={1.4}>
        SAGE-EDU-0001
      </text>
    </svg>
  );
}

/** The logo's three rounded bars, floating, as decoration. */
export function FloatingBars({ className = "", rotate = 0 }: { className?: string; rotate?: number }) {
  return (
    <div
      aria-hidden="true"
      className={`float pointer-events-none absolute ${className}`}
      style={{ ["--r" as string]: `${rotate}deg` }}
    >
      <svg viewBox="0 0 60 94" className="h-full w-full drop-shadow-[0_20px_30px_rgba(18,48,42,0.25)]">
        <defs>
          <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c8570" />
            <stop offset="1" stopColor="#2f4a3c" />
          </linearGradient>
        </defs>
        <g fill="url(#bar)">
          <rect x="0" y="64" width="15" height="30" rx="7.5" />
          <rect x="22.5" y="44" width="15" height="50" rx="7.5" />
          <rect x="45" y="24" width="15" height="70" rx="7.5" />
        </g>
        <circle cx="52.5" cy="8.25" r="8.25" fill="#c6913e" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Discover: intro in a glass panel, then the city marquee             */
/* ------------------------------------------------------------------ */

export function Discover() {
  return (
    <section id="discover" aria-labelledby="discover-heading" className="relative isolate overflow-hidden pt-10">
      <Container>
        {/* Poster block that fills the frame: both lines are sized (in container
            units) to run the full width of their column. The column is as wide
            as the frame allows, capped by the screen height (110vh) so the whole
            section still fits one screen on short laptops. Small logo bars sit
            in the corner, with the figure label turned 90 degrees beside them. */}
        {/* Note: the Kicker stays outside any @container, because containers
            scope CSS counters and would break the section numbering. */}
        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-[minmax(0,min(calc(100%_-_150px),110vh))_minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <Kicker>Intro</Kicker>
            <div className="@container mt-3">
              <h2 id="discover-heading" className="headline whitespace-nowrap">
                <span className="sr-only">Discover a world of options.</span>
                <span aria-hidden="true" className="block">
                  <span className="block text-[length:11.5cqi] leading-[0.9] tracking-[-0.055em]">
                    <span className="dot-hit inline-block">Discover</span> a world of
                  </span>
                  {/* "options." runs the same width as the line above, so its i
                    reaches up to touch it. The i's dot is the logo's brass dot,
                    which bounces up and knocks "Discover". */}
                  <em className="block text-[length:26.7cqi] leading-[0.86] tracking-[-0.055em]">
                    opt
                    <span className="brand-i">
                      <span className="brand-i-stem" />
                      <span className="brand-i-dot" />
                    </span>
                    ons.
                  </em>
                </span>
              </h2>
            </div>
          </div>
          {/* Small logo bars tucked into the bottom-right corner of the block. */}
          <div className="relative hidden aspect-[60/94] h-[clamp(5rem,7.2vw,6.5rem)] self-end justify-self-end md:block">
            <FloatingBars className="inset-0 h-full w-full" />
          </div>
          <p className="label-mono vertical-label hidden self-start whitespace-nowrap text-char/50 md:block">
            Fig. 01 &mdash; What Sage does
          </p>
        </div>

        {/* Spec strip: two lettered columns between hard rules. */}
        <div className="mt-6 grid border-y-[1.5px] border-forest md:mt-8 md:grid-cols-2">
          <div className="py-4 md:border-r-[1.5px] md:border-forest md:pr-10">
            <p className="label-mono text-brass">A &mdash; What we do</p>
            <p className="mt-3 max-w-[24ch] text-2xl font-semibold leading-snug tracking-tight text-forest sm:text-[1.75rem]">
              Sage helps people work out their <span className="text-mid">next step in education.</span>
            </p>
          </div>
          <div className="border-t-[1.5px] border-forest py-4 md:border-t-0 md:pl-10">
            <p className="label-mono text-brass">B &mdash; The first step</p>
            <p className="mt-3 max-w-[30ch] text-lg text-char/80">
              The first call is <strong className="font-semibold text-forest">free</strong> and takes about{" "}
              <strong className="font-semibold text-forest">15 minutes</strong>.
            </p>
            <div className="mt-5">
              <TextLink href="/how-it-works">How it works</TextLink>
            </div>
          </div>
        </div>
      </Container>

      {/* Giant city marquee, alternating solid and outlined type. */}
      <div className="mt-6 border-t-[1.5px] border-forest bg-forest py-2.5 text-cream">
        <Container className="flex items-center justify-between">
          <p className="label-mono text-cream/70">Courses with partner providers in</p>
          <p className="label-mono hidden text-cream/50 sm:block">{cities.length} cities</p>
        </Container>
      </div>
      <div className="marquee overflow-hidden border-b-[1.5px] border-forest py-4">
        <ul className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...cities, ...cities].map((c, i) => (
            <li
              key={`${c}-${i}`}
              aria-hidden={i >= cities.length ? true : undefined}
              className="flex items-center gap-10 whitespace-nowrap text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold uppercase leading-none tracking-[-0.04em]"
            >
              <span className={i % 2 ? "text-outline" : "text-forest"}>{c}</span>
              <span aria-hidden="true" className="relative inline-block h-6 w-6 text-brass">
                <span className="crosshair inset-0 h-6! w-6!" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Split: text left, photo right with a floating "prompt" pill          */
/* ------------------------------------------------------------------ */

export function Split() {
  return (
    <section aria-labelledby="split-heading" className="py-20 sm:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        {/* One column, one width: the heading (sized in container units so its
            longer line fills the column), the paragraph and the two buttons all
            share the same left and right edges. */}
        <div>
          <Kicker>Honest guidance</Kicker>
          <div className="@container mt-3">
            <Headline
              id="split-heading"
              line1="Clear options for"
              line2="every starting point."
              size="fit"
              className="whitespace-nowrap text-[length:10.7cqi]"
            />
          </div>
          <p className="mt-6 text-lg text-char/75">
            College leavers, career changers, people new to the UK, and the parents and carers supporting them. Tell us
            where you are, and we&rsquo;ll show you the routes that fit.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            <Link href={bookHref} className="btn btn-deep w-full justify-center px-4">
              Book a free call
            </Link>
            <Link href="/who-we-help" className="btn btn-pill-outline w-full justify-center px-4">
              Who we help
            </Link>
          </div>
        </div>

        <figure className="relative">
          <span className="crosshair -left-2.5 -top-2.5 text-forest" aria-hidden="true" />
          <span className="crosshair -right-2.5 -top-2.5 text-forest" aria-hidden="true" />
          <div className="group relative aspect-[5/4] overflow-hidden rounded-md border-[1.5px] border-forest">
            <Image
              src={imgCall}
              alt="A woman smiling on the phone, laptop open beside her"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="zoom-img object-cover"
              style={{ objectPosition: "55% 35%" }}
            />
          </div>
          <div className="glass absolute inset-x-4 bottom-12 flex items-center gap-3 rounded-md py-2 pl-5 pr-2 shadow-[5px_5px_0_var(--forest)] sm:inset-x-8">
            <p className="flex-1 truncate text-sm text-char/80">
              &ldquo;I&rsquo;m 34 and never did A-levels. Is it too late?&rdquo;
            </p>
            <span className="shrink-0 rounded-sm bg-forest px-4 py-2 text-sm font-semibold text-white">
              It&rsquo;s not.
            </span>
          </div>
          <figcaption className="label-mono mt-3 flex justify-between text-char/70">
            <span>Fig. 02 / The first call</span>
            <span className="text-char/40">By phone &middot; 15 min</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Steps: three cards in a row, one screen tall                        */
/* ------------------------------------------------------------------ */

const stepIcons = [<IconChat key="c" />, <IconList key="l" />, <IconRoute key="r" />];

export function Steps({ showLink = true }: { showLink?: boolean }) {
  return (
    <section aria-labelledby="steps-heading" className="relative isolate overflow-hidden bg-mist py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>How it works</Kicker>
            <Headline id="steps-heading" line1="Three steps." line2="Nothing to pay." className="mt-3" />
          </div>
          {showLink && (
            <Link href="/how-it-works" className="btn btn-pill-outline self-start md:self-auto">
              See how it works{" "}
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </Link>
          )}
        </div>

        {/* Numbered process strip: one row between hard rules, giant numbers.
            Each step inverts to forest on hover. */}
        <ol className="mt-10 grid border-y-[1.5px] border-forest md:mt-12 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`group relative flex flex-col px-1 py-8 transition-colors duration-300 hover:bg-forest md:px-7 ${
                i > 0 ? "border-t-[1.5px] border-forest md:border-l-[1.5px] md:border-t-0" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-[clamp(4.5rem,8vw,7rem)] font-bold leading-[0.8] tracking-[-0.06em] text-forest transition-colors duration-300 group-hover:text-brass">
                  {s.n}
                </span>
                <span className="text-forest transition-colors duration-300 group-hover:text-cream">
                  <IconBadge>{stepIcons[i]}</IconBadge>
                </span>
              </div>
              <p className="label-mono mt-6 text-char/50 transition-colors duration-300 group-hover:text-cream/60">
                Step {s.n} &mdash; {s.short}
              </p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-forest transition-colors duration-300 group-hover:text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-char/75 transition-colors duration-300 group-hover:text-cream/85">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Routes: four levels in a row, one screen tall                       */
/* ------------------------------------------------------------------ */

const routeIcons: Record<string, React.ReactNode> = {
  foundation: <IconLayers className="h-5 w-5" />,
  hnd: <IconBriefcase className="h-5 w-5" />,
  topup: <IconBook className="h-5 w-5" />,
  masters: <IconCap className="h-5 w-5" />,
};

export function Routes() {
  return (
    <section aria-labelledby="routes-heading" className="py-12">
      <Container>
        <Kicker>Courses</Kicker>
        {/* One line: the lead words in the lighter green and a step larger. */}
        <h2 id="routes-heading" className="headline mt-3 text-[clamp(2.6rem,6.4vw,5.5rem)] md:whitespace-nowrap">
          <span className="text-mid">Four levels</span> <span className="text-[0.84em]">of study.</span>
        </h2>
        <p className="mt-4 max-w-[60ch] text-char/65">
          Entry without formal qualifications may be available on selected courses.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {routes.map((r, i) => (
            <li key={r.id} className="card card-hover group relative flex flex-col overflow-hidden p-6">
              <div className="flex items-center justify-between">
                <span className="icon-pop inline-flex h-11 w-11 items-center justify-center rounded-full bg-brass/12 text-brass group-hover:bg-brass group-hover:text-white">
                  {routeIcons[r.id]}
                </span>
                <span className="text-5xl font-bold leading-none tracking-[-0.06em] text-forest/15 transition-colors group-hover:text-brass">
                  0{i + 1}
                </span>
              </div>
              <p className="label-mono mt-5 text-char/50">Level 0{i + 1}</p>
              <h3 className="mt-1 text-xl font-bold leading-snug tracking-tight text-forest">{r.name}</h3>
              <p className="mb-4 mt-2 text-[15px] text-char/70">{r.what}</p>
              <p className="mt-auto flex gap-2 border-t-[1.5px] border-forest pt-4 text-sm text-char/70">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-deep" />
                {r.suits}
              </p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brass transition-transform duration-500 group-hover:scale-x-100"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cities grid (Courses page)                                          */
/* ------------------------------------------------------------------ */

export function CitiesGrid() {
  return (
    <section
      id="cities"
      aria-labelledby="cities-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-mist py-20 sm:py-28"
    >
      <div className="glow right-[-8%] top-10 h-[340px] w-[340px] bg-white" />
      <Container>
        <div className="text-center">
          <Kicker>Locations</Kicker>
          <Headline id="cities-heading" line1={`${cityCountWord} cities`} line2="across England." className="mt-3" />
          <p className="mx-auto mt-5 max-w-[52ch] text-char/70">
            We work with providers running courses in these cities. Availability varies by city and start date.
          </p>
        </div>
        <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {cities.map((c) => (
            <li
              key={c}
              className="glass lift flex cursor-default items-center gap-2.5 rounded-sm px-5 py-3 text-lg font-semibold tracking-tight text-forest"
            >
              <IconPin className="h-5 w-5 text-brass" />
              {c}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Plain facts: £0, how we're paid, independence                       */
/* ------------------------------------------------------------------ */

export function Facts() {
  return (
    <section aria-labelledby="facts-heading" className="py-20 sm:py-24">
      <Container>
        <div className="text-center">
          <Kicker>Plain answers</Kicker>
          <Headline id="facts-heading" line1="Is it legit?" line2="What does it cost?" className="mt-3" />
        </div>
        <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
          <div className="card card-hover group p-7">
            <p className="label-mono text-brass">A / Fees</p>
            <p className="mt-3 text-7xl font-bold leading-none tracking-[-0.06em] text-forest">{tuitionClaim.figure}</p>
            <p className="mt-4 font-semibold text-forest">{tuitionClaim.label}</p>
            <p className="mt-2 text-sm text-char/60">
              {tuitionClaim.condition} {tuitionClaim.source}.
            </p>
          </div>
          <div className="card card-hover group p-7">
            <p className="label-mono text-brass">B / Our service</p>
            <p className="mt-3 text-7xl font-bold leading-none tracking-[-0.06em] text-forest">Free</p>
            <p className="mt-4 font-semibold text-forest">To you, always</p>
            <p className="mt-2 text-sm text-char/60">{site.howWereFunded}</p>
          </div>
          <div className="card card-hover group p-7">
            <p className="label-mono text-brass">C / Status</p>
            <IconShield className="icon-pop mt-3 h-[4.5rem] w-[4.5rem] text-forest" />
            <p className="mt-4 font-semibold text-forest">Independent</p>
            <ul className="mt-2 space-y-1.5 text-sm text-char/60">
              {whatWeAreNot.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */

export function ClosingCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-forest py-20 text-cream sm:py-28">
      {/* Poster block: registration marks in the corners, giant type, a barcode. */}
      <span className="crosshair left-5 top-5 text-cream/50" aria-hidden="true" />
      <span className="crosshair right-5 top-5 text-cream/50" aria-hidden="true" />
      <span className="crosshair bottom-5 left-5 text-cream/50" aria-hidden="true" />
      <span className="crosshair bottom-5 right-5 text-cream/50" aria-hidden="true" />
      <Container>
        <div className="flex items-start justify-between gap-6">
          <p className="label-mono text-cream/60">Next step &mdash; Free call</p>
          <p className="label-mono hidden text-cream/40 sm:block">Sage / Edu / 001</p>
        </div>
        <h2 className="mt-8 max-w-[14ch] text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.055em]">
          Not sure what&rsquo;s next? <span className="text-brass">Talk it through.</span>
        </h2>
        <div className="mt-10 flex flex-col gap-6 border-t-[1.5px] border-cream/25 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-5">
            <Link href={bookHref} className="btn btn-brass border-cream px-8">
              Book a free call{" "}
              <span aria-hidden="true" className="arrow">
                →
              </span>
            </Link>
            <p className="text-sm text-cream/70">
              Or call{" "}
              <a href={site.phoneHref} className="link-slide font-semibold text-cream">
                {site.phone}
              </a>
            </p>
          </div>
          <Barcode className="h-14 w-auto text-cream/70" />
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useCallback, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { cities, cityCountWord, site } from "@/lib/site";

import imgWalking from "@/assets/photos/hero/next-step.jpg";
import imgMature from "@/assets/photos/hero/any-age.jpg";
import imgNotes from "@/assets/photos/hero/another-way-in.jpg";
import imgParent from "@/assets/photos/hero/around-your-life.jpg";
import imgCity from "@/assets/photos/hero/ten-cities.jpg";

/* The active slide's progress bar is a CSS animation and doubles as the
   timer: when it ends, the next slide shows. No buttons: the slides keep
   playing (also on hover), pause only for keyboard focus inside, and can be
   swiped on touch screens. */
const SLIDE_MS = 7000;

/** Bold, brass-marked key fact inside a slide's supporting line. */
function Hi({ children }: { children: React.ReactNode }) {
  return <strong className="hero-hi">{children}</strong>;
}

type Slide = {
  /** First word(s), in brass. */
  a: string;
  /** Second word(s), in white, directly underneath. */
  b: string;
  /** Short topic label shown at the top of the text card. */
  tag: string;
  /** Supporting line. Key facts go in <Hi> so they stand out. */
  sub: React.ReactNode;
  /** Where to go next for this topic. */
  link: { href: string; label: string };
  image: StaticImageData;
  alt: string;
  focus: string;
};

const slides: Slide[] = [
  {
    a: "Your next",
    b: "step.",
    tag: "Free guidance",
    link: { href: "/how-it-works", label: "How it works" },
    sub: (
      <>
        <Hi>Free, independent guidance</Hi> on what comes next in education.
      </>
    ),
    image: imgWalking,
    alt: "Friends raising their arms at sunset on a rooftop",
    focus: "50% 40%",
  },
  {
    a: "Any",
    b: "age.",
    tag: "Mature students",
    link: { href: "/who-we-help", label: "Who we help" },
    sub: (
      <>
        There&rsquo;s <Hi>no upper age limit</Hi>. Plenty of people start a degree in their{" "}
        <Hi>30s, 40s and beyond</Hi>.
      </>
    ),
    image: imgMature,
    alt: "A smiling graduate in her gown with her arms open wide",
    focus: "50% 30%",
  },
  {
    a: "Another",
    b: "way in.",
    tag: "Entry routes",
    link: { href: "/courses#course-list", label: "Browse courses" },
    sub: (
      <>
        <Hi>No A-levels?</Hi> Degrees with a <Hi>foundation year</Hi> are designed for exactly this.
      </>
    ),
    image: imgNotes,
    alt: "A student in headphones concentrating at his laptop",
    focus: "50% 35%",
  },
  {
    a: "Around",
    b: "your life.",
    tag: "Flexible study",
    link: { href: "/courses#patterns-heading", label: "Study patterns" },
    sub: (
      <>
        Some courses run on <Hi>evenings or set days</Hi>. We&rsquo;ll show you which.
      </>
    ),
    image: imgParent,
    alt: "A father working on his laptop while his son relaxes on the sofa",
    focus: "50% 40%",
  },
  {
    a: cityCountWord,
    b: "cities.",
    tag: "Locations",
    link: { href: "/courses#cities", label: "See all locations" },
    sub: (
      <>
        Courses with partner providers in <Hi>{cityCountWord.toLowerCase()} cities</Hi> across England.
        {/* Cities as quiet tags: easy to scan, and they don't compete with the highlight. */}
        <span className="mt-4 flex flex-wrap gap-1.5">
          {cities.map((c) => (
            <span key={c} className="rounded-full border border-white/35 bg-white/10 px-2.5 py-1 text-[13px] leading-none text-white/90">
              {c}
            </span>
          ))}
        </span>
      </>
    ),
    image: imgCity,
    alt: "The London skyline lit up at dusk",
    focus: "50% 55%",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const touchX = useRef<number | null>(null);

  const count = slides.length;
  const paused = focused;
  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section aria-roledescription="carousel" aria-label="Introducing Sage" className="relative px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className="relative isolate h-[min(82svh,760px)] min-h-[560px] overflow-hidden rounded-md border-[1.5px] border-forest bg-forest text-white"
        onFocus={(e) => {
          // Keyboard focus pauses (accessibility); mouse clicks on the arrows don't.
          if (e.target.matches(":focus-visible")) setFocused(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {/* Poster furniture: corner registration marks, a figure label and a
            vertical edge label. Decorative only. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
          <span className="crosshair left-4 top-4 text-white/60" />
          <span className="crosshair right-4 top-4 text-white/60" />
          <p className="label-mono vertical-label absolute right-5 top-14 whitespace-nowrap text-white/55">
            Independent guidance &mdash; Sage
          </p>
        </div>

        {/* Figure label, slide counter and progress line, top left. The
            progress line is also the autoplay timer, so it renders at every size. */}
        <div aria-hidden="true" className="pointer-events-none absolute left-5 top-4 z-10 flex items-center gap-3 sm:left-12">
          <p className="label-mono text-white/75">
            <span className="hidden sm:inline">Sage &mdash; Fig. 00 / </span>N&deg; {pad(index + 1)} / {pad(count)}
          </p>
          <span className="relative h-[2px] w-16 overflow-hidden bg-white/30 sm:w-24">
            <span
              key={`run-${index}`}
              className="slide-progress absolute inset-0 bg-brass"
              style={{ ["--slide-ms" as string]: `${SLIDE_MS}ms` }}
              data-run="true"
              data-paused={paused}
              onAnimationEnd={() => go(index + 1)}
            />
          </span>
        </div>

        <div aria-live={paused ? "polite" : "off"}>
          {slides.map((s, i) => {
            const active = i === index;
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.b}
                id={`hero-slide-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                data-active={active}
                inert={!active}
                className="hero-slide absolute inset-0"
              >
                <div className="absolute inset-0 -z-10 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    priority={i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    placeholder="blur"
                    sizes="100vw"
                    className="hero-media object-cover"
                    style={{ objectPosition: s.focus }}
                  />
                </div>
                {/* No flat wash: the photo shows at full strength. A dark fade sits
                    only behind the headline (top left) and the text card (bottom). */}
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_0%_0%,rgba(0,0,0,0.62),transparent_70%)]" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                {/* Two zones in opposite corners. The big headline sits in the top-left
                    corner of the frame; the small text sits on a clear glass card
                    tucked into the bottom-right corner, so the photo shows through
                    but the words stay readable. Same place on every slide. */}
                {/* Headline sized in container units so the longest line on any
                    slide ("Your next") runs the full width of its box. */}
                <div className="@container absolute left-6 right-6 top-14 sm:left-12 sm:right-auto sm:top-16 sm:w-[min(58%,700px)]">
                  <Heading className="whitespace-nowrap text-[length:min(22.6cqi,9.5rem)] font-semibold leading-[0.92] [text-shadow:0_2px_30px_rgba(0,0,0,0.45)]">
                    <span className="hero-word-a block tracking-[-0.045em] text-brass">{s.a}</span>
                    <span className="hero-word-b block tracking-[-0.045em] text-white">{s.b}</span>
                  </Heading>
                </div>

                <div className="hero-panel absolute inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-8 sm:right-8 sm:w-[min(440px,46%)]">
                  <div className="hero-glass rounded-md p-5 text-white sm:p-7">
                    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                      <span aria-hidden="true" className="h-px w-8 bg-brass" />
                      {s.tag}
                    </p>
                    <p className="mt-3 text-[17px] leading-relaxed text-white/90 sm:text-lg sm:leading-relaxed">{s.sub}</p>
                    <Link
                      href={s.link.href}
                      className="group/link mt-4 hidden items-center gap-1.5 text-sm font-medium text-white hover:text-brass sm:inline-flex"
                    >
                      <span className="link-slide">{s.link.label}</span>
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Strip under the card, as in the reference: handle left, scroll cue right. */}
      <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-6 px-3 py-5 sm:justify-between text-sm text-char/60 sm:px-8">
        <p className="hidden sm:block">{site.social}</p>
        <a href="#discover" className="inline-flex items-center gap-2 uppercase tracking-[0.14em] hover:text-forest">
          Scroll to learn more
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Container } from "./ui";
import { FloatingBars, Headline, Kicker } from "./sections";
import { myths, profiles } from "@/lib/site";
import { bookHref } from "@/lib/nav";

import imgCollege from "@/assets/photos/people/college-leavers.jpg";
import imgCareer from "@/assets/photos/people/career-changers.jpg";
import imgLondon from "@/assets/photos/people/new-to-uk.jpg";
import imgFamily from "@/assets/photos/people/parents-carers.jpg";
import imgReturning from "@/assets/photos/people/returning.jpg";

/* ------------------------------------------------------------------ */
/* Who we help: horizontal photo carousel (scroll-snap)                 */
/* ------------------------------------------------------------------ */

/* One photo per profile. Sources are 2000px wide: the cards crop landscape
   photos to portrait, so the visible slice needs the extra pixels to stay sharp. */
const photos: Record<(typeof profiles)[number]["slug"], [StaticImageData, string, string]> = {
  "college-leavers": [imgCollege, "Friends laughing together over laptops in a cafe", "50% 40%"],
  "career-changers": [imgCareer, "A man carrying a box of his things into a new office", "50% 35%"],
  "new-to-uk": [imgLondon, "People walking along a London road beside a red double-decker bus", "50% 50%"],
  "parents-carers": [imgFamily, "A mother and daughter hugging and smiling", "45% 35%"],
  returning: [imgReturning, "An older woman on the phone at her laptop, surrounded by flowers", "40% 40%"],
};

const PEOPLE_MS = 6000;

/* Shared look for every card in the set. Fixed height (not an aspect ratio)
   so a set of three still fits one screen on a laptop. */
const cardFrame =
  "group relative flex h-[clamp(22rem,52svh,30rem)] flex-col justify-end overflow-hidden rounded-md border-[1.5px] border-forest transition-[transform,box-shadow] duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[7px_7px_0_var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass";

/** Cards per set: three on large screens, two on tablets, one on phones. */
function usePerSet() {
  const [per, setPer] = useState(3);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const md = window.matchMedia("(min-width: 768px)");
    const update = () => setPer(lg.matches ? 3 : md.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    md.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      md.removeEventListener("change", update);
    };
  }, []);
  return per;
}

export function PeopleCarousel() {
  const per = usePerSet();
  const total = profiles.length + 1; // five people, plus the "not sure" card
  const sets = Math.ceil(total / per);
  const [set, setSet] = useState(0);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);

  const current = Math.min(set, sets - 1);
  const go = (n: number) => setSet(((n % sets) + sets) % sets);
  // The timer (the brass bar) only runs while the section is on screen and
  // nobody is pointing at or tabbing through the cards.
  const paused = hover || focused || !onScreen;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const delay = (i: number) => ({ ["--d" as string]: `${(i % per) * 110}ms` });

  return (
    <section ref={root} aria-labelledby="people-heading" className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Who we help</Kicker>
            <Headline id="people-heading" line1="Everyone starts" line2="somewhere different." className="mt-3" />
          </div>

          {/* Set counter and timer bars. The bar fills while a set is shown;
              each bar is also a button that jumps straight to that set. */}
          <div className="flex items-center gap-4 md:pb-3">
            <p className="label-mono tabular-nums text-char/55" aria-hidden="true">
              <span className="text-forest">{pad(current + 1)}</span> / {pad(sets)}
            </p>
            <div className="flex gap-1.5">
              {Array.from({ length: sets }, (_, k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => go(k)}
                  aria-label={`Show set ${k + 1} of ${sets}`}
                  aria-current={k === current}
                  className="group/bar py-3"
                >
                  <span className="relative block h-[3px] w-10 overflow-hidden bg-forest/15 transition-colors group-hover/bar:bg-forest/35 sm:w-14">
                    {k < current && <span className="absolute inset-0 bg-forest" />}
                    {k === current && (
                      <span
                        key={`run-${current}-${per}`}
                        className="slide-progress absolute inset-0 bg-brass"
                        style={{ ["--slide-ms" as string]: `${PEOPLE_MS}ms` }}
                        data-run="true"
                        data-paused={paused}
                        onAnimationEnd={() => go(current + 1)}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul
          aria-label="People we help"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocused(false)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
          className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {profiles.map((p, i) => {
            const [src, alt, focus] = photos[p.slug];
            return (
              <li key={p.slug} hidden={Math.floor(i / per) !== current} className="people-in" style={delay(i)}>
                {/* The whole card opens this person's section on the Who we help page. */}
                <Link href={`/who-we-help#${p.slug}`} className={cardFrame}>
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    placeholder="blur"
                    quality={85}
                    /* Landscape photos cropped to a near-square card render wider
                       than the card itself, so ask for the extra width. */
                    sizes="(max-width: 767px) 150vw, 720px"
                    className="photo-pop object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: focus }}
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent" />
                  <div className="relative p-6 text-white">
                    <p className="label-mono text-white/75">{p.detail}</p>
                    <h3 className="mt-1 text-3xl font-bold leading-none tracking-[-0.04em]">{p.who}</h3>
                    <p className="mt-2 font-serif text-[15px] italic text-white/85">&ldquo;{p.quote}&rdquo;</p>
                    <p className="glass mt-4 rounded-sm px-4 py-2 text-sm font-medium text-forest shadow-[4px_4px_0_var(--brass)]">
                      {p.weSay}
                    </p>
                    <p className="label-mono mt-4 flex items-center gap-2 text-white/80">
                      <span className="link-slide">How we help</span>
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}

          {/* Last card, for anyone who doesn't see themselves above. It also
              makes six, so the sets divide evenly (3 + 3, or 2 + 2 + 2). */}
          <li hidden={Math.floor(profiles.length / per) !== current} className="people-in" style={delay(profiles.length)}>
            <Link href={bookHref} className={`${cardFrame} bg-forest`}>
              <FloatingBars className="right-7 top-7 h-24 w-[3.8rem]" />
              <div className="relative p-6 text-white">
                <p className="label-mono text-brass">Somewhere else?</p>
                <h3 className="mt-2 text-[2.6rem] font-bold leading-[0.95] tracking-[-0.045em]">
                  Not sure where <span className="text-brass">you fit?</span>
                </h3>
                <p className="mt-4 max-w-[32ch] text-[15px] leading-relaxed text-white/80">
                  Tell us where you are now. We&rsquo;ll talk you through the routes that make sense, on a free call.
                </p>
                <span className="btn btn-brass mt-6 w-full">
                  Book a free call
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Myths: quote-style slider                                           */
/* ------------------------------------------------------------------ */

const MYTH_MS = 6500;

export function MythSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = myths.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const m = myths[i];

  return (
    <section aria-labelledby="myths-heading" className="relative isolate overflow-hidden bg-forest py-16 text-white sm:py-24">
      {/* Soft moving colour behind the panel */}
      <div aria-hidden="true" className="myth-orb left-[-10%] top-[-20%] h-[460px] w-[460px] bg-mid/50" />
      <div aria-hidden="true" className="myth-orb myth-orb-2 bottom-[-25%] right-[-8%] h-[420px] w-[420px] bg-brass/30" />

      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: heading and the four questions as tabs */}
        <div className="lg:col-span-5">
          <Kicker light>Honest answers</Kicker>
          <Headline id="myths-heading" line1="What people worry about" line2="before they call." size="md" className="headline-light mt-3" />

          <ul className="mt-8 space-y-1.5" aria-label="Common worries">
            {myths.map((x, k) => {
              const on = k === i;
              return (
                <li key={x.myth}>
                  <button
                    type="button"
                    onClick={() => setI(k)}
                    aria-pressed={on}
                    className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl px-5 py-3.5 text-left transition-[background-color,transform] duration-300 ${
                      on ? "bg-white/12" : "hover:translate-x-1.5 hover:bg-white/6"
                    }`}
                  >
                    <span className={`text-sm tabular-nums transition-colors ${on ? "text-brass" : "text-white/40 group-hover:text-white/70"}`}>
                      0{k + 1}
                    </span>
                    <span className={`flex-1 text-lg transition-colors ${on ? "text-white" : "text-white/65 group-hover:text-white"}`}>
                      {x.myth}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`transition-[opacity,transform] duration-300 ${on ? "translate-x-0 text-brass opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`}
                    >
                      →
                    </span>
                    {/* Progress bar on the active tab doubles as the autoplay timer */}
                    {on && (
                      <span aria-hidden="true" className="absolute inset-x-5 bottom-1 h-[2px] overflow-hidden rounded-full bg-white/10">
                        <span
                          key={`p-${i}`}
                          className="slide-progress absolute inset-0 bg-brass"
                          data-run="true"
                          data-paused={paused}
                          style={{ ["--slide-ms" as string]: `${MYTH_MS}ms` }}
                          onAnimationEnd={() => go(1)}
                        />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: the answer card */}
        <div className="lg:col-span-7">
          <figure
            className="myth-card relative overflow-hidden rounded-md border-[1.5px] border-white/30 bg-white/[0.06] p-8 transition-[border-color,background-color,box-shadow,transform] duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:border-brass hover:shadow-[8px_8px_0_var(--brass)] sm:p-12"
            aria-live="polite"
            onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-10 font-serif text-[16rem] leading-none text-brass/20">
              &rdquo;
            </span>
            <div key={i} className="relative">
              <p className="myth-in label-mono text-brass">They ask</p>
              <blockquote className="myth-in [--d:80ms]">
                <p className="mt-3 text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.045em]">&ldquo;{m.myth}&rdquo;</p>
              </blockquote>
              <p className="myth-in label-mono mt-8 text-white/50 [--d:200ms]">We say</p>
              <figcaption className="myth-in mt-2 max-w-[46ch] text-xl leading-relaxed text-white/90 [--d:280ms]">{m.fact}</figcaption>
            </div>

            <div className="relative mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
              <p className="text-sm tabular-nums text-white/50">
                <span className="text-white">0{i + 1}</span> / 0{n}
              </p>
              <div className="flex gap-2">
                <DarkArrow dir="prev" label="Previous question" onClick={() => go(-1)} />
                <DarkArrow dir="next" label="Next question" onClick={() => go(1)} />
              </div>
            </div>
          </figure>
        </div>
      </Container>
    </section>
  );
}

function DarkArrow({ dir, onClick, label }: { dir: "prev" | "next"; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-sm border-2 border-white/40 text-white transition-[background-color,color,border-color,transform] duration-300 hover:scale-110 hover:border-brass hover:bg-brass hover:text-forest active:scale-95"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

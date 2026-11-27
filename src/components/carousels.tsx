"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Container } from "./ui";
import { Headline, Kicker } from "./sections";
import { audiences, myths } from "@/lib/site";

import imgCollege from "@/assets/photos/people/college-leavers.jpg";
import imgCareer from "@/assets/photos/people/career-changers.jpg";
import imgLondon from "@/assets/photos/people/new-to-uk.jpg";
import imgFamily from "@/assets/photos/people/parents-carers.jpg";
import imgReturning from "@/assets/photos/people/returning.jpg";

function Arrow({ dir, onClick, label }: { dir: "prev" | "next"; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border-2 border-forest bg-white text-forest transition-[background-color,color,transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-forest hover:text-white hover:shadow-[3px_3px_0_var(--brass)]"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Who we help: horizontal photo carousel (scroll-snap)                 */
/* ------------------------------------------------------------------ */

const people: { who: string; detail: string; quote: string; weSay: string; src: StaticImageData; alt: string; focus: string }[] = [
  ...audiences.map((a) => {
    const photo: Record<string, [StaticImageData, string, string]> = {
      "College leavers": [imgCollege, "Friends laughing together over laptops in a cafe", "50% 40%"],
      "Career changers": [imgCareer, "A man carrying a box of his things into a new office", "50% 35%"],
      "New to the UK": [imgLondon, "People walking along a London road beside a red double-decker bus", "50% 50%"],
      "Parents & carers": [imgFamily, "A mother and daughter hugging and smiling", "45% 35%"],
    };
    const [src, alt, focus] = photo[a.who];
    return { who: a.who, detail: a.detail, quote: a.quote, weSay: a.weSay, src, alt, focus };
  }),
  {
    who: "Returning to education",
    detail: "30s, 40s and beyond",
    quote: "Is it too late for me?",
    weSay: "There's no upper age limit.",
    src: imgReturning,
    alt: "An older woman on the phone at her laptop, surrounded by flowers",
    focus: "40% 40%",
  },
];

export function PeopleCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="people-heading" className="overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Who we help</Kicker>
            <Headline id="people-heading" line1="Everyone starts" line2="somewhere different." className="mt-3" />
          </div>
          <div className="flex gap-2">
            <Arrow dir="prev" label="Previous" onClick={() => scroll(-1)} />
            <Arrow dir="next" label="Next" onClick={() => scroll(1)} />
          </div>
        </div>
      </Container>

      <ul
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:px-8 xl:px-[max(2rem,calc((100vw-1200px)/2+2rem))] [&::-webkit-scrollbar]:hidden"
        aria-label="People we help"
      >
        {people.map((p) => (
          <li key={p.who} className="group relative aspect-[3/4] w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-md border-[1.5px] border-forest">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              placeholder="blur"
              sizes="340px"
              className="photo-pop object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: p.focus }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="label-mono text-white/75">{p.detail}</p>
              <h3 className="mt-1 text-3xl font-bold leading-none tracking-[-0.04em]">{p.who}</h3>
              <p className="mt-2 font-serif text-[15px] italic text-white/85">&ldquo;{p.quote}&rdquo;</p>
              <p className="glass mt-4 rounded-sm px-4 py-2 text-sm font-medium text-forest shadow-[4px_4px_0_var(--brass)]">{p.weSay}</p>
            </div>
          </li>
        ))}
      </ul>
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

"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";
import { Headline, Kicker } from "./sections";
import { IconPin } from "./icons";
import { courseCities, courses, entryNote, levels, splitTitle, subjects, type LevelId } from "@/lib/courses";
import { coursePhoto } from "@/lib/courseImages";
import { bookHref } from "@/lib/nav";

const selectCls =
  "h-11 w-full appearance-none rounded-full border border-line bg-white pl-4 pr-10 text-sm text-char focus:border-deep focus:outline-none focus:ring-2 focus:ring-deep/20";

export function CourseFinder() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<LevelId | "all">("all");
  const [city, setCity] = useState("all");
  const [subject, setSubject] = useState("all");

  // Links from the home page can preselect a subject or a search, e.g.
  // /courses?subject=Health%20and%20social%20care#course-list
  // Read after hydration (not in initial state) so server and client HTML match.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const p = new URLSearchParams(window.location.search);
      const s = p.get("subject");
      const q = p.get("q");
      if (s && (subjects as readonly string[]).includes(s)) setSubject(s);
      if (q) setQuery(q);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter(
      (c) =>
        (level === "all" || c.level === level) &&
        (city === "all" || (city === "Online" ? c.online : c.cities.includes(city))) &&
        (subject === "all" || c.subject === subject) &&
        (!q || c.title.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q)),
    );
  }, [query, level, city, subject]);

  const groups = levels
    .map((l) => ({ ...l, items: filtered.filter((c) => c.level === l.id) }))
    .filter((g) => g.items.length > 0);

  const reset = () => {
    setQuery("");
    setLevel("all");
    setCity("all");
    setSubject("all");
  };
  const filtersOn = query || level !== "all" || city !== "all" || subject !== "all";

  return (
    <section id="course-list" aria-labelledby="finder-heading" className="relative isolate scroll-mt-24 py-20 sm:py-24">
      <div className="glow left-[-8%] top-24 h-[380px] w-[380px] bg-pale" />
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Course listing</Kicker>
            <Headline id="finder-heading" line1={`${courses.length} courses,`} line2={`${courseCities.length} cities.`} className="mt-3" />
          </div>
          <p className="max-w-[46ch] text-char/65">
            Courses with the providers we work with. Filter by level, city or subject, then ask us about any of them.
          </p>
        </div>

        {/* Ruler scale with spec labels, as on a data sheet. */}
        <div className="mt-8" aria-hidden="true">
          <div className="ruler" />
          <div className="label-mono mt-2 flex justify-between text-char/45">
            <span>0</span>
            <span>Fig. 03 / Course index</span>
            <span>{courses.length}</span>
          </div>
        </div>

        {/* Filters */}
        <div className="glass mt-10 rounded-3xl p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
            <label className="relative block">
              <span className="sr-only">Search courses</span>
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-char/45" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search, e.g. psychology, computing, law"
                className="h-11 w-full rounded-full border border-line bg-white pl-11 pr-4 text-sm text-char placeholder:text-char/45 focus:border-deep focus:outline-none focus:ring-2 focus:ring-deep/20"
              />
            </label>
            <label className="relative block">
              <span className="sr-only">City</span>
              <select value={city} onChange={(e) => setCity(e.target.value)} className={selectCls}>
                <option value="all">All cities</option>
                {courseCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="Online">Online</option>
              </select>
              <Chevron />
            </label>
            <label className="relative block">
              <span className="sr-only">Subject</span>
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className={selectCls}>
                <option value="all">All subjects</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <Chevron />
            </label>
          </div>

          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Level">
            {[{ id: "all" as const, short: "All levels" }, ...levels].map((l) => {
              const on = level === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setLevel(l.id)}
                  className={`min-h-9 rounded-full px-4 text-sm transition-colors ${
                    on ? "bg-deep text-white" : "border border-line bg-white text-char/75 hover:border-deep hover:text-forest"
                  }`}
                >
                  {l.short}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-sm text-char/60" aria-live="polite">
          Showing {filtered.length} of {courses.length} courses
          {filtersOn && (
            <>
              {" · "}
              <button type="button" onClick={reset} className="font-medium text-deep underline underline-offset-4 hover:text-forest">
                Clear filters
              </button>
            </>
          )}
        </p>

        {/* Results */}
        {groups.length === 0 ? (
          <div className="card mt-6 p-10 text-center">
            <p className="text-lg text-forest">No courses match those filters.</p>
            <p className="mt-1 text-char/65">Try another city or subject, or ask us. We may know of other options.</p>
            <div className="mt-6 flex justify-center gap-3">
              <button type="button" onClick={reset} className="btn btn-pill-outline">
                Clear filters
              </button>
              <Link href={bookHref} className="btn btn-deep">
                Ask us
              </Link>
            </div>
          </div>
        ) : (
          // data-reveal="skip": let each card animate in on its own, not the whole list at once.
          <div className="mt-6 space-y-14" data-reveal="skip">
            {groups.map((g) => (
              <div key={g.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                  <h3 className="text-2xl font-light text-forest">
                    {g.label} <span className="text-char/40">({g.items.length})</span>
                  </h3>
                  <p className="text-sm text-char/60">{g.blurb}</p>
                </div>
                <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((c) => {
                    const { award, name } = splitTitle(c.title);
                    const photo = coursePhoto(c);
                    return (
                      <li key={c.id} className="card card-hover group flex flex-col overflow-hidden">
                        <div className="relative aspect-[16/10] overflow-hidden bg-mist">
                          <Image
                            src={photo.src}
                            alt=""
                            fill
                            placeholder="blur"
                            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                            className="zoom-img object-cover"
                            style={{ objectPosition: photo.focus }}
                          />
                          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                            {award && (
                              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-forest backdrop-blur">
                                {award}
                              </span>
                            )}
                            {c.isNew && (
                              <span className="rounded-full bg-brass px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-forest">
                                New
                              </span>
                            )}
                            {c.online && (
                              <span className="rounded-full bg-deep/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur">
                                Online, part-time
                              </span>
                            )}
                          </div>
                          <p className="absolute bottom-3 left-4 text-xs font-medium text-white/90">{c.subject}</p>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <h4 className="text-lg font-normal leading-snug text-forest transition-colors group-hover:text-mid">{name}</h4>
                          <p className="mt-3 flex items-start gap-1.5 text-sm text-char/70">
                            <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                            <span>
                              {c.cities.length ? c.cities.join(" · ") : "Online"}
                              {c.cities.length > 0 && c.online ? " · Online" : ""}
                            </span>
                          </p>
                          <Link
                            href={bookHref}
                            className="mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-medium text-deep hover:text-forest"
                            aria-label={`Ask about ${c.title}`}
                          >
                            <span className="link-slide">Ask about this</span>
                            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                              →
                            </span>
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}

        <p className="mt-12 rounded-2xl bg-mist p-5 text-sm text-char/70">{entryNote}</p>
      </Container>
    </section>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-char/50" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

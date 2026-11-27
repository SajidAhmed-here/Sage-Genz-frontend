import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui";
import { Headline, Kicker } from "./sections";
import { courses, levels, splitTitle, type Course, type Subject } from "@/lib/courses";
import { featuredPhotos } from "@/lib/courseImages";

/* Home page: the two subjects most people ask about, with a few example
   courses each, then one big button into the full course finder. */

const featured: { subject: Subject; title: string; blurb: string; picks: string[] }[] = [
  {
    subject: "Health and social care",
    title: "Healthcare",
    blurb: "Care, health management and public health, from foundation year to top-up.",
    picks: [
      "BSc (Hons) Health and Social Care with Foundation Year",
      "HND in Healthcare Practice (Healthcare Management)",
      "BSc (Hons) Health and Care Management (Top-Up)",
      "Public Health",
    ],
  },
  {
    subject: "Business and management",
    title: "Business and management",
    blurb: "Management, enterprise and strategy, from HND right through to master's.",
    picks: [
      "BA (Hons) Business Management with Foundation Year",
      "BA (Hons) Global Business and Entrepreneurship with Foundation Year",
      "HND in Business",
      "MSc Strategic Business Management",
    ],
  },
];

const levelShort = Object.fromEntries(levels.map((l) => [l.id, l.short])) as Record<Course["level"], string>;
const finderHref = (params: Record<string, string>) => `/courses?${new URLSearchParams(params)}#course-list`;

export function PopularCourses() {
  return (
    <section aria-labelledby="popular-heading" className="relative isolate overflow-hidden bg-cream py-16 sm:py-20">
      <div className="glow right-[-8%] top-10 h-[360px] w-[360px] bg-brass/20" />
      {/* One screen tall: intro and the big button on the left, two tiles on the right. */}
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-4">
          <Kicker>Most asked about</Kicker>
          <Headline
            id="popular-heading"
            line1="Our most"
            line2={
              <>
                popular
                <br />
                courses.
              </>
            }
            size="md"
            className="mt-3"
          />
          <p className="mt-5 max-w-[38ch] text-char/65">
            Healthcare and business are the courses people ask us about most. Here are a few of them.
          </p>
          <Link href="/courses#course-list" className="btn btn-deep mt-8 min-h-16 gap-3 whitespace-nowrap px-8 text-base">
            Find the right course for you
            <span aria-hidden="true" className="arrow">→</span>
          </Link>
          <p className="mt-3 text-sm text-char/55">Browse all {courses.length} courses by level, city or subject.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {featured.map((f) => {
            const list = f.picks
              .map((t) => courses.find((c) => c.title === t))
              .filter((c): c is Course => Boolean(c));
            const total = courses.filter((c) => c.subject === f.subject).length;
            const photo = featuredPhotos[f.subject]!;
            return (
              <article
                key={f.subject}
                className="group flex flex-col overflow-hidden rounded-md border-[1.5px] border-forest bg-white transition-[box-shadow,transform] duration-200 hover:-translate-x-1.5 hover:-translate-y-1.5 hover:shadow-[7px_7px_0_var(--forest)]"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="zoom-img object-cover"
                    style={{ objectPosition: photo.focus }}
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent" />
                  <span className="label-mono absolute left-4 top-4 rounded-sm border-[1.5px] border-forest bg-cream px-2.5 py-1 text-forest">
                    {total} courses
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="text-3xl font-bold leading-[0.95] tracking-[-0.045em]">{f.title}</h3>
                    <p className="mt-1 line-clamp-1 text-[13px] text-white/85">{f.blurb}</p>
                  </div>
                </div>

                <ul className="flex-1 divide-y divide-line px-2 py-1.5">
                  {list.map((c) => {
                    const { award, name: full } = splitTitle(c.title);
                    // The level is shown above, so drop it from the name to keep rows short.
                    const name = full.replace(/\s+with (Integrated )?Foundation( Year)?$/i, "").replace(/\s*\(Top-Up\)$/i, "");
                    const level = levelShort[c.level];
                    const meta = award && award !== level ? `${award} · ${level}` : level;
                    return (
                      <li key={c.id}>
                        <Link
                          href={finderHref({ q: name })}
                          title={c.title}
                          className="group/row flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-mist"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block text-[11px] font-semibold tracking-wide text-mid">
                              {meta}
                              {c.isNew && <span className="ml-2 text-brass">New</span>}
                            </span>
                            <span className="block truncate text-[15px] text-forest">{name}</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-char/30 transition-[transform,color] duration-300 group-hover/row:translate-x-1 group-hover/row:text-brass"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-line px-5 py-3.5">
                  <Link href={finderHref({ subject: f.subject })} className="link-slide text-sm font-medium text-deep hover:text-forest">
                    See all {total} {f.title.toLowerCase()} courses
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

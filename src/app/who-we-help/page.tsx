import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Headline, Kicker } from "@/components/sections";
import { MythSlider } from "@/components/carousels";
import { Container } from "@/components/ui";
import { IconCheck } from "@/components/icons";
import { profiles, site } from "@/lib/site";
import { bookHref } from "@/lib/nav";
import img from "@/assets/photos/pages/who-banner.jpg";

export const metadata: Metadata = {
  title: "Who we help | Sage Education Consultancy",
  description:
    "College leavers, career changers, people new to the UK, parents and carers, and anyone returning to education. Free, independent guidance on the next step in education.",
  alternates: { canonical: "/who-we-help" },
};

export default function Page() {
  return (
    <PageShell
      crumb="Who we help"
      line1="Who we"
      line2="help."
      intro="Five very different starting points. One first step: a free, 15-minute chat about what's next."
      image={img}
      imageAlt="A group of friends taking a selfie on a rooftop"
      focus="50% 40%"
    >
      {/* One numbered strip per starting point. Each has an anchor, so the
          home page's "Everyone starts somewhere different" cards land here.
          No photos: those live on the home page only, so nothing repeats. */}
      <section aria-labelledby="help-heading" className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Kicker>Starting points</Kicker>
              <Headline id="help-heading" line1="Find where" line2="you're starting." className="mt-3" />
            </div>
            <nav aria-label="Jump to a starting point" className="flex flex-wrap gap-2 md:max-w-[34rem] md:justify-end">
              {profiles.map((p) => (
                <a
                  key={p.slug}
                  href={`#${p.slug}`}
                  className="rounded-sm border-[1.5px] border-forest bg-white px-3 py-1.5 text-sm font-medium text-forest transition-[background-color,color,transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-forest hover:text-white hover:shadow-[3px_3px_0_var(--brass)]"
                >
                  {p.who}
                </a>
              ))}
            </nav>
          </div>

          <ol className="mt-12 border-t-[1.5px] border-forest">
            {profiles.map((p, i) => (
              <li
                key={p.slug}
                id={p.slug}
                className="profile-row group relative grid scroll-mt-28 gap-6 border-b-[1.5px] border-forest py-10 transition-colors duration-300 hover:bg-white md:grid-cols-12 md:gap-8 md:px-6"
              >
                {/* Brass edge that grows on hover, and flashes when you land here. */}
                <span
                  aria-hidden="true"
                  className="profile-edge absolute inset-y-0 left-0 w-[4px] origin-top scale-y-0 bg-brass transition-transform duration-500 group-hover:scale-y-100"
                />
                <div className="md:col-span-5">
                  <div className="flex items-baseline gap-4">
                    <span className="text-6xl font-bold leading-none tracking-[-0.06em] text-forest/15 transition-colors duration-300 group-hover:text-brass">
                      0{i + 1}
                    </span>
                    <p className="label-mono text-char/55">{p.detail}</p>
                  </div>
                  <h3 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[0.95] tracking-[-0.045em] text-forest">
                    {p.who}
                  </h3>
                  <p className="mt-3 font-serif text-lg italic text-char/75">&ldquo;{p.quote}&rdquo;</p>
                  <p className="mt-5 inline-block rounded-sm border-[1.5px] border-forest bg-cream px-4 py-2 text-sm font-semibold text-forest shadow-[4px_4px_0_var(--brass)]">
                    We say: {p.weSay}
                  </p>
                </div>

                <div className="md:col-span-7 md:pl-8 md:border-l-[1.5px] md:border-forest">
                  <p className="label-mono text-brass">What we help with</p>
                  <ul className="mt-4 space-y-3">
                    {p.helpWith.map((h) => (
                      <li key={h} className="flex gap-3 text-char/85">
                        <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  {p.slug === "parents-carers" && (
                    <p className="mt-5 rounded-sm border-[1.5px] border-forest/20 bg-mist p-4 text-sm text-char/75">
                      {site.howWereFunded}
                    </p>
                  )}
                  <Link href={bookHref} className="btn btn-outline mt-6">
                    Book a free call <span aria-hidden="true" className="arrow">→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <MythSlider />
    </PageShell>
  );
}

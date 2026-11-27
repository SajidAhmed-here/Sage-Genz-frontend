import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ClosingCTA } from "./sections";

/**
 * Wrapper for every route except home: an inset rounded photo banner with a
 * two-tone title (same language as the home hero), the content, then the
 * closing call to action.
 */
export function PageShell({
  crumb,
  line1,
  line2,
  intro,
  image,
  imageAlt,
  focus,
  children,
}: {
  crumb: string;
  line1: string;
  line2: string;
  intro?: string;
  image: StaticImageData;
  imageAlt: string;
  focus?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <section className="px-3 pt-3 sm:px-5 sm:pt-4">
          <div className="relative isolate overflow-hidden rounded-md border-[1.5px] border-forest bg-forest text-white">
            <span className="crosshair right-4 top-4 hidden text-white/60 sm:block" aria-hidden="true" />
            <p aria-hidden="true" className="label-mono vertical-label absolute bottom-6 right-5 hidden text-white/55 sm:block">
              Sage &mdash; {crumb}
            </p>
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              placeholder="blur"
              sizes="100vw"
              className="photo-pop -z-10 object-cover"
              style={{ objectPosition: focus }}
            />
            {/* Dark fade only behind the title; the rest of the photo stays vivid. */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
            <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-12 sm:py-24">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-sm text-white/75">
                  <li>
                    <Link href="/" className="hover:text-white">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-white">
                    {crumb}
                  </li>
                </ol>
              </nav>
              <h1 className="mt-6 text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.055em] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]">
                <span className="rise-in block text-brass" style={{ ["--d" as string]: "100ms" }}>
                  {line1}
                </span>
                <span className="rise-in block" style={{ ["--d" as string]: "250ms" }}>
                  {line2}
                </span>
              </h1>
              {intro && (
                <p className="rise-in mt-6 max-w-[52ch] text-lg text-white/90" style={{ ["--d" as string]: "400ms" }}>
                  {intro}
                </p>
              )}
            </div>
          </div>
        </section>

        {children}

        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}

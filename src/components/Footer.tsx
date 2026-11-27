import Link from "next/link";
import { Logo } from "./Logo";
import { navItems, bookHref } from "@/lib/nav";
import { cities, site } from "@/lib/site";
import { IconMail, IconPhone } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-deep text-white">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-8 sm:px-8">
        <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* One block, one width: the logo sets it, and the text (justified)
              and the button run exactly edge to edge with it. */}
          <div className="lg:col-span-3">
            <div className="w-fit">
              <Logo variant="light" size="lg" />
              <p className="mt-6 w-0 min-w-full hyphens-auto text-justify text-[15px] leading-relaxed text-white/75">
                {site.oneLiner}
              </p>
              <Link href={bookHref} className="btn btn-brass mt-6 w-full">
                Book a free call
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="label-mono text-brass">01 / Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-slide text-white/85 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="label-mono text-brass">02 / Cities</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {cities.map((c) => (
                <li key={c} className="text-white/85">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="label-mono text-brass">03 / Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={site.phoneHref} className="group flex items-center gap-3 text-white/90 hover:text-white">
                  <IconPhone className="icon-pop h-5 w-5 text-brass" />
                  <span className="link-slide">{site.phone}</span>
                </a>
              </li>
              <li>
                {/* Kept on one line: an email address should never break mid-word. */}
                <a href={`mailto:${site.email}`} className="group flex items-center gap-3 whitespace-nowrap text-white/90 hover:text-white">
                  <IconMail className="icon-pop h-5 w-5 shrink-0 text-brass" />
                  <span className="link-slide">{site.email}</span>
                </a>
              </li>
              <li className="pl-8 text-white/70">{site.social}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t-[1.5px] border-white/25 pt-8 text-sm text-white/60 md:flex-row md:items-start md:justify-between">
          <p className="max-w-[72ch]">{site.disclaimer}</p>
          <p className="label-mono shrink-0">© {year} Sage Education Consultancy</p>
        </div>
      </div>
      {/* Giant wordmark, cropped by the bottom edge like a poster. */}
      <div aria-hidden="true" className="overflow-hidden">
        <p className="-mb-[0.22em] select-none px-3 text-center text-[clamp(6rem,27vw,24rem)] font-bold leading-[0.8] tracking-[-0.07em] text-white/[0.07]">
          Sage.
        </p>
      </div>
    </footer>
  );
}

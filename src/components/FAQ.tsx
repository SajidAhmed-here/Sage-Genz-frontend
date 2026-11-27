"use client";

import { useState } from "react";
import { Container, TextLink } from "./ui";
import { Headline, Kicker } from "./sections";
import { faqs as allFaqs } from "@/lib/faqs";

export function FAQ({
  limit,
  heading = true,
}: {
  /** Show only the first N questions (home page). */
  limit?: number;
  heading?: boolean;
}) {
  const items = limit ? allFaqs.slice(0, limit) : allFaqs;
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section aria-labelledby={heading ? "faq-heading" : undefined} className="bg-white py-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        {heading && (
          <div className="lg:col-span-4">
            <Kicker>FAQ</Kicker>
            <Headline id="faq-heading" line1="Questions" line2="people ask us." size="md" className="mt-3" />
            <p className="mt-5 text-char/65">Including the awkward ones about money and guarantees.</p>
            {limit && (
              <div className="mt-6">
                <TextLink href="/faq">See all questions</TextLink>
              </div>
            )}
          </div>
        )}

        <div className={heading ? "lg:col-span-8" : "mx-auto w-full max-w-3xl lg:col-span-12"}>
          <ul className="space-y-3">
            {items.map((item) => {
              const isOpen = open === item.id;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  className={`scroll-mt-28 rounded-sm border-[1.5px] border-forest transition-[background-color,transform,box-shadow] duration-200 ${
                    isOpen
                      ? "bg-mist shadow-[5px_5px_0_var(--forest)]"
                      : "bg-white hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[5px_5px_0_var(--brass)]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                      className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-[17px] font-semibold text-forest transition-colors group-hover:text-mid">{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm transition-[background-color,color,transform] duration-300 ${
                          isOpen ? "rotate-180 bg-deep text-white" : "bg-mist text-deep group-hover:rotate-90 group-hover:bg-deep group-hover:text-white"
                        }`}
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                          <path d="M5 12h14" />
                          {!isOpen && <path d="M12 5v14" />}
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    hidden={!isOpen}
                    className="faq-panel px-6 pb-6"
                  >
                    <p className="max-w-[64ch] text-char/75">{item.a}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

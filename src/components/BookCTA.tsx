"use client";

import { useState, type FormEvent } from "react";
import { Container } from "./ui";
import { Headline, Kicker } from "./sections";
import { IconCheck, IconMail, IconPhone } from "./icons";
import { audiences, site } from "@/lib/site";

// Deployed Google Apps Script Web App URL. See /google-apps-script/README.md.
const SHEETS_WEBHOOK_URL = process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL ?? "";

/* Brand Book 06B, rule 02 "Record it": keep who, when, and the exact wording
   they agreed to. This exact string is sent with every submission. */
const CONSENT_TEXT = `I'm happy for Sage Education Consultancy to contact me by phone, text and email about this enquiry. I can opt out at any time by replying STOP or emailing ${site.email}.`;

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;

const PHONE_RE = /^(\+?44\s?|0)[\d\s()-]{9,13}$/;

function validate(data: FormData): Errors {
  const e: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (!name) e.name = "Add your name so we know who to ask for.";
  if (!phone) e.phone = "Add a phone number so we can call you.";
  else if (!PHONE_RE.test(phone)) e.phone = "Use a UK number, for example 07700 900123.";
  if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = "Check the email address, for example name@example.com.";
  if (!data.get("consent")) e.consent = "Tick this so we're allowed to contact you about your call.";
  return e;
}

export function BookCTA() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  type FieldEvent = { currentTarget: { form: HTMLFormElement | null } };

  const recheck = (field: keyof Errors, form: HTMLFormElement | null) => {
    if (!form) return;
    const next = validate(new FormData(form));
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };
  const onBlur = (field: keyof Errors) => (e: FieldEvent) => {
    setTouched((t) => ({ ...t, [field]: true }));
    recheck(field, e.currentTarget.form);
  };
  // Errors appear on blur, but clear as soon as the field becomes valid.
  const onChange = (field: keyof Errors) => (e: FieldEvent) => {
    if (touched[field] || errors[field]) recheck(field, e.currentTarget.form);
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, consent: true });
    const first = (Object.keys(found) as (keyof Errors)[])[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (!SHEETS_WEBHOOK_URL) {
      console.error("NEXT_PUBLIC_SHEETS_WEBHOOK_URL is not set. See /google-apps-script/README.md.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      // Apps Script doesn't send CORS headers; "no-cors" + text/plain avoids a
      // preflight so the POST lands. We can't read the response, by design.
      await fetch(SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          audience: data.get("audience"),
          message: data.get("message"),
          under18: data.get("under18") === "on",
          consent: true,
          consentText: CONSENT_TEXT,
          submittedAt: new Date().toISOString(),
          source: window.location.href,
        }),
      });
      setStatus("success");
      form.reset();
      setTouched({});
    } catch (err) {
      console.error("Booking submission failed:", err);
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-lg border bg-white px-3.5 py-2.5 text-[16px] text-char placeholder:text-char/40 focus:outline-none focus:ring-2 focus:ring-deep/25";
  const fieldBorder = (k: keyof Errors) => (errors[k] ? "border-[#b42318]" : "border-[#cfd6cc] focus:border-deep");
  const errorText = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm font-medium text-[#b42318]">
        {errors[k]}
      </p>
    ) : null;
  const labelCls = "mb-1.5 block text-sm font-medium text-forest";
  const optional = <span className="font-normal text-char/55">(optional)</span>;

  return (
    <section id="book" aria-labelledby="book-heading" className="scroll-mt-24 bg-cream py-10 sm:py-12">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-5">
          <Kicker>Get started</Kicker>
          {/* Sized in container units so the longer line runs the full column
              width, flush with the "Prefer to talk now?" box below. The
              container wraps only the heading: containers scope CSS counters,
              and the Kicker's number must keep counting. */}
          <div className="@container mt-3">
            <Headline
              id="book-heading"
              line1="Book your free"
              line2="15-minute call."
              size="fit"
              className="whitespace-nowrap text-[length:14.5cqi]"
            />
          </div>
          <p className="mt-4 text-char/75">
            Tell us a little about where you are now. We&rsquo;ll call you back to talk it through, then send you a
            shortlist of routes that fit.
          </p>
          <ul className="mt-5 space-y-2">
            {["Free, with no obligation", "Honest advice, no hard sell", "Any age, any background"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-char/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-deep text-white">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-md border-[1.5px] border-forest bg-white p-5">
            <p className="font-semibold text-forest">Prefer to talk now?</p>
            <a
              href={site.phoneHref}
              className="mt-2 flex items-center gap-3 text-xl font-semibold text-deep hover:text-forest"
            >
              <IconPhone className="h-5 w-5 text-brass" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="mt-1.5 flex items-center gap-3 text-char/75 hover:text-forest">
              <IconMail className="h-5 w-5 text-brass" />
              {site.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {status === "success" ? (
            <div
              role="status"
              className="rounded-md border-[1.5px] border-forest bg-white p-8 shadow-[8px_8px_0_var(--forest)] sm:p-12"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-deep text-white">
                <IconCheck className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-forest">Thank you, your request is in</h3>
              <p className="mt-3 max-w-[46ch] text-char/75">
                We&rsquo;ll call you on the number you gave us to find a time that works. If you&rsquo;d rather not
                wait, call {site.phone}.
              </p>
              <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-8">
                Send another request
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-md border-[1.5px] border-forest bg-white p-6 shadow-[8px_8px_0_var(--forest)] sm:p-6"
            >
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="name" className={labelCls}>
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    onBlur={onBlur("name")}
                    onChange={onChange("name")}
                    className={`${field} ${fieldBorder("name")}`}
                  />
                  {errorText("name")}
                </div>
                <div>
                  <label htmlFor="phone" className={labelCls}>
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="07700 900123"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    onBlur={onBlur("phone")}
                    onChange={onChange("phone")}
                    className={`${field} ${fieldBorder("phone")}`}
                  />
                  {errorText("phone")}
                </div>
                <div>
                  <label htmlFor="email" className={labelCls}>
                    Email {optional}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    onBlur={onBlur("email")}
                    onChange={onChange("email")}
                    className={`${field} ${fieldBorder("email")}`}
                  />
                  {errorText("email")}
                </div>
              </div>

              <fieldset className="mt-4">
                <legend className={labelCls}>Which sounds most like you? {optional}</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {[...audiences.map((a) => a.who), "Something else"].map((who) => (
                    <label key={who} className="cursor-pointer">
                      <input type="radio" name="audience" value={who} className="peer sr-only" />
                      <span className="inline-flex min-h-8 items-center rounded-full border border-[#cfd6cc] bg-white px-3.5 text-[13px] text-char transition-colors hover:border-deep peer-checked:border-deep peer-checked:bg-deep peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass">
                        {who}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-4">
                <label htmlFor="message" className={labelCls}>
                  Where are you now? {optional}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={2}
                  placeholder="For example: finished college last year, working full-time, interested in nursing."
                  className={`${field} resize-y border-[#cfd6cc] focus:border-deep`}
                />
              </div>

              <div className="mt-4 space-y-2 rounded-xl bg-mist p-3.5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" name="under18" className="mt-1 h-[18px] w-[18px] shrink-0 accent-[#2f4a3c]" />
                  <span className="text-[13px] leading-snug text-char/80">
                    I&rsquo;m under 18. We&rsquo;ll invite a parent or carer onto the call.
                  </span>
                </label>
                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? "consent-error" : undefined}
                      onChange={onChange("consent")}
                      onBlur={onBlur("consent")}
                      className="mt-1 h-[18px] w-[18px] shrink-0 accent-[#2f4a3c]"
                    />
                    <span className="text-[13px] leading-snug text-char/80">{CONSENT_TEXT}</span>
                  </label>
                  {errorText("consent")}
                </div>
              </div>

              {status === "error" && (
                <p role="alert" className="mt-6 rounded-lg border border-[#f3c4bf] bg-[#fdf2f1] p-4 text-sm text-char">
                  Your request didn&rsquo;t send. Your details are still here, so try again, or call us on{" "}
                  <a href={site.phoneHref} className="font-semibold underline">
                    {site.phone}
                  </a>
                  .
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn btn-brass mt-4 w-full disabled:cursor-wait disabled:opacity-70"
              >
                {status === "submitting" ? "Sending…" : "Book my free call"}
              </button>
              <p className="mt-3 text-center text-xs text-char/55">
                We use your details only to arrange your call. {site.independent}
              </p>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}

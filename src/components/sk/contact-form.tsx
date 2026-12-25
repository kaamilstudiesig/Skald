// TODO(client): wire this to a form backend (e.g. Formspree, Resend, or a Next route handler) so briefs arrive without the visitor's mail app.
"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Stepper } from "@/components/bits/Stepper";
import { CONTACT, services } from "@/content/site";
import { Mark } from "./mark";

const options = [...services, { slug: "dartit", title: "DartIt lead management" }, { slug: "complete", title: "Complete digital marketing" }, { slug: "guidance", title: "Help me choose" }];

type FieldName = "name" | "brand" | "email" | "phone" | "brief";
type Issue = [FieldName, string];

export function ContactForm() {
  const [budget, setBudget] = useState("");
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: "", brand: "", email: "", phone: "", brief: "" });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [errors, setErrors] = useState<Issue[]>([]);
  const [mailtoUrl, setMailtoUrl] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);
  const focusAfterSubmit = useRef(false);

  useEffect(() => {
    if (mailtoUrl) sentRef.current?.focus({ preventScroll: true });
  }, [mailtoUrl]);

  useEffect(() => {
    if (focusAfterSubmit.current) {
      focusAfterSubmit.current = false;
      formRef.current?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
    }
  }, [step]);

  function validate(from: number) {
    const issues: Issue[] = [];
    if (from === 0) {
      if (!values.name.trim()) issues.push(["name", "Add your name."]);
      if (!values.brand.trim()) issues.push(["brand", "Add your brand or business name."]);
    }
    if (from === 1) {
      const email = values.email.trim();
      if (!email) {
        issues.push(["email", "Add your email so we can reply."]);
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        issues.push(["email", "Enter a valid email address."]);
      }
    }
    if (from === 3 && !values.brief.trim()) {
      issues.push(["brief", "Tell us a little about your brand."]);
    }
    return issues;
  }

  function canLeave(from: number) {
    const issues = validate(from);
    setErrors(issues);
    if (issues.length === 0) return true;

    const field = formRef.current?.elements.namedItem(issues[0][0]);
    if (field instanceof HTMLElement) field.focus({ preventScroll: true });
    return false;
  }

  function changeStep(next: number) {
    setErrors([]);
    // Visited steps can be selected directly. Recheck any step the jump skips.
    for (let skipped = step + 1; skipped < next; skipped++) {
      const issues = validate(skipped);
      if (issues.length > 0) {
        setErrors(issues);
        setStep(skipped);
        return;
      }
    }
    setStep(next);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canLeave(step)) return;
    if (step < 3) {
      focusAfterSubmit.current = true;
      changeStep(step + 1);
      return;
    }

    const name = values.name.trim();
    const brand = values.brand.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const brief = values.brief.trim();
    const serviceNames = options
      .filter((service) => selectedServices.includes(service.title))
      .map((service) => service.title);
    const subject = `New project: ${brand}`;
    const body = [
      `Name: ${name}`,
      `Brand or business: ${brand}`,
      `Email: ${email}`,
      `Phone or WhatsApp: ${phone || "Not provided"}`,
      `Budget: ${budget || "Open"}`,
      `Services: ${serviceNames.join(", ") || "None selected"}`,
      "",
      "Tell us about your brand:",
      brief,
    ].join("\r\n");
    const url = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setMailtoUrl(url);
  }

  if (mailtoUrl) {
    return (
      <div className="sk-sent" role="status">
        <h2 ref={sentRef} tabIndex={-1}>Brief ready to send.</h2>
        <p>Press send in your email app to share the brief with us.</p>
        <a className="sk-btn sk-btn--plain" href={mailtoUrl}>Open it again</a>
      </div>
    );
  }

  function field(name: FieldName) {
    const invalid = errors.some(([key]) => key === name) || undefined;
    return {
      id: `contact-${name}`,
      name,
      value: values[name],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.target.value;
        setValues((previous) => ({ ...previous, [name]: value }));
      },
      "aria-invalid": invalid,
      "aria-describedby": invalid ? "contact-errors" : undefined,
    };
  }

  return (
    <form ref={formRef} className="sk-form" aria-label="Project brief" noValidate onSubmit={handleSubmit}>
      {step < 3 && <button type="submit" hidden />}
      <Stepper
        className="sk-inner-stepper"
        step={step}
        onStepChange={changeStep}
        canLeave={canLeave}
        steps={[
          {
            title: "Your brand",
            content: (
              <div className="sk-form__row">
                <div className="sk-field">
                  <label htmlFor="contact-name">Name</label>
                  <input {...field("name")} autoComplete="name" required />
                </div>
                <div className="sk-field">
                  <label htmlFor="contact-brand">Brand or business</label>
                  <input {...field("brand")} autoComplete="organization" required />
                </div>
              </div>
            ),
          },
          {
            title: "Contact details",
            content: (
              <div className="sk-form__row">
                <div className="sk-field">
                  <label htmlFor="contact-email">Email</label>
                  <input {...field("email")} type="email" autoComplete="email" required />
                </div>
                <div className="sk-field">
                  <label htmlFor="contact-phone">Phone or WhatsApp (optional)</label>
                  <input {...field("phone")} type="tel" autoComplete="tel" />
                </div>
              </div>
            ),
          },
          {
            title: "What do you need?",
            content: (
              <div className="sk-checks sk-field">
                {options.map((service) => (
                  <label key={service.slug} className="sk-check">
                    <input
                      type="checkbox"
                      name="services"
                      value={service.title}
                      checked={selectedServices.includes(service.title)}
                      onChange={(event) => {
                        const checked = event.target.checked;
                        setSelectedServices((previous) =>
                          checked ? [...previous, service.title] : previous.filter((title) => title !== service.title),
                        );
                      }}
                    />
                    <span>{service.title}</span>
                  </label>
                ))}
              </div>
            ),
          },
          {
            title: "Your brief",
            content: (
              <div className="sk-field">
                <label htmlFor="budget">Budget in ₹ (optional)</label>
                <input id="budget" placeholder="Project or monthly amount" value={budget} onChange={e => setBudget(e.target.value)} />
                <label htmlFor="contact-brief">Tell us about your brand</label>
                <textarea
                  {...field("brief")}
                  placeholder="What you sell, who buys it, and what you want to change."
                  required
                />
              </div>
            ),
          },
        ]}
        finish={
          <button type="submit" className="sk-btn">
            <span className="sk-btn__mark" aria-hidden><Mark width={15} /></span>
            Open email
          </button>
        }
      />
      {errors.length > 0 && (
        <p id="contact-errors" className="sk-form__error" role="alert">
          {errors.map(([, message]) => message).join(" ")}
        </p>
      )}
      <p className="sk-form__note">
        Send the draft in your email app to share it with us. See our <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}

"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Clock3,
  MessageCircle,
} from "lucide-react";
import { RiWhatsappLine, RiTiktokFill } from "react-icons/ri";

import CustomSelect from "@/components/CustomSelect";
import PageHero from "@/components/PageHero";

const email = "research@ascendbiologic.com";

const subjects = [
  "Product inquiry",
  "Order support",
  "Laboratory documentation",
  "General inquiry",
];

const contactMethods = [
  {
    title: "Email Us",
    value: "research@ascendbiologic.com",
    href: "mailto:research@ascendbiologic.com",
    icon: Mail,
  },
  {
    title: "WhatsApp",
    value: "+1 (951) 373-1699",
    href: "https://wa.me/19513731699",
    icon: RiWhatsappLine,
    external: true,
  },
  {
    title: "TikTok",
    value: "@ascendbiologic_",
    href: "https://www.tiktok.com/@ascendbiologic_",
    icon: RiTiktokFill,
    external: true,
  },
];

const inputClass =
  "h-12 w-full rounded-xl border border-primary/15 bg-primary/[0.025] px-4 text-sm text-dark outline-none transition-all duration-300 placeholder:text-muted/60 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10";

const labelClass = "mb-2 block text-xs font-semibold text-dark sm:text-sm";

/* ==========================================
   CONTACT METHOD CARD
========================================== */

function ContactMethod({ method }) {
  const Icon = method.icon;

  return (
    <a
      href={method.href}
      target={method.external ? "_blank" : undefined}
      rel={method.external ? "noopener noreferrer" : undefined}
      className="group flex min-w-0 items-center gap-3.5 rounded-2xl border border-primary/15 bg-white/75 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-[0_5px_25px_rgba(45,183,176,0.12)]"
    >
      {/* Icon */}

      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-linear-to-br from-white to-primary/15 text-primary-dark transition-all duration-300 group-hover:bg-primary/15">
        <Icon size={23} />
      </span>

      {/* Information */}

      <div className="min-w-0 flex-1">
        <h3 className="text-xs font-medium text-muted">{method.title}</h3>

        <p className="mt-1 text-[13px] font-semibold break-all text-dark sm:text-sm">
          {method.value}
        </p>
      </div>

      <ArrowUpRight
        size={18}
        strokeWidth={1.6}
        className="shrink-0 text-primary-dark transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

/* ==========================================
   CONTACT PAGE
========================================== */

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  const [notice, setNotice] = useState("");

  const update = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
  };

  const submit = (event) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    const subject = `[Ascend Biologic] ${form.subject}`;

    const body = `Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setNotice(
      "Your email draft is ready. Send it through your email application to complete your inquiry."
    );
  };

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        variant="contact"
        title="Let's Connect."
        highlight="We're Here to Help."
        description="Get in touch for research inquiries, orders, and support."
      />

      <section
        aria-label="Contact Ascend Biologic"
        className="px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
      >
        <div className="mx-auto grid max-w-7xl items-stretch gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          {/* =====================================
              LEFT — CONTACT INFORMATION
          ===================================== */}

          <section
            aria-labelledby="contact-info-heading"
            className="hero-glass relative isolate overflow-hidden rounded-3xl border border-primary/15 p-5 sm:p-8 lg:p-9"
          >
            <div className="relative z-10">
              {/* Section Badge */}

              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3.5 py-1.5 text-[10px] font-semibold tracking-wider text-primary-dark uppercase">
                <span className="relative flex size-1.5">
                  <span className="absolute size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />

                  <span className="relative size-full rounded-full bg-primary" />
                </span>
                Research Support
              </span>

              {/* Heading */}

              <h2
                id="contact-info-heading"
                className="font-heading mt-4 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight font-semibold tracking-[-0.045em] text-dark"
              >
                Support for
                <span className="block text-primary-dark">Your Research.</span>
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                Questions about our compounds or your order? Reach out to our
                team.
              </p>

              {/* Contact Methods */}

              <div className="mt-7 space-y-3">
                {contactMethods.map((method) => (
                  <ContactMethod key={method.title} method={method} />
                ))}
              </div>

              {/* Business Hours */}

              <div className="mt-6 flex items-start gap-3 border-t border-primary/15 pt-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-white/70 text-primary-dark">
                  <Clock3 size={20} strokeWidth={1.7} />
                </span>

                <div>
                  <h3 className="text-sm font-semibold text-dark">
                    Business Hours
                  </h3>

                  <p className="mt-1.5 text-xs leading-6 text-muted">
                    Monday – Friday
                    <br />
                    9:00 AM – 5:00 PM PST
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================
              RIGHT — CONTACT FORM
          ===================================== */}

          <section
            aria-labelledby="contact-form-heading"
            className="min-w-0 rounded-3xl border border-primary/15 bg-white p-5 shadow-[0_8px_40px_rgba(8,13,16,0.035)] sm:p-8 lg:p-9"
          >
            {/* Form Heading */}

            <header className="mb-7 flex items-center gap-3.5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-linear-to-br from-white to-primary/15 text-primary-dark">
                <MessageCircle size={24} strokeWidth={1.6} />
              </span>

              <div>
                <h2
                  id="contact-form-heading"
                  className="font-heading text-2xl font-semibold tracking-tight text-dark sm:text-[28px]"
                >
                  Send a Message.
                </h2>

                <p className="mt-1 text-xs text-muted sm:text-sm">
                  Tell us how we can help.
                </p>
              </div>
            </header>

            {/* Form */}

            <form onSubmit={submit} className="space-y-5">
              {/* Name & Email */}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full Name
                    <span className="ml-1 text-primary-dark">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address
                    <span className="ml-1 text-primary-dark">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}

              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  Subject
                </label>

                <CustomSelect
                  id="contact-subject"
                  value={form.subject}
                  onChange={(event) =>
                    update({
                      target: {
                        name: "subject",
                        value: event.target.value,
                      },
                    })
                  }
                  placeholder="Select a subject"
                  className="w-full"
                  options={subjects.map((subject) => ({
                    value: subject,
                    label: subject,
                  }))}
                  triggerClassName="!h-12 !rounded-xl !border-primary/15 !bg-primary/[0.025] !text-sm !font-medium !text-dark"
                  dropdownClassName="!border-primary/15 !shadow-lg"
                />
              </div>

              {/* Message */}

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Your Message
                  <span className="ml-1 text-primary-dark">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  value={form.message}
                  onChange={update}
                  placeholder="How can we help you?"
                  className={`${inputClass} h-auto min-h-32 resize-y py-3.5 leading-relaxed`}
                />
              </div>

              {/* Submit */}

              <div className="border-t border-primary/10 pt-5">
                <button type="submit" className="btn-primary w-full">
                  Prepare Email
                </button>

                {notice && (
                  <div
                    role="status"
                    className="mt-4 flex items-start gap-2 rounded-xl border border-primary/15 bg-primary/2 p-3 text-xs leading-relaxed text-primary-dark"
                  >
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />

                    {notice}
                  </div>
                )}

                <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
                  Opens your email application to complete your inquiry.
                </p>
              </div>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}

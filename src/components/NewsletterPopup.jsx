"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  FlaskConical,
  Mail,
  PackageCheck,
  X,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const GATE_KEY = "ascend-researcher-verified-v1";
const POPUP_KEY = "ascend-newsletter-dismissed";

const benefits = [
  { label: "New Compounds", icon: FlaskConical },
  { label: "Restock Alerts", icon: PackageCheck },
  { label: "Exclusive Offers", icon: Bell },
];

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [notice, setNotice] = useState("");

  const timerRef = useRef(null);
  const closeButtonRef = useRef(null);

  /* Automatic Popup */

  useEffect(() => {
    const schedulePopup = () => {
      if (timerRef.current !== null) return;

      try {
        if (sessionStorage.getItem(POPUP_KEY) === "true") return;
      } catch {}

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setIsOpen(true);
      }, 3000);
    };

    try {
      if (localStorage.getItem(GATE_KEY) === "accepted") {
        schedulePopup();
      }
    } catch {}

    window.addEventListener("researcher-gate:accepted", schedulePopup);

    return () => {
      window.removeEventListener("researcher-gate:accepted", schedulePopup);

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const closePopup = () => {
    setIsOpen(false);

    try {
      sessionStorage.setItem(POPUP_KEY, "true");
    } catch {}
  };

  const openPopup = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setIsOpen(true);
    setNotice("");
  };

  /* Scroll Lock */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  /* Newsletter Subscription */

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim() || !agreed) return;

    const subject = "Ascend Biologics - Research Updates Subscription";

    const body = `Please add the following email to your research updates list:

Email: ${email.trim()}

I agree to receive research updates, restock alerts, and offers from Ascend Biologics.`;

    window.location.href = `mailto:research@ascendbiologic.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setNotice(
      "Your email application should open. Send the prepared message to request a subscription."
    );
  };

  return (
    <>
      {/* =====================================
          FLOATING NEWSLETTER BUTTON
      ===================================== */}

      <button
        type="button"
        onClick={openPopup}
        aria-label="Open Ascend Biologics newsletter"
        title="Research Updates"
        className="group fixed bottom-5 left-5 z-50 flex size-14 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-dark text-white shadow-lg transition-[bottom,background-color,box-shadow,transform,translate,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-primary-dark hover:shadow-xl active:scale-95 sm:bottom-7 sm:left-7 max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
      >
        <Mail
          size={24}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:-translate-y-0.5"
        />

        <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full border-2 border-white bg-primary">
          <span className="size-1.5 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
        </span>
      </button>

      {/* =====================================
          NEWSLETTER POPUP
      ===================================== */}

      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-dark/60 p-3 backdrop-blur-md sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closePopup();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-heading"
            aria-describedby="newsletter-description"
            className="relative my-auto grid max-h-[calc(100dvh-24px)] w-full max-w-[900px] overflow-y-auto rounded-[24px] border border-white/80 bg-white shadow-2xl sm:max-h-[calc(100dvh-40px)] md:grid-cols-[0.85fr_1.15fr] md:rounded-[30px]"
          >
            {/* Close Button */}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closePopup}
              aria-label="Close newsletter popup"
              className="absolute top-3 right-3 z-30 flex size-9 items-center justify-center rounded-full border border-primary/15 bg-white text-dark shadow-sm transition-all duration-300 hover:rotate-90 hover:bg-primary-dark hover:text-white sm:top-4 sm:right-4"
            >
              <X size={18} />
            </button>

            {/* =====================================
                LEFT — VISUAL SHOWCASE
            ===================================== */}

            <div className="hero-glass relative isolate flex min-w-0 items-center overflow-hidden px-5 py-4 md:min-h-[450px] md:flex-col md:justify-between md:px-7 md:py-8">
              {/* Decorative Circles */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-80 rounded-full border border-primary/15"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-16 -z-10 size-64 rounded-full border border-primary/20"
              />

              {/* Brand */}

              <div className="relative z-10 min-w-0 flex-1 md:w-full md:flex-none md:text-center">
                <Image
                  src="/assets-a/ascendbiologic.webp"
                  alt="Ascend Biologics"
                  width={200}
                  height={100}
                  className="h-auto w-[110px] md:mx-auto md:w-[150px]"
                />

                <p className="font-heading mt-3 text-[23px] leading-[1.1] font-bold tracking-tight text-dark sm:text-2xl md:mt-5">
                  Stay Curious.
                  <span className="block text-primary-dark">
                    Stay Connected.
                  </span>
                </p>
              </div>

              {/* Product Showcase */}

              <figure
                aria-hidden="true"
                className="relative h-[145px] w-[145px] shrink-0 md:my-5 md:h-[200px] md:w-full"
              >
                {/* Circular Background */}

                <div className="absolute top-1/2 left-1/2 aspect-square w-[85%] max-w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-white/30" />

                {/* Rotating Orbit */}

                <div className="absolute top-1/2 left-1/2 aspect-square w-full max-w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/30 motion-safe:animate-[spin_25s_linear_infinite]">
                  <span className="absolute top-0 left-1/2 size-2 rounded-full bg-primary" />
                </div>

                {/* Left Product */}
                <div className="absolute bottom-0 left-0 h-[90%] w-[60%] md:left-[13%] md:h-[85%] md:w-[48%]">
                  <div className="newsletter-float-left relative size-full">
                    <Image
                      src="/prod-pngs/tb-trans.png"
                      alt=""
                      fill
                      sizes="(max-width: 767px) 65px, 150px"
                      className="object-contain drop-shadow-lg"
                    />
                  </div>
                </div>

                {/* Right Product */}
                <div className="absolute -right-1 bottom-0 h-full w-[65%] md:right-[10%] md:w-[50%]">
                  <div className="newsletter-float-right relative size-full">
                    <Image
                      src="/prod-pngs/tes-trans.png"
                      alt=""
                      fill
                      sizes="(max-width: 767px) 70px, 160px"
                      className="object-contain drop-shadow-lg"
                    />
                  </div>
                </div>
              </figure>

              {/* Newsletter Benefits — Desktop */}

              <ul className="relative z-10 hidden w-full grid-cols-3 gap-2 md:grid">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <li
                      key={benefit.label}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <span className="flex size-10 items-center justify-center rounded-full border border-white bg-white/65 text-primary-dark">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>

                      <span className="text-[10px] font-semibold text-dark/75">
                        {benefit.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* =====================================
                RIGHT — NEWSLETTER FORM
            ===================================== */}

            <div className="relative flex min-w-0 flex-col justify-center px-5 py-5 sm:px-7 md:px-9 md:py-8 lg:px-11">
              {/* Section Label */}

              <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-[10px] font-bold tracking-wider text-primary-dark uppercase">
                <span className="size-1.5 rounded-full bg-primary" />
                Research Updates
              </span>

              {/* Heading */}

              <h2
                id="newsletter-heading"
                className="font-heading text-[26px] leading-[1.08] font-bold tracking-[-0.045em] text-dark sm:text-[32px] md:text-[36px]"
              >
                Be Part of the{" "}
                <span className="text-primary-dark">Next Discovery.</span>
              </h2>

              <p
                id="newsletter-description"
                className="mt-3 text-[13px] leading-relaxed text-muted sm:text-sm"
              >
                Stay informed with new research compounds, restock
                notifications, and exclusive Ascend Biologics offers.
              </p>

              {/* Mobile Benefits */}

              <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 md:hidden">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <li
                      key={benefit.label}
                      className="flex items-center gap-1 text-[10px] font-medium text-primary-dark"
                    >
                      <Icon size={13} strokeWidth={1.8} />
                      {benefit.label}
                    </li>
                  );
                })}
              </ul>

              {/* Subscription Form */}

              <form onSubmit={handleSubscribe} className="mt-5 md:mt-7">
                <label
                  htmlFor="newsletter-email"
                  className="mb-2 block text-xs font-semibold text-dark"
                >
                  Email Address
                </label>

                {/* Email Input */}

                <div className="relative">
                  <Mail
                    size={18}
                    strokeWidth={1.7}
                    className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-primary-dark"
                  />

                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email address"
                    className="h-11 w-full rounded-xl border border-primary/20 bg-primary/5 pr-4 pl-11 text-base text-dark transition-all duration-300 outline-none placeholder:text-muted/70 focus:border-primary-dark focus:bg-white focus:ring-2 focus:ring-primary/10 md:h-12 md:text-sm"
                  />
                </div>

                {/* Consent */}

                <div className="mt-4 flex items-start gap-2.5">
                  <input
                    id="newsletter-consent"
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(event) => setAgreed(event.target.checked)}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer accent-primary-dark"
                  />

                  <label
                    htmlFor="newsletter-consent"
                    className="cursor-pointer text-[11px] leading-[1.7] text-muted sm:text-xs"
                  >
                    I agree to receive research updates, restock alerts, and
                    offers from Ascend Biologics. I can unsubscribe at any time.
                    See our{" "}
                    <Link
                      href="/privacy-policy"
                      onClick={closePopup}
                      className="font-semibold text-primary-dark underline underline-offset-2 hover:text-dark"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                {/* Signature Button */}

                <button
                  type="submit"
                  disabled={!agreed || !email.trim()}
                  className="group mt-5 flex h-12 w-full items-center justify-between gap-3 rounded-full bg-linear-to-r from-primary-dark to-primary py-1.5 pr-1.5 pl-5 text-sm font-semibold text-white shadow-sm transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:shadow-md enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 md:h-13"
                >
                  <span className="flex-1 text-center">
                    Subscribe to Updates
                  </span>

                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 transition-colors duration-300 group-enabled:group-hover:bg-white group-enabled:group-hover:text-primary-dark md:size-10">
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-enabled:group-hover:translate-x-0.5 group-enabled:group-hover:-translate-y-0.5"
                    />
                  </span>
                </button>

                {/* Subscription Notice */}

                {notice && (
                  <div
                    role="status"
                    className="mt-3 flex items-start gap-2 rounded-xl border border-primary/15 bg-primary/5 p-3 text-[11px] leading-relaxed text-primary-dark"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" />

                    {notice}
                  </div>
                )}

                <p className="mt-3 text-center text-[11px] text-muted">
                  No spam. Research updates only.
                </p>
              </form>
            </div>
          </section>
        </div>
      )}

      {/* Only Custom Floating Animations */}

      <style jsx>{`
        .newsletter-float-left {
          animation: ascendNewsletterLeft 4.5s ease-in-out infinite;
        }

        .newsletter-float-right {
          animation: ascendNewsletterRight 5.2s ease-in-out infinite;
        }

        @keyframes ascendNewsletterLeft {
          0%,
          100% {
            transform: translateY(0) rotate(-14deg);
          }

          50% {
            transform: translateY(-8px) rotate(-10deg);
          }
        }

        @keyframes ascendNewsletterRight {
          0%,
          100% {
            transform: translateY(0) rotate(12deg);
          }

          50% {
            transform: translateY(-10px) rotate(16deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .newsletter-float-left {
            animation: none;
            transform: rotate(-14deg);
          }

          .newsletter-float-right {
            animation: none;
            transform: rotate(12deg);
          }
        }
      `}</style>
    </>
  );
}

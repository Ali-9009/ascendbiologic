"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  LockKeyhole,
  Check,
} from "lucide-react";
import Image from "next/image";

const STORAGE_KEY = "ascend-researcher-verified-v1";

export default function ResearcherGate() {
  const [phase, setPhase] = useState("checking");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [researchConfirmed, setResearchConfirmed] = useState(false);

  const firstCheckboxRef = useRef(null);

  const canContinue = ageConfirmed && researchConfirmed;

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "accepted") {
        setPhase("accepted");
        return;
      }
    } catch {}

    setPhase("prompt");
  }, []);

  useEffect(() => {
    if (phase !== "prompt") return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    firstCheckboxRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [phase]);

  const handleContinue = () => {
    if (!canContinue) return;

    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}

    setPhase("accepted");

    window.dispatchEvent(new Event("researcher-gate:accepted"));
  };

  if (phase === "accepted" || phase === "checking") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="verification-title"
      aria-describedby="verification-description"
      className="fixed inset-0 z-[99999] overflow-y-auto bg-white lg:overflow-hidden"
    >
      <div className="grid min-h-dvh grid-cols-1 lg:h-dvh lg:grid-cols-2">
        {/* =====================================
            LEFT — BRAND SHOWCASE
        ===================================== */}

        <section
          aria-label="Ascend Biologics welcome"
          className="relative hidden min-h-0 overflow-hidden bg-primary/10 lg:block lg:h-full"
        >
          <Image
            src="/assets-a/gate-banner.png"
            alt="Ascend Biologics research products"
            fill
            priority
            sizes="50vw"
            className="object-cover object-center"
          />

          {/* Bottom Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-dark/85 via-dark/15 to-transparent"
          />

          {/* Bottom Content */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-10 xl:p-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold tracking-widest text-white uppercase backdrop-blur-md">
              <FlaskConical size={15} />
              Research Use Only
            </span>

            <h2 className="font-heading mt-5 max-w-xl text-[clamp(2rem,3.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.045em] text-white">
              Built for Research.
              <span className="block text-primary-light">
                Driven by Discovery.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
              Supporting scientific exploration with research compounds and a
              commitment to responsible laboratory use.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-white/40" />

              <span className="text-[10px] font-medium tracking-widest text-white/70 uppercase">
                The Ascend Standard
              </span>
            </div>
          </div>
        </section>

        {/* =====================================
            RIGHT — VERIFICATION
        ===================================== */}

        <section className="hero-glass relative isolate flex min-h-dvh flex-col overflow-hidden px-5 py-8 sm:px-10 sm:py-12 lg:h-full lg:min-h-0 lg:overflow-y-auto xl:px-16">
          <div className="relative z-10 mx-auto my-auto w-full max-w-[510px]">
            {/* Verification Label */}
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/75 px-3.5 py-2 text-[10px] font-bold tracking-widest text-primary-dark uppercase">
              <ShieldCheck size={15} strokeWidth={1.8} />
              Researcher Access
            </span>

            {/* Heading */}
            <h1
              id="verification-title"
              className="font-heading text-[32px] leading-[1.08] font-bold tracking-[-0.045em] text-dark sm:text-[40px] xl:text-[44px]"
            >
              Researcher{" "}
              <span className="text-primary-dark">Verification.</span>
            </h1>

            <p
              id="verification-description"
              className="mt-4 max-w-md text-sm leading-[1.85] text-muted"
            >
              Welcome to Ascend Biologics. Our products are intended exclusively
              for qualified researchers and laboratory use. Please confirm the
              following requirements to continue.
            </p>

            {/* =====================================
                VERIFICATION CHECKBOXES
            ===================================== */}

            <fieldset className="mt-7 space-y-3">
              <legend className="sr-only">
                Researcher eligibility requirements
              </legend>

              {/* Age Confirmation */}
              <label
                className={`relative flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-all duration-300 sm:p-5 ${
                  ageConfirmed
                    ? "border-primary/50 bg-primary/10"
                    : "border-border bg-white/80 hover:border-primary/40 hover:bg-white"
                }`}
              >
                <input
                  ref={firstCheckboxRef}
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(event) => setAgeConfirmed(event.target.checked)}
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-dark peer-focus-visible:ring-offset-2 ${
                    ageConfirmed
                      ? "border-primary-dark bg-primary-dark text-white"
                      : "border-primary/40 bg-white text-transparent"
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                </span>

                <span className="text-sm leading-6 text-muted">
                  I confirm that I am at least{" "}
                  <strong className="font-semibold text-dark">
                    21 years of age.
                  </strong>
                </span>
              </label>

              {/* Research Confirmation */}
              <label
                className={`relative flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-all duration-300 sm:p-5 ${
                  researchConfirmed
                    ? "border-primary/50 bg-primary/10"
                    : "border-border bg-white/80 hover:border-primary/40 hover:bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={researchConfirmed}
                  onChange={(event) =>
                    setResearchConfirmed(event.target.checked)
                  }
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-dark peer-focus-visible:ring-offset-2 ${
                    researchConfirmed
                      ? "border-primary-dark bg-primary-dark text-white"
                      : "border-primary/40 bg-white text-transparent"
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                </span>

                <span className="text-sm leading-6 text-muted">
                  I confirm that I am a{" "}
                  <strong className="font-semibold text-dark">
                    qualified researcher
                  </strong>{" "}
                  purchasing exclusively for{" "}
                  <strong className="font-semibold text-dark">
                    laboratory or in-vitro research
                  </strong>
                  , not for human or veterinary use.
                </span>
              </label>
            </fieldset>

            {/* =====================================
                CONTINUE BUTTON
            ===================================== */}

            <button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue}
              className="group mt-6 flex h-13 w-full items-center justify-between gap-3 rounded-full bg-linear-to-r from-primary-dark to-primary py-1.5 pr-1.5 pl-6 text-sm font-semibold text-white shadow-sm transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:shadow-lg enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-none disabled:bg-primary/10 disabled:text-muted disabled:shadow-none"
            >
              <span className="flex-1 text-center">Enter Ascend Biologics</span>

              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 transition-colors duration-300 group-enabled:group-hover:bg-white group-enabled:group-hover:text-primary-dark group-disabled:border-primary/10 group-disabled:bg-primary/10"
              >
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-enabled:group-hover:translate-x-0.5 group-enabled:group-hover:-translate-y-0.5"
                />
              </span>
            </button>

            {/* =====================================
                RESEARCH DISCLAIMER
            ===================================== */}

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-primary/10 bg-white/50 p-3.5">
              <ShieldCheck
                size={18}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-primary-dark"
                aria-hidden="true"
              />

              <p className="text-[11px] leading-6 text-dark/70">
                All products are designated for research use only and are not
                intended for human consumption, veterinary use, diagnostic,
                therapeutic, or medical applications.
              </p>
            </div>

            {/* =====================================
                BOTTOM LINKS
            ===================================== */}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-primary/15 pt-5">
              <a
                href="https://www.google.com/"
                className="text-xs font-semibold text-primary-dark underline-offset-4 transition-colors duration-300 hover:text-dark hover:underline"
              >
                Not a researcher? Exit website
              </a>

              <span className="flex items-center gap-1.5 text-[11px] text-muted">
                <LockKeyhole size={13} />
                Researcher Confirmation
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import {
  ShieldCheck,
  FileCheck2,
  FlaskConical,
  Check,
  MessageCircle,
  Mail,
  ArrowUpRight,
  Activity,
  Microscope,
  Dna,
  Atom,
  Headphones,
} from "lucide-react";

/* ==========================================
   SHOP — ANIMATED RESEARCH CHART
========================================== */

function ShopVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Main Chart Card */}
      <div className="page-hero-float absolute top-5 left-[4%] w-[80%] -rotate-6">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-secondary p-5 shadow-[0_15px_40px_rgba(8,13,16,0.2)]">
          <p className="text-[9px] font-semibold tracking-[0.18em] text-white/60 uppercase">
            Collection Insights
          </p>

          <h3 className="font-heading mt-1.5 text-lg font-bold tracking-tight text-white">
            Research in motion.
          </h3>

          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[9px] font-semibold text-primary-light">
              <Activity size={12} />
              Explore Collection
            </span>

            <span className="text-[8px] text-white/50">Illustrative chart</span>
          </div>

          {/* Animated Chart */}
          <svg
            viewBox="0 0 300 120"
            className="mt-4 h-[100px] w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="shop-chart-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--color-primary)"
                  stopOpacity="0.35"
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-primary)"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {/* Chart Grid */}
            {[20, 45, 70, 95].map((y) => (
              <line
                key={y}
                x1="0"
                x2="300"
                y1={y}
                y2={y}
                stroke="white"
                strokeOpacity="0.1"
                strokeDasharray="4 5"
              />
            ))}

            {/* Gradient Area */}
            <path
              d="M0 110 L40 87 L75 94 L115 58 L153 65 L190 32 L230 43 L270 12 L300 5 L300 120 L0 120 Z"
              fill="url(#shop-chart-gradient)"
              className="page-chart-area"
            />

            {/* Animated Line */}
            <path
              d="M0 110 L40 87 L75 94 L115 58 L153 65 L190 32 L230 43 L270 12 L300 5"
              fill="none"
              stroke="var(--color-primary-light)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              className="page-chart-line"
            />

            <circle
              cx="300"
              cy="5"
              r="4"
              fill="var(--color-primary-light)"
              className="page-chart-point"
            />
          </svg>

          <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3 text-[10px] font-medium text-white/60">
            <Activity size={14} className="text-primary-light" />
            Research Collection
          </div>
        </div>
      </div>

      {/* Floating Product */}
      <div className="page-hero-product absolute right-[1%] bottom-2 z-20 h-[90%] w-[46%]">
        <div className="relative size-full rotate-12">
          <Image
            src="/prod-pngs/sem-trans.png"
            alt=""
            fill
            sizes="220px"
            className="object-contain drop-shadow-[0_15px_20px_rgba(8,13,16,0.18)]"
          />
        </div>
      </div>

      {/* Floating Dark Label */}
      <div className="page-hero-float-reverse absolute right-0 bottom-6 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-secondary px-4 py-2.5 shadow-[0_8px_25px_rgba(8,13,16,0.2)]">
        <span className="size-2 rounded-full bg-primary-light motion-safe:animate-pulse" />

        <span className="text-[10px] font-semibold tracking-wider text-white uppercase">
          Research Use Only
        </span>

        <ArrowUpRight size={13} className="text-primary-light" />
      </div>
    </div>
  );
}

/* ==========================================
   COA — ANIMATED LABORATORY REPORT
========================================== */

const reportRows = [
  "Compound Identification",
  "Analytical Method",
  "Purity Documentation",
  "Batch Information",
];

function CoaVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Background Document */}
      <div className="absolute top-4 left-[16%] h-[85%] w-[65%] rotate-12 rounded-2xl border border-white/10 bg-secondary-light p-5 shadow-[0_10px_30px_rgba(8,13,16,0.15)]">
        <div className="h-2 w-24 rounded-full bg-primary/25" />
        <div className="mt-3 h-1.5 w-full rounded-full bg-white/10" />
        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/10" />
      </div>

      {/* Main Certificate */}
      <div className="page-hero-float absolute top-2 left-[8%] w-[72%] -rotate-6">
        <div className="rounded-2xl border border-white/10 bg-secondary p-5 shadow-[0_15px_40px_rgba(8,13,16,0.2)]">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary-light">
              <FileCheck2 size={22} strokeWidth={1.5} />
            </span>

            <div>
              <p className="text-[9px] font-semibold tracking-widest text-white/60 uppercase">
                Laboratory Report
              </p>

              <h3 className="font-heading mt-0.5 text-base font-bold text-white">
                Certificate of Analysis
              </h3>
            </div>
          </div>

          {/* Report Label */}
          <div className="mt-4 flex items-center gap-1.5 rounded-lg border border-primary/20 bg-primary/10 px-3 py-2">
            <span className="size-1.5 rounded-full bg-primary-light" />

            <span className="text-[9px] font-semibold text-primary-light">
              Sample report layout
            </span>
          </div>

          {/* Animated Report Rows */}
          <ul className="mt-2 divide-y divide-white/10">
            {reportRows.map((label, index) => (
              <li
                key={label}
                className="flex items-center justify-between gap-3 py-2.5"
              >
                <span className="text-[10px] font-medium text-white/80">
                  {label}
                </span>

                <span
                  className="page-report-check flex size-5 items-center justify-center rounded-full border border-primary/20 bg-primary/15 text-primary-light"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <Check size={12} strokeWidth={2} />
                </span>
              </li>
            ))}
          </ul>

          {/* Report Footer */}
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
            <div className="space-y-1.5">
              <div className="h-1.5 w-20 rounded-full bg-primary/30" />
              <div className="h-1.5 w-12 rounded-full bg-white/15" />
            </div>

            <span className="text-[9px] font-medium text-white/60">
              Research Documentation
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   FAQ — ANIMATED CONVERSATION CARDS
========================================== */

function FaqVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Background Question Card */}
      <div className="page-hero-float-reverse absolute top-3 right-[3%] w-[82%] rotate-6">
        <div className="rounded-2xl border border-white/10 bg-secondary-light p-4 shadow-[0_10px_30px_rgba(8,13,16,0.15)]">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary-light">
              <MessageCircle size={22} strokeWidth={1.5} />
            </span>

            <div>
              <p className="text-[9px] font-semibold tracking-widest text-white/60 uppercase">
                Research Questions
              </p>

              <p className="mt-1 text-sm font-bold text-white">
                How can we help?
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main FAQ Card */}
      <div className="page-hero-float absolute top-[29%] left-[2%] z-10 w-[85%] -rotate-3">
        <div className="rounded-2xl border border-white/10 bg-secondary p-4 shadow-[0_15px_40px_rgba(8,13,16,0.2)]">
          <p className="text-[9px] font-semibold tracking-wider text-primary-light uppercase">
            Frequently Asked
          </p>

          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs font-semibold text-white">
              What does research use only mean?
            </p>

            <p className="mt-2 text-[10px] leading-relaxed text-white/65">
              Products intended exclusively for scientific and laboratory
              research.
            </p>
          </div>

          {/* Typing Indicator */}
          <div className="mt-3 flex w-fit items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-2">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="page-typing-dot size-1.5 rounded-full bg-primary-light"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Support Badge */}
      <div className="page-hero-float-reverse absolute right-0 bottom-3 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-secondary px-4 py-3 shadow-[0_8px_25px_rgba(8,13,16,0.2)]">
        <Headphones size={17} className="text-primary-light" />

        <span className="text-[11px] font-semibold text-white">
          Research Support
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   CONTACT — FLOATING MESSAGE CARDS
========================================== */

function ContactVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Main Contact Card */}
      <div className="page-hero-float absolute top-5 left-[4%] w-[85%] -rotate-6">
        <div className="rounded-2xl border border-white/10 bg-secondary p-5 shadow-[0_15px_40px_rgba(8,13,16,0.2)]">
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary-light">
              <Mail size={24} strokeWidth={1.5} />
            </span>

            <div>
              <p className="text-[9px] font-semibold tracking-widest text-white/60 uppercase">
                Get in Touch
              </p>

              <h3 className="font-heading mt-1 text-lg font-bold text-white">
                Let's Connect.
              </h3>
            </div>
          </div>

          {/* Contact Form Illustration */}
          <div aria-hidden="true" className="mt-5 space-y-3">
            <div className="h-8 rounded-lg border border-white/10 bg-white/5" />

            <div className="h-8 rounded-lg border border-white/10 bg-white/5" />

            <div className="h-14 rounded-lg border border-white/10 bg-white/5" />
          </div>

          <div
            aria-hidden="true"
            className="mt-4 h-2 w-24 rounded-full bg-linear-to-r from-primary to-primary/20"
          />
        </div>
      </div>

      {/* Floating Support Card */}
      <div className="page-hero-float-reverse absolute right-0 bottom-5 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-secondary p-3.5 shadow-[0_8px_25px_rgba(8,13,16,0.2)]">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/15 text-primary-light">
          <MessageCircle size={19} />
        </span>

        <div>
          <p className="text-[11px] font-bold text-white">Research Support</p>

          <p className="mt-1 text-[9px] text-white/60">We're here to help.</p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   VISUAL MAPPING
========================================== */

const HERO_VISUALS = {
  shop: ShopVisual,
  coa: CoaVisual,
  faq: FaqVisual,
  contact: ContactVisual,

  // Existing icon prop compatibility
  flask: ShopVisual,
  file: CoaVisual,
  headphones: ContactVisual,
  package: ShopVisual,
  snowflake: CoaVisual,
  cloud: FaqVisual,
};

/* ==========================================
   MAIN PAGE HERO
========================================== */

export default function PageHero({
  title,
  highlight,
  description,
  features = [],
  icon = "flask",
  variant,
}) {
  const Visual = HERO_VISUALS[variant || icon] || (() => null);

  return (
    <header className="hero-glass relative isolate overflow-hidden border-b border-primary/10 px-5 py-9 sm:px-8 lg:px-10 lg:py-6">
      {/* Ambient Mesh Background */}
      <div
        aria-hidden="true"
        className="hero-ambient-bg pointer-events-none absolute inset-0 -z-10"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_440px]">
        {/* Page Content */}
        <div className="mx-auto w-full max-w-3xl text-center lg:mx-0 lg:text-left">
          <h1 className="font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-dark">
            {title}

            {highlight && (
              <span className="block text-primary">{highlight}</span>
            )}
          </h1>

          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-dark/65 sm:text-base lg:mx-0">
              {description}
            </p>
          )}
        </div>

        {/* Unique Animated Page Illustration */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative hidden h-[290px] min-w-0 select-none lg:block"
        >
          <Visual />
        </div>
      </div>
    </header>
  );
}

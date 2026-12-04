"use client";

import type { ReactNode } from "react";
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
        <div className="relative isolate overflow-hidden rounded-[24px] border border-primary/15 bg-linear-to-br from-white via-white to-accent-light p-5 shadow-[0_5px_15px_rgba(8,13,16,0.04),0_20px_45px_-10px_rgba(8,13,16,0.12)]">
          {/* Subtle Ambient Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-primary/10 blur-3xl"
          />

          {/* Card Heading */}
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
            Collection Insights
          </p>

          <h3 className="font-heading mt-1.5 text-lg font-bold tracking-tight text-secondary">
            Research in motion.
          </h3>

          {/* Collection Badge */}
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-[10px] font-semibold text-white shadow-sm">
              <Activity size={12} className="text-primary-light" />
              Explore Collection
            </span>

            <span className="text-[9px] text-muted">Illustrative chart</span>
          </div>

          {/* Animated Chart */}
          <svg
            viewBox="0 0 300 120"
            aria-hidden="true"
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
                  stopOpacity="0.24"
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
                stroke="var(--color-secondary)"
                strokeOpacity="0.08"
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
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              className="page-chart-line"
            />

            {/* Chart Endpoint */}
            <circle
              cx="300"
              cy="5"
              r="7"
              fill="var(--color-primary)"
              opacity="0.15"
            />

            <circle
              cx="300"
              cy="5"
              r="4"
              fill="var(--color-primary)"
              className="page-chart-point"
            />
          </svg>

          {/* Card Footer */}
          <div className="mt-2 flex items-center gap-2 border-t border-secondary/10 pt-3 text-[11px] font-medium text-muted">
            <Activity size={14} className="text-primary-dark" />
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
            className="object-contain drop-shadow-[0_15px_20px_rgba(8,13,16,0.12)]"
          />
        </div>
      </div>

      {/* Floating White Label */}
      <div className="page-hero-float-reverse absolute right-0 bottom-6 z-30 flex items-center gap-2.5 rounded-full border border-primary/20 bg-white/95 px-4 py-3 shadow-[0_4px_12px_rgba(8,13,16,0.05),0_12px_30px_rgba(8,13,16,0.08)] backdrop-blur-md">
        {/* Animated Status Dot */}
        <span className="relative flex size-2 items-center justify-center">
          <span className="absolute size-full rounded-full bg-primary opacity-50 motion-safe:animate-ping" />
          <span className="relative size-2 rounded-full bg-primary" />
        </span>

        <span className="text-[10px] font-bold tracking-wider text-secondary uppercase">
          Research Use Only
        </span>

        <ArrowUpRight size={14} className="text-primary-dark" />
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
      <div className="absolute top-4 left-[16%] h-[85%] w-[65%] rotate-12 rounded-[24px] border border-primary/15 bg-linear-to-br from-white to-accent-light p-5 shadow-[0_8px_25px_rgba(8,13,16,0.08)]">
        <div className="h-2 w-24 rounded-full bg-primary/25" />
        <div className="mt-3 h-1.5 w-full rounded-full bg-secondary/10" />
        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-secondary/5" />
      </div>

      {/* Main Certificate */}
      <div className="page-hero-float absolute top-2 left-[8%] w-[72%] -rotate-6">
        <div className="relative isolate overflow-hidden rounded-[24px] border border-primary/15 bg-linear-to-br from-white via-white to-accent-light p-5 shadow-[0_5px_15px_rgba(8,13,16,0.04),0_20px_45px_-10px_rgba(8,13,16,0.12)]">
          {/* Soft Ambient Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-primary/10 blur-3xl"
          />

          {/* Certificate Heading */}
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary-light shadow-[0_4px_12px_rgba(8,13,16,0.12)]">
              <FileCheck2 size={23} strokeWidth={1.5} />
            </span>

            <div>
              <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">
                Laboratory Report
              </p>

              <h3 className="font-heading mt-1 text-base font-bold tracking-tight text-secondary">
                Certificate of Analysis
              </h3>
            </div>
          </div>

          {/* Report Label */}
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/15 bg-primary/5 px-3 py-2">
            <span className="relative flex size-2 shrink-0 items-center justify-center">
              <span className="absolute size-full rounded-full bg-primary opacity-50 motion-safe:animate-ping" />
              <span className="relative size-1.5 rounded-full bg-primary" />
            </span>

            <span className="text-[10px] font-semibold text-primary-dark">
              Sample report layout
            </span>
          </div>

          {/* Animated Report Rows */}
          <ul className="mt-2 divide-y divide-secondary/8">
            {reportRows.map((label, index) => (
              <li
                key={label}
                className="flex items-center justify-between gap-3 py-2.5"
              >
                <span className="text-[11px] font-medium text-secondary/90">
                  {label}
                </span>

                <span
                  className="page-report-check flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-primary/10 text-primary-dark"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <Check size={13} strokeWidth={2} />
                </span>
              </li>
            ))}
          </ul>

          {/* Report Footer */}
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-secondary/10 pt-3">
            <div className="space-y-1.5">
              <div className="h-1.5 w-20 rounded-full bg-primary/30" />
              <div className="h-1.5 w-12 rounded-full bg-secondary/10" />
            </div>

            <span className="text-[10px] font-medium text-muted">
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
        <div className="rounded-[24px] border border-primary/15 bg-linear-to-br from-white to-accent-light p-4 shadow-[0_8px_25px_rgba(8,13,16,0.08)]">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary-light shadow-[0_4px_12px_rgba(8,13,16,0.12)]">
              <MessageCircle size={23} strokeWidth={1.5} />
            </span>

            <div>
              <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">
                Research Questions
              </p>

              <p className="font-heading mt-1 text-sm font-bold text-secondary">
                How can we help?
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main FAQ Card */}
      <div className="page-hero-float absolute top-[29%] left-[2%] z-10 w-[85%] -rotate-3">
        <div className="relative isolate overflow-hidden rounded-[24px] border border-primary/15 bg-linear-to-br from-white via-white to-accent-light p-5 shadow-[0_5px_15px_rgba(8,13,16,0.04),0_20px_45px_-10px_rgba(8,13,16,0.12)]">
          {/* Soft Ambient Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-primary/10 blur-3xl"
          />

          <p className="text-[10px] font-bold tracking-wider text-primary-dark uppercase">
            Frequently Asked
          </p>

          {/* Question & Answer */}
          <div className="mt-3 rounded-xl border border-primary/10 bg-white/90 p-3.5 shadow-[0_3px_10px_rgba(8,13,16,0.03)]">
            <p className="font-heading text-[13px] font-semibold text-secondary">
              What does research use only mean?
            </p>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              Products intended exclusively for scientific and laboratory
              research.
            </p>
          </div>

          {/* Animated Typing Indicator */}
          <div className="mt-3 flex w-fit items-center gap-1.5 rounded-full border border-primary/15 bg-primary/10 px-3 py-2.5">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="page-typing-dot size-1.5 rounded-full bg-primary-dark"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Support Badge */}
      <div className="page-hero-float-reverse absolute right-0 bottom-3 z-20 flex items-center gap-2.5 rounded-full border border-primary/20 bg-white/95 px-4 py-3 shadow-[0_4px_12px_rgba(8,13,16,0.05),0_12px_30px_rgba(8,13,16,0.08)] backdrop-blur-md">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary-light">
          <Headphones size={17} strokeWidth={1.7} />
        </span>

        <span className="text-xs font-semibold text-secondary">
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
        <div className="relative isolate overflow-hidden rounded-[24px] border border-primary/15 bg-linear-to-br from-white via-white to-accent-light p-5 shadow-[0_5px_15px_rgba(8,13,16,0.04),0_20px_45px_-10px_rgba(8,13,16,0.12)]">
          {/* Soft Ambient Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-primary/10 blur-3xl"
          />

          {/* Contact Heading */}
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary-light shadow-[0_4px_12px_rgba(8,13,16,0.12)]">
              <Mail size={24} strokeWidth={1.5} />
            </span>

            <div>
              <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">
                Get in Touch
              </p>

              <h3 className="font-heading mt-1 text-lg font-bold tracking-tight text-secondary">
                Let&apos;s Connect.
              </h3>
            </div>
          </div>

          {/* Contact Form Illustration */}
          <div aria-hidden="true" className="mt-5 space-y-3">
            <div className="flex h-9 items-center rounded-xl border border-primary/15 bg-white/90 px-3 shadow-sm">
              <span className="h-1.5 w-[40%] rounded-full bg-secondary/10" />
            </div>

            <div className="flex h-9 items-center rounded-xl border border-primary/15 bg-white/90 px-3 shadow-sm">
              <span className="h-1.5 w-[55%] rounded-full bg-secondary/10" />
            </div>

            <div className="space-y-2.5 rounded-xl border border-primary/15 bg-white/90 p-3 shadow-sm">
              <div className="h-1.5 w-[85%] rounded-full bg-secondary/10" />
              <div className="h-1.5 w-[65%] rounded-full bg-secondary/10" />
              <div className="h-1.5 w-[40%] rounded-full bg-secondary/10" />
            </div>
          </div>

          {/* Decorative Submit Button */}
          <div
            aria-hidden="true"
            className="mt-4 flex h-7 w-24 items-center justify-center rounded-full bg-secondary shadow-sm"
          >
            <span className="h-1.5 w-12 rounded-full bg-white/70" />
          </div>
        </div>
      </div>

      {/* Floating Support Card */}
      <div className="page-hero-float-reverse absolute right-0 bottom-5 z-20 flex items-center gap-3 rounded-2xl border border-primary/20 bg-white/95 p-3.5 shadow-[0_4px_12px_rgba(8,13,16,0.05),0_12px_30px_rgba(8,13,16,0.08)] backdrop-blur-md">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary-light">
          <MessageCircle size={20} strokeWidth={1.7} />
        </span>

        <div>
          <p className="font-heading text-xs font-bold text-secondary">
            Research Support
          </p>

          <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
            <span className="relative flex size-1.5 shrink-0 items-center justify-center">
              <span className="absolute size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />
              <span className="relative size-full rounded-full bg-primary" />
            </span>
            We&apos;re here to help.
          </p>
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

type HeroVisualKey = keyof typeof HERO_VISUALS;

interface PageHeroProps {
  title: ReactNode;
  highlight?: ReactNode;
  description?: ReactNode;
  features?: string[];
  icon?: HeroVisualKey;
  variant?: HeroVisualKey;
}

export default function PageHero({
  title,
  highlight,
  description,
  features = [],
  icon = "flask",
  variant,
}: PageHeroProps) {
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
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-dark/85 sm:text-[17px] lg:mx-0">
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

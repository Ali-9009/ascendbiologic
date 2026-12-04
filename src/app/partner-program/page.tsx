"use client";

import { handlePointerGlow } from "@/lib/pointer-glow";
import { type CSSProperties, useState } from "react";
import Link from "next/link";

import {
  BarChart3,
  Check,
  FileCheck2,
  Gift,
  Handshake,
  Link2,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

interface CommissionTier {
  name: string;
  rate: number;
  minimum: number;
  range: string;
  perks: string[];
}

const tiers: CommissionTier[] = [
  {
    name: "Associate",
    rate: 10,
    minimum: 0,
    range: "Under $2,500 / month",
    perks: [
      "Personal referral link",
      "Partner creative assets",
      "Available COA access",
    ],
  },
  {
    name: "Partner",
    rate: 12.5,
    minimum: 2500,
    range: "$2,500–$9,999 / month",
    perks: [
      "All Associate benefits",
      "Audience discount code*",
      "Priority partner support",
    ],
  },
  {
    name: "Senior",
    rate: 15,
    minimum: 10000,
    range: "$10,000–$49,999 / month",
    perks: [
      "All Partner benefits",
      "Dedicated account contact",
      "Early product announcements",
    ],
  },
  {
    name: "Laboratory",
    rate: 18,
    minimum: 50000,
    range: "$50,000+ / month",
    perks: [
      "All Senior benefits",
      "Co-branded materials*",
      "Custom volume discussions",
    ],
  },
];

const benefits = [
  {
    icon: BarChart3,
    title: "Performance Insights",
    description:
      "Track referral activity, qualifying sales, and estimated earnings.",
  },
  {
    icon: Link2,
    title: "Personal Referral Link",
    description:
      "Connect your research audience through a dedicated referral link.",
  },
  {
    icon: FileCheck2,
    title: "Research Documentation",
    description: "Access available batch-specific analytical documentation.",
  },
  {
    icon: Gift,
    title: "Brand Resources",
    description:
      "Access approved product imagery and partner marketing materials.",
  },
  {
    icon: Handshake,
    title: "Dedicated Support",
    description:
      "Get assistance with program requirements and partnership inquiries.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Partnerships",
    description:
      "Communicate responsibly within established research-use guidelines.",
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

/* ==========================================
   EARNINGS CALCULATOR
========================================== */

function EarningsCalculator() {
  const [referralSales, setReferralSales] = useState(5000);

  const activeTier =
    [...tiers].reverse().find((tier) => referralSales >= tier.minimum) ||
    tiers[0];

  const commission = (referralSales * activeTier.rate) / 100;

  const percentage = (referralSales / 50000) * 100;

  return (
    <section
      id="earnings"
      aria-labelledby="earnings-heading"
      className="relative mx-auto w-full max-w-[520px] scroll-mt-36"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <div className="relative overflow-hidden rounded-[30px] border border-primary/20 bg-white/85 p-5 shadow-[0_20px_60px_rgba(8,13,16,0.07)] backdrop-blur-xl sm:p-7">
        {/* Top Accent */}

        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-[3px] rounded-full bg-linear-to-r from-transparent via-primary to-transparent"
        />

        {/* Header */}

        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-linear-to-br from-white to-primary/15 text-primary-dark">
              <Wallet size={23} strokeWidth={1.6} />
            </span>

            <div>
              <h2
                id="earnings-heading"
                className="font-heading text-base font-semibold tracking-tight text-dark sm:text-lg"
              >
                Earnings Calculator
              </h2>

              <p className="mt-1 text-xs text-muted">
                Explore your potential
              </p>
            </div>
          </div>

          <span className="rounded-full border border-primary/15 bg-primary/2 px-2.5 py-1.5 text-[9px] font-semibold text-primary-dark">
            Estimate
          </span>
        </header>

        {/* Earnings Display */}

        <div className="hero-glass relative isolate mt-6 overflow-hidden rounded-2xl border border-primary/15 p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="absolute -top-12 -right-12 -z-10 size-48 rounded-full border border-primary/15"
          />

          <div className="flex items-start justify-between gap-3">
            <p className="text-[13px] font-medium text-muted">
              Estimated Monthly Earnings
            </p>

            <TrendingUp
              size={21}
              strokeWidth={1.6}
              className="shrink-0 text-primary-dark"
            />
          </div>

          <p
            aria-live="polite"
            className="font-heading mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-none font-semibold tracking-[-0.055em] text-dark"
          >
            {formatCurrency(commission)}
          </p>
        </div>

        {/* Sales Slider */}

        <div className="mt-7">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="referral-sales"
              className="text-xs font-semibold text-dark sm:text-sm"
            >
              Monthly Referral Sales
            </label>

            <span className="font-heading text-sm font-semibold text-primary-dark sm:text-base">
              {formatCurrency(referralSales)}
            </span>
          </div>

          <input
            id="referral-sales"
            type="range"
            min={0}
            max={50000}
            step={100}
            value={referralSales}
            onChange={(event) => setReferralSales(Number(event.target.value))}
            aria-valuetext={formatCurrency(referralSales)}
            className="partner-range mt-5 w-full"
            style={{
              "--range-progress": `${percentage}%`,
            } as CSSProperties}
          />

          <div className="mt-2 flex justify-between text-[10px] text-muted">
            <span>$0</span>
            <span>$25,000</span>
            <span>$50,000</span>
          </div>
        </div>

        {/* Summary */}

        <dl className="mt-6 grid grid-cols-2 divide-x divide-primary/15 border-t border-primary/10 pt-5">
          <div>
            <dt className="text-[11px] text-muted">Commission Rate</dt>

            <dd className="font-heading mt-1 text-xl font-semibold text-dark">
              {activeTier.rate}%
            </dd>
          </div>

          <div className="pl-5">
            <dt className="text-[11px] text-muted">Partner Level</dt>

            <dd className="font-heading mt-1 text-xl font-semibold text-dark">
              {activeTier.name}
            </dd>
          </div>
        </dl>

        <p className="mt-5 text-[11px] leading-relaxed text-muted">
          Illustrative estimates based on qualifying sales. Actual commissions
          are subject to program approval and terms.
        </p>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER HERO
========================================== */

function PartnerHero() {
  return (
    <header className="hero-glass relative isolate overflow-hidden px-5 py-12 sm:px-8  lg:px-10">
      <div
        aria-hidden="true"
        className="hero-ambient-bg pointer-events-none absolute inset-0 -z-10"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Hero Content */}

        <div data-aos="fade-up" className="text-center lg:text-left">
          <h1 className="section-heading">
            Built on Trust.
            <span className="mt-1 block text-primary">Growing Together.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-[1.9] text-muted sm:text-[17px] lg:mx-0">
            Connect your research community with Ascend Biologics and earn
            commissions through qualifying referrals.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link href="/contact" className="btn-primary">
              Become a Partner
            </Link>

            <a
              href="#commission-tiers"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary/25 bg-white/80 px-6 text-sm font-semibold text-primary-dark transition-colors duration-300 hover:border-primary/50 hover:bg-white sm:h-13 sm:px-8"
            >
              Explore Tiers
            </a>
          </div>

          {/* Compact Highlights */}

          <div className="mt-9 grid max-w-lg grid-cols-3 divide-x divide-primary/20 border-t border-primary/15 pt-6 lg:mt-12">
            <div className="pr-3">
              <p className="font-heading text-2xl font-semibold tracking-tight text-dark sm:text-3xl">
                18%
              </p>

              <p className="mt-1 text-xs text-muted sm:text-[13px]">
                Top Illustrative Rate
              </p>
            </div>

            <div className="px-3">
              <p className="font-heading text-2xl font-semibold tracking-tight text-dark sm:text-3xl">
                04
              </p>

              <p className="mt-1 text-xs text-muted sm:text-[13px]">
                Partner Levels
              </p>
            </div>

            <div className="pl-3">
              <p className="font-heading text-2xl font-semibold tracking-tight text-dark sm:text-3xl">
                01
              </p>

              <p className="mt-1 text-xs text-muted sm:text-[13px]">
                Referral Link
              </p>
            </div>
          </div>
        </div>

        <EarningsCalculator />
      </div>
    </header>
  );
}

/* ==========================================
   COMMISSION CARD
========================================== */

function CommissionCard({
  tier,
  index,
}: {
  tier: CommissionTier;
  index: number;
}) {
  const featured = index === tiers.length - 1;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className={`group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(45,183,176,0.10)] sm:p-6 ${
        featured
          ? "hero-glass border-primary/40"
          : "border-primary/15 bg-white hover:border-primary/30"
      }`}
    >
      {featured && (
        <span
          aria-hidden="true"
          className="absolute inset-x-5 top-0 h-[3px] rounded-full bg-linear-to-r from-primary-dark via-primary to-primary-light"
        />
      )}

      <h3 className="font-heading mt-5 text-2xl font-semibold tracking-tight text-dark">
        {tier.name}
      </h3>

      {/* Rate */}

      <div className="mt-5 flex items-baseline gap-1">
        <span className="font-heading text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.06em] text-primary">
          {tier.rate}
        </span>

        <span className="font-heading text-2xl font-semibold text-primary">
          %
        </span>
      </div>

      <p className="mt-2 text-[15px] text-muted">Commission rate</p>

      {/* Sales Requirement */}

      <div className="mt-5 rounded-xl border border-primary/10 bg-white/70 p-3">
        <p className="text-[13px] font-medium text-muted">Monthly Referral Sales</p>

        <p className="mt-1 text-sm font-semibold text-dark">{tier.range}</p>
      </div>

      {/* Included Benefits */}

      <div className="mt-6 flex-1 border-t border-primary/10 pt-5">
        <p className="text-[11px] font-semibold tracking-widest text-muted uppercase">
          Included Benefits
        </p>

        <ul className="mt-4 space-y-3.5">
          {tier.perks.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-dark/85"
            >
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-dark">
                <Check size={12} strokeWidth={2.2} aria-hidden="true" />
              </span>

              {perk}
            </li>
          ))}
        </ul>
      </div>

      <Link
        href="/contact"
        className={
          featured
            ? "btn-primary mt-7 h-11 w-full px-4 text-sm sm:h-11 sm:px-4"
            : "mt-7 inline-flex h-11 w-full items-center justify-center rounded-full border border-primary/20 bg-primary px-4 text-sm font-semibold text-white transition-colors duration-300 hover:border-primary/40 /2"
        }
      >
        Become a Partner
      </Link>
    </article>
  );
}

/* ==========================================
   COMMISSION TIERS
========================================== */

function CommissionTiers() {
  return (
    <section
      id="commission-tiers"
      aria-labelledby="commission-heading"
      className="scroll-mt-32 px-5 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <header data-aos="fade-up" className="text-center">
          <h2 id="commission-heading" className="section-heading mt-4">
            Grow at Your <span className="text-primary">Own Pace.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted sm:text-[17px]">
            Four illustrative partner levels with increasing commission rates
            and benefits.
          </p>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {tiers.map((tier, index) => (
            <CommissionCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-primary/10 bg-primary/[0.035] p-4">
          <ShieldCheck
            size={18}
            strokeWidth={1.7}
            className="mt-0.5 shrink-0 text-primary-dark"
          />

          <p className="text-[13px] leading-relaxed text-muted">
            Commission rates and benefits are illustrative. Final eligibility,
            rates, discount codes, and partner resources are subject to the
            approved partner agreement.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER BENEFITS
========================================== */

function PartnerBenefits() {
  const handleMouseMove = handlePointerGlow;

  return (
    <section
      aria-labelledby="benefits-heading"
      className="relative overflow-hidden px-5 py-12 sm:px-8 lg:px-10"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}

        <header data-aos="fade-up" className="mx-auto max-w-2xl text-center">
          <h2 id="benefits-heading" className="section-heading mt-4">
            Designed for <span className="text-primary">Your Growth.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted sm:text-[17px]">
            The tools, resources, and support to build a meaningful research
            partnership.
          </p>
        </header>

        {/* Benefits Grid */}

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
              className="h-full min-w-0"
            >
              <article
                onPointerMove={handleMouseMove}
                className="ascend-benefit-card group relative isolate flex h-full min-h-[250px] flex-col rounded-[26px] p-px"
              >
                {/* Animated Border */}

                <span aria-hidden="true" className="ascend-benefit-border" />

                {/* Card Surface */}

                <div className="ascend-benefit-surface relative isolate flex h-full flex-1 flex-col overflow-hidden rounded-[25px] p-6 sm:p-7 lg:p-8">
                  {/* Cursor Spotlight */}

                  <span
                    aria-hidden="true"
                    className="ascend-benefit-spotlight"
                  />

                  {/* Moving Glass Reflection */}

                  <span
                    aria-hidden="true"
                    className="ascend-benefit-reflection"
                  />

                  {/* Decorative Rings */}

                  <div aria-hidden="true" className="ascend-benefit-rings">
                    <span />
                    <span />
                    <span />
                  </div>

                  {/* Top Section */}

                  <div className="relative z-10 flex items-start justify-between">
                    <span className="ascend-benefit-icon">
                      <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Content */}

                  <div className="relative z-10 mt-auto pt-8">
                    <h3 className="font-heading text-xl leading-tight font-semibold tracking-[-0.035em] text-dark transition-colors duration-300 group-hover:text-primary-dark sm:text-[23px]">
                      {title}
                    </h3>

                    <p className="mt-3 max-w-sm text-[15px] leading-[1.8] text-muted">
                      {description}
                    </p>

                    {/* Animated Bottom Accent */}

                    <div
                      aria-hidden="true"
                      className="ascend-benefit-line mt-6"
                    >
                      <span />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   MAIN PAGE
========================================== */

export default function PartnerProgramPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <PartnerHero />
      <CommissionTiers />
      <PartnerBenefits />
    </main>
  );
}

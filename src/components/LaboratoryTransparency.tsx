"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  FileCheck2,
  Fingerprint,
  Check,
  QrCode,
  type LucideIcon,
} from "lucide-react";

interface LabReport {
  name: string;
  strength: string;
  type: string;
  details: [label: string, value: string][];
}

interface VerificationItem {
  icon: LucideIcon;
  title: string;
}

const highlights = [
  {
    value: "5X",
    label: "Batch Testing",
  },
  {
    value: "99%+",
    label: "Peptide Purity",
  },
  {
    value: "USA",
    label: "Laboratory Tested",
  },
  {
    value: "COA",
    label: "Batch Documentation",
  },
];

const reports: LabReport[] = [
  {
    name: "BPC-157",
    strength: "10mg",
    type: "Purity Analysis",
    details: [
      ["Analysis Method", "HPLC"],
      ["Documentation", "Batch-specific"],
      ["Research Use", "Laboratory"],
    ],
  },
  {
    name: "Ipamorelin",
    strength: "10mg",
    type: "Identity Analysis",
    details: [
      ["Analysis Method", "LC-MS"],
      ["Documentation", "Batch-specific"],
      ["Research Use", "Laboratory"],
    ],
  },
  {
    name: "Epithalon",
    strength: "10mg",
    type: "Quality Analysis",
    details: [
      ["Report Type", "COA"],
      ["Documentation", "Batch-specific"],
      ["Research Use", "Laboratory"],
    ],
  },
  {
    name: "Semax",
    strength: "10mg",
    type: "Peptide Analysis",
    details: [
      ["Analysis Method", "HPLC"],
      ["Report Type", "COA"],
      ["Research Use", "Laboratory"],
    ],
  },
];

const verificationItems: VerificationItem[] = [
  {
    icon: ShieldCheck,
    title: "Batch Verification",
  },
  {
    icon: FlaskConical,
    title: "Purity Analysis",
  },
  {
    icon: Fingerprint,
    title: "Identity Testing",
  },
  {
    icon: FileCheck2,
    title: "Transparent Documentation",
  },
  {
    icon: QrCode,
    title: "Product Traceability",
  },
];

/* =====================================
   LABORATORY REPORT CARD
===================================== */

function ReportCard({ report }: { report: LabReport }) {
  return (
    <article className="relative isolate w-[260px] shrink-0 overflow-hidden rounded-[24px] border border-primary/15 bg-linear-to-br from-white via-white to-accent-light p-5 shadow-[0_5px_15px_rgba(8,13,16,0.035),0_15px_35px_-10px_rgba(8,13,16,0.08)] sm:w-[290px] sm:p-6">
      {/* Soft Highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -right-14 -z-10 size-40 rounded-full bg-primary/10 blur-3xl"
      />

      {/* Report Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-primary-dark uppercase">
            Ascend Biologics
          </p>
        </div>

        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary-light shadow-sm">
          <FileCheck2 size={22} strokeWidth={1.5} />
        </span>
      </div>

      {/* Product Name */}
      <h3 className="font-heading mt-3 text-xl font-semibold tracking-tight text-secondary">
        {report.name}
      </h3>

      <div className="mt-2 flex items-center justify-between">
        <span className="rounded-full border border-secondary/10 bg-secondary/5 px-3 py-1 text-xs font-semibold text-secondary">
          {report.strength}
        </span>

        <span className="text-[10px] font-semibold text-primary-dark">
          Sample Layout
        </span>
      </div>

      {/* Illustrative Chromatogram */}
      <div className="relative mt-3 rounded-xl border border-primary/10 bg-white/70 px-2 py-3">
        <svg
          viewBox="0 0 260 85"
          aria-hidden="true"
          className="h-[80px] w-full overflow-visible"
        >
          {/* Chart Grid */}
          {[15, 35, 55, 75].map((y) => (
            <line
              key={y}
              x1="0"
              x2="260"
              y1={y}
              y2={y}
              stroke="var(--color-primary)"
              strokeOpacity="0.13"
              strokeDasharray="4 5"
            />
          ))}

          {/* Chart Fill */}
          <path
            d="M0 72 Q10 69 20 72 T40 71 T60 72 T80 70 T100 72 T120 70 L150 70 Q165 70 172 32 Q178 0 185 32 Q191 70 205 70 L260 70 L260 85 L0 85 Z"
            fill="var(--color-primary)"
            opacity="0.07"
          />

          {/* Chart Line */}
          <path
            d="M0 72 Q10 69 20 72 T40 71 T60 72 T80 70 T100 72 T120 70 L150 70 Q165 70 172 32 Q178 0 185 32 Q191 70 205 70 L260 70"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Report Details */}
      <dl className="mt-4 divide-y divide-secondary/8">
        {report.details.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-3 py-2.5"
          >
            <dt className="text-[11px] text-muted">{label}</dt>

            <dd className="text-right text-[11px] font-semibold text-secondary">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Report Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-primary/15 pt-4">
        <span className="text-[10px] font-medium text-muted">
          Research Documentation
        </span>

        <QrCode
          size={20}
          strokeWidth={1.7}
          className="text-primary-dark"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}

/* =====================================
   VERIFICATION BADGE
===================================== */

function VerificationBadge({ item }: { item: VerificationItem }) {
  const Icon = item.icon;

  return (
    <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-light">
        <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
      </span>

      <span className="text-xs font-semibold whitespace-nowrap text-white sm:text-sm">
        {item.title}
      </span>

      <Check
        size={15}
        strokeWidth={2}
        className="text-primary"
        aria-hidden="true"
      />
    </div>
  );
}

/* =====================================
   MAIN SECTION
===================================== */

export default function LaboratoryTransparency() {
  return (
    <section
      data-pause-offscreen
      aria-labelledby="laboratory-heading"
      className="relative isolate w-full overflow-hidden bg-secondary px-4 py-12 sm:px-6 md:py-14 lg:px-8"
    >
      {/* Dark Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_75%_40%,rgb(45_183_176/12%),transparent_70%),radial-gradient(ellipse_45%_45%_at_10%_90%,rgb(45_183_176/7%),transparent_70%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* Left Content */}
        <div className="min-w-0">
          {/* Heading */}
          <h2
            id="laboratory-heading"
            data-aos="fade-up"
            data-aos-delay="100"
            className="font-heading text-[clamp(2.2rem,4vw,3.7rem)] leading-[1.08] font-semibold tracking-[-0.05em] text-white"
          >
            Quality You Can
            <span className="block text-primary">Independently Verify.</span>
          </h2>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-3 max-w-lg text-[15px] leading-[1.85] text-white/70 sm:text-[17px]"
          >
            Transparency is at the core of Ascend Biologics. Explore our
            laboratory documentation, batch-specific Certificates of Analysis,
            and testing information to make informed research decisions.
          </p>

          {/* Testing Highlights */}
          <dl
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/10 pt-6"
          >
            {highlights.map(({ value, label }) => (
              <div key={label}>
                <dd className="font-heading text-[clamp(1.4rem,2.5vw,2rem)] leading-none font-bold tracking-tight text-primary-light">
                  {value}
                </dd>

                <dt className="mt-2 text-sm font-medium tracking-wide text-white/60 uppercase">
                  {label}
                </dt>
              </div>
            ))}
          </dl>

          {/* CTA */}
          <div data-aos="fade-up" data-aos-delay="300" className="mt-8">
            <Link href="/coa" className="btn-primary group bg-white text-secondary">
              Explore COA Library
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Right Animated Laboratory Reports */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="laboratory-marquee-area relative min-w-0"
        >
          {/* Row 1 — Moving Left */}
          <div className="laboratory-marquee-window overflow-hidden py-4">
            <div className="laboratory-track laboratory-track-left flex w-max">
              {[false, true].map((duplicate) => (
                <div
                  key={String(duplicate)}
                  aria-hidden={duplicate || undefined}
                  className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
                >
                  {reports.map((report) => (
                    <ReportCard key={report.name} report={report} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 — Moving Right */}
          <div className="laboratory-marquee-window overflow-hidden py-3">
            <div className="laboratory-track laboratory-track-right flex w-max">
              {[false, true].map((duplicate) => (
                <div
                  key={String(duplicate)}
                  aria-hidden={duplicate || undefined}
                  className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
                >
                  {verificationItems.map((item) => (
                    <VerificationBadge key={item.title} item={item} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

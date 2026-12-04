"use client";

import Image from "next/image";
import Link from "next/link";
import { QrCode, Hash, ArrowUpRight, ShieldCheck } from "lucide-react";

const verificationSteps = [
  {
    number: "01",
    icon: QrCode,
    title: "Scan & Access",
    description:
      "Simply scan the QR code on your vial to access its laboratory report and detailed testing information.",
  },
  {
    number: "02",
    icon: Hash,
    title: "Match & Verify",
    description:
      "Compare your vial’s batch number with the corresponding COA to verify its testing and quality details.",
  },
];

const snowflakes = Array.from({ length: 45 }, (_, index) => ({
  id: index,
  left: `${(index * 17.3) % 100}%`,
  size: 2 + (index % 4),
  duration: `${5 + (index % 6) * 1.2}s`,
  delay: `-${index * 0.65}s`,
  drift: `${index % 2 === 0 ? 35 : -35}px`,
  opacity: 0.25 + (index % 4) * 0.12,
}));

export default function ProductVerification() {
  return (
    <section
      aria-labelledby="verification-heading"
      className="relative isolate w-full overflow-hidden bg-white px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="hero-ambient-bg pointer-events-none absolute inset-0 -z-10"
      />

      {/* Animated Snowfall */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden"
      >
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="verification-snowflake"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--snow-drift": flake.drift,
              "--snow-opacity": flake.opacity,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
        {/* Product Illustration */}
        <figure
          data-aos="fade-right"
          className="relative flex flex-col items-center justify-center"
        >
          <div className="relative flex h-[240px] w-full max-w-[320px] items-center justify-center sm:h-[300px] lg:h-[390px]">
            {/* Background Circles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 bg-white/20 sm:size-[260px] lg:size-[300px]"
            >
              <span className="absolute inset-5 rounded-full border border-primary/15" />
              <span className="absolute inset-10 rounded-full border border-primary/10" />
            </div>

            {/* Floating Product */}
            <div className="verification-vial relative z-10 h-[90%] w-[65%]">
              <Image
                src="/assets-a/verification-vial.png"
                alt="Example Ascend Biologics vial showing product verification information"
                fill
                sizes="(max-width: 640px) 180px, 240px"
                className="object-contain drop-shadow-[0_20px_25px_rgba(8,13,16,0.15)]"
              />
            </div>

            {/* Floating Verification Badge */}
            <div className="verification-floating-badge absolute right-0 bottom-[15%] z-20 flex items-center gap-2 rounded-2xl border border-primary/20 bg-white/95 p-2.5 shadow-[0_8px_25px_rgba(8,13,16,0.1)] backdrop-blur-md">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary-light">
                <ShieldCheck size={20} strokeWidth={1.7} />
              </span>

              <div>
                <p className="text-[11px] font-bold text-secondary">
                  Batch Verification
                </p>

                <p className="mt-0.5 text-[9px] text-muted">
                  View laboratory reports
                </p>
              </div>
            </div>

            {/* Ground Shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-1/2 h-4 w-[45%] -translate-x-1/2 rounded-full bg-secondary/10 blur-lg"
            />
          </div>

          <figcaption className="mt-3 text-[11px] text-muted italic">
            *For demonstration purposes.
          </figcaption>
        </figure>

        {/* Verification Content */}
        <div className="min-w-0">
          {/* Heading */}
          <h2
            id="verification-heading"
            data-aos="fade-up"
            data-aos-delay="100"
            className="font-heading text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.05em] text-secondary"
          >
            Know Your Product.
            <span className="block text-primary">Verify Every Detail.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-4 max-w-2xl text-sm leading-[1.8] text-secondary/70 sm:text-base"
          >
            Research begins with transparency. Use the information on your
            product label to access its corresponding laboratory documentation
            and review the available testing details.
          </p>

          {/* Verification Steps */}
          <ol className="mt-6 space-y-3 sm:mt-7">
            {verificationSteps.map(
              ({ number, icon: Icon, title, description }, index) => (
                <li
                  key={number}
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 100}
                >
                  <article className="group relative isolate flex items-start gap-3.5 overflow-hidden rounded-2xl border border-primary/15 bg-white p-4 shadow-[0_4px_12px_rgba(8,13,16,0.025),0_10px_25px_-8px_rgba(8,13,16,0.07)] transition-all duration-500 hover:border-primary/40 hover:shadow-[0_12px_30px_rgba(45,183,176,0.12)] sm:items-center sm:gap-5 sm:rounded-[22px] sm:p-5">
                    {/* Soft Corner Highlight */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 -z-10 size-28 rounded-full bg-primary/5 blur-2xl transition-colors duration-500 group-hover:bg-primary/15"
                    />

                    {/* Icon */}
                    <div className="relative flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-accent-light text-primary-dark transition-colors duration-300 group-hover:bg-secondary group-hover:text-primary-light sm:size-14 sm:rounded-2xl">
                      <Icon size={25} strokeWidth={1.6} aria-hidden="true" />

                      <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full border-2 border-white bg-secondary text-[9px] font-bold text-white">
                        {number}
                      </span>
                    </div>

                    {/* Step Content */}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-base font-semibold tracking-tight text-secondary sm:text-lg">
                        {title}
                      </h3>

                      <p className="mt-1.5 text-xs leading-[1.7] text-muted sm:text-[13px]">
                        {description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="hidden shrink-0 text-primary/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-dark sm:block"
                    />
                  </article>
                </li>
              )
            )}
          </ol>

          {/* CTA */}
          <div data-aos="fade-up" data-aos-delay="400" className="mt-6 sm:mt-7">
            <Link href="/coa" className="btn-primary group">
              View Full COA Archive
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

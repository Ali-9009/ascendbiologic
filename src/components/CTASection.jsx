"use client";

import Link from "next/link";
import { ArrowUpRight, FileCheck2 } from "lucide-react";

export default function ResearchCTA() {
  return (
    <section
      aria-labelledby="research-cta-heading"
      className="research-cta-pattern relative isolate w-full overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
        {/* Heading */}
        <h2
          id="research-cta-heading"
          data-aos="fade-up"
          data-aos-delay="100"
          className="font-heading max-w-5xl text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.06] font-semibold tracking-[-0.055em] text-dark"
        >
          Great Research Begins
          <span className="block text-primary-dark">
            With the Right Compounds.
          </span>
        </h2>

        {/* Description */}
        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-dark/65 sm:text-base lg:text-lg"
        >
          Explore our research collection and take the next step in scientific
          discovery with Ascend Biologic.
        </p>

        {/* CTA Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="mt-8 flex flex-nowrap items-center justify-center gap-2 sm:mt-10 sm:gap-3"
        >
          {/* Primary Button */}
          <Link
            href="/shop"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-linear-to-r from-primary-dark to-primary py-1.5 pr-1.5 pl-3 text-sm font-semibold whitespace-nowrap text-white shadow-[0_8px_25px_-8px_var(--color-primary)] transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:gap-5 sm:py-2 sm:pr-2 sm:pl-6"
          >
            Explore Collection
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 transition-colors duration-300 group-hover:bg-white group-hover:text-primary-dark sm:size-10">
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>

          {/* Secondary Button */}
          <Link
            href="/coa"
            className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white bg-white/60 px-3 py-2.5 text-sm font-semibold whitespace-nowrap text-dark shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-white sm:gap-2.5 sm:px-6 sm:py-3.5"
          >
            <FileCheck2 size={18} className="shrink-0 text-primary-dark" />
            View COAs
            <ArrowUpRight
              size={15}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";

export default function ResearchCTA() {
  return (
    <section
      aria-labelledby="research-cta-heading"
      className=" relative isolate w-full overflow-hidden px-5 py-12 sm:px-8 md:py-16"
    >
      <div
        aria-hidden="true"
        className="hero-ambient-bg pointer-events-none absolute inset-0 -z-10"
      />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
        {/* Heading */}
        <h2
          id="research-cta-heading"
          data-aos="fade-up"
          data-aos-delay="100"
          className="font-heading max-w-5xl text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.06] font-semibold tracking-[-0.055em] text-dark"
        >
          Great Research Begins
          <span className="block text-primary">With the Right Compounds.</span>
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
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:mt-10 sm:gap-4"
        >
          <Link href="/shop" className="btn-primary px-5 sm:px-9">
            Explore Collection
          </Link>

          <Link
            href="/coa"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-white/80 px-5 text-sm font-semibold whitespace-nowrap text-dark shadow-[0_3px_12px_rgba(45,183,176,0.06)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white hover:shadow-[0_0_20px_rgba(45,183,176,0.15)] active:scale-[0.98] sm:h-13 sm:px-9"
          >
            View COAs
          </Link>
        </div>
      </div>
    </section>
  );
}

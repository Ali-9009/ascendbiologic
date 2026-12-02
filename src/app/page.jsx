import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import Hero from "@/components/Hero";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <main>
      {/* <section
        aria-labelledby="hero-heading"
        className="relative h-[calc(100svh-110px)] w-full overflow-hidden bg-[#EAF7FA] sm:h-[calc(100svh-115px)] lg:h-[calc(100svh-110px)]"
      >
        <div className="absolute inset-0">
          <Image
            src="/assets-a/hero-mobile.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-cover object-bottom lg:hidden"
          />

          <Image
            src="/assets-a/hero.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 100vw, 1px"
            className="hidden object-cover object-center lg:block"
          />
        </div>

        <div className="relative z-10 mx-auto h-full w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-full w-full flex-col items-center justify-start pt-12 text-center sm:pt-10 md:pt-12 lg:items-start lg:justify-center lg:py-0 lg:text-left">
            <header className="relative z-30 mx-auto w-full max-w-[680px] text-center lg:mx-0 lg:text-left">
              <div className="hero-reveal-badge">
                <Link href="/coa" className="hero-testing-pill group">
                  <span className="hero-testing-shine" aria-hidden="true" />

                  <span className="hero-testing-count">
                    <span className="font-heading text-xl leading-none font-bold tracking-tighter sm:text-2xl">
                      5X
                    </span>
                  </span>

                  <span className="flex flex-col items-start gap-1.5 pr-4 pl-1">
                    <span className="font-heading text-xs leading-none font-bold tracking-tight text-dark sm:text-sm">
                      Testing
                    </span>

                    <span className="text-[10px] font-medium text-primary-dark sm:text-[11px]">
                      For all batches
                    </span>
                  </span>
                </Link>
              </div>

              <h1
                id="hero-heading"
                className="font-heading mt-5 text-[clamp(2.25rem,5.2vw,5rem)] leading-[1.04] font-bold tracking-[-0.055em] text-dark sm:mt-6"
              >
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="hero-heading-line block">
                    Beyond Precision.
                  </span>
                </span>

                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="hero-heading-line block text-primary">
                    Built for Discovery.
                  </span>
                </span>
              </h1>

              <p className="hero-reveal-description mx-auto mt-4 max-w-[490px] text-sm leading-[1.8] text-dark/70 sm:text-base lg:mx-0 lg:mt-6 lg:text-lg">
                Explore research peptides with a focus on quality, transparency,
                and the pursuit of scientific discovery.
              </p>

              <div className="mt-6 flex flex-nowrap items-center justify-center gap-2.5 sm:gap-4 lg:mt-8 lg:justify-start">
                <div className="hero-reveal-button">
                  <Link href="/shop" className="btn-primary">
                    Explore Peptides
                  </Link>
                </div>

                <div className="hero-reveal-button">
                  <Link
                    href="/coa"
                    className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-primary-dark/30 bg-white/50 px-4 text-sm font-semibold whitespace-nowrap text-dark backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary-dark hover:bg-white sm:h-13 sm:gap-3 sm:px-6"
                  >
                    View COAs
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>
            </header>
          </div>
        </div>
      </section> */}

      <section
        aria-labelledby="hero-heading"
        className="relative isolate h-[calc(100svh-110px)] w-full overflow-hidden bg-accent-light sm:h-[calc(100svh-115px)] lg:h-[calc(100svh-110px)]"
      >
        {/* Background Images */}
        <div className="absolute inset-0 -z-20 overflow-hidden">
          {/* Mobile + Tablet */}
          <Image
            src="/assets-a/hero-mobile.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-cover object-bottom lg:hidden"
          />

          {/* Desktop — Slightly Zoomed */}
          <Image
            src="/assets-a/hero.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 100vw, 1px"
            className="hidden origin-right scale-[1.06] object-cover object-right lg:block"
          />
        </div>

        {/* Desktop White Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden bg-linear-to-r from-white/90 from-0% via-white/45 via-35% to-transparent to-65% lg:block"
        />

        {/* Subtle Mobile Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-white/40 via-transparent to-transparent lg:hidden"
        />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto h-full w-full max-w-7xl px-4 sm:px-6 lg:px-0">
          <div className="flex h-full w-full flex-col items-center justify-start pt-12 text-center sm:pt-10 md:pt-12 lg:items-start lg:justify-center lg:py-0 lg:text-left">
            <header className="relative z-30 mx-auto w-full max-w-[580px] text-center lg:mx-0 lg:text-left">
              {/* Premium Testing Pill */}
              <div className="hero-reveal-badge">
                <Link href="/coa" className="hero-testing-pill group">
                  <span className="hero-testing-shine" aria-hidden="true" />

                  <span className="hero-testing-count">
                    <span className="font-heading text-xl leading-none font-bold tracking-tighter sm:text-2xl">
                      5X
                    </span>
                  </span>

                  <span className="flex flex-col items-start gap-1.5 pr-4 pl-1">
                    <span className="font-heading text-xs leading-none font-bold tracking-tight text-secondary sm:text-sm">
                      Testing
                    </span>

                    <span className="text-[10px] font-medium text-primary-dark sm:text-[11px]">
                      For all batches
                    </span>
                  </span>
                </Link>
              </div>

              {/* Animated Heading */}
              <h1
                id="hero-heading"
                className="font-heading mt-5 text-[clamp(2.5rem,7vw,3.5rem)] lg:text-[clamp(2rem,4.2vw,4rem)] leading-[1.08] font-bold tracking-[-0.055em] text-secondary sm:mt-6"
              >
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="hero-heading-line block">
                    Beyond Precision.
                  </span>
                </span>

                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="hero-heading-line block text-primary">
                    Built for Discovery.
                  </span>
                </span>
              </h1>

              {/* Description */}
              <p className="hero-reveal-description mx-auto mt-4 max-w-[440px] text-sm leading-[1.8] text-secondary/70 sm:text-base lg:mx-0 lg:mt-5">
                Explore research peptides with a focus on quality, transparency,
                and the pursuit of scientific discovery.
              </p>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-nowrap items-center justify-center gap-2.5 sm:gap-3 lg:mt-7 lg:justify-start">
                <div className="hero-reveal-button">
                  <Link href="/shop" className="btn-primary">
                    Explore Peptides
                  </Link>
                </div>

                <div className="hero-reveal-button">
                  <Link
                    href="/coa"
                    className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-secondary/15 bg-white/70 px-4 text-sm font-semibold whitespace-nowrap text-secondary backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:bg-white hover:shadow-lg motion-reduce:transform-none sm:h-13 sm:gap-3 sm:px-6"
                  >
                    View COAs
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>
            </header>
          </div>
        </div>
      </section>

      <ProductGrid />

      <WhyChooseUs />

      <section
        aria-labelledby="research-use-heading"
        className="relative overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-10">
          {/* Content */}
          <div data-aos="fade-right">
            <h2 id="research-use-heading" className="section-heading">
              Research Use <span className="text-primary">Only.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-[1.85] text-muted sm:text-base">
              <p>
                Every serious peptide supplier clearly communicates the{" "}
                <strong className="font-semibold text-dark">
                  Research Use Only (RUO)
                </strong>{" "}
                designation to ensure responsible handling and compliance within
                the scientific community.
              </p>

              <p>
                All products offered by{" "}
                <strong className="font-semibold text-primary-dark">
                  Ascend Biologics
                </strong>{" "}
                are intended strictly for{" "}
                <strong className="font-semibold text-dark">
                  laboratory research purposes.
                </strong>{" "}
                These materials are not for human consumption and are not
                intended for diagnostic, therapeutic, or medical use.
              </p>

              <p>
                By purchasing from our website, customers confirm that they are{" "}
                <strong className="font-semibold text-dark">
                  qualified researchers, laboratories, or research institutions
                </strong>{" "}
                and fully understand the research-use-only designation
                associated with these products.
              </p>
            </div>

            <Link href="/shop" className="btn-primary mt-3">
              View Research Products
            </Link>
          </div>

          {/* Research Image */}
          <div
            data-aos="fade-left"
            className="relative mx-auto w-full max-w-[540px]"
          >
            <div className="relative aspect-[1.12/1] overflow-hidden rounded-[26px] border border-primary/10 bg-accent-light shadow-[0_20px_55px_-20px_rgba(45,183,176,0.25)] sm:rounded-[34px]">
              <Image
                src="/assets-a/reseach-use-1.png"
                alt="Ascend Biologics laboratory research"
                fill
                sizes="(max-width: 1023px) 90vw, 540px"
                className="object-cover"
              />
            </div>

            {/* Research Use Badge */}
            <div className="research-badge absolute -top-3 -left-3 z-10 flex size-[100px] flex-col items-center justify-center rounded-full border-[4px] border-white bg-linear-to-br from-[#a1f2ed] via-[#65dcd5] to-primary text-center text-dark shadow-[0_8px_25px_rgba(45,183,176,0.25)] sm:size-[130px]">
              {/* Rotating Outer Ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-full border-2 border-dashed border-primary/60 motion-safe:animate-[spin_18s_linear_infinite]"
              />

              {/* Inner Glass Ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-full border border-white/60"
              />

              <ShieldCheck
                strokeWidth={1.5}
                className="size-7 text-primary-dark sm:size-9"
                aria-hidden="true"
              />

              <span className="mt-1.5 text-[10px] leading-tight font-bold tracking-wider uppercase sm:text-xs">
                Research
                <br />
                Use Only
              </span>
            </div>
          </div>
        </div>
      </section>

      <CardSlider />

      <HowItWork />

      <USShippingCoverage />

      <Faqs />

      <CTASection />
    </main>
  );
}

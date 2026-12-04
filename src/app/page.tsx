import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import Hero from "@/components/Hero";
import HeroTrustPoints from "@/components/HeroTrustPoints";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductVerification from "@/components/ProductVerification";
import LaboratoryTransparency from "@/components/LaboratoryTransparency";

export default function HomePage() {
  return (
    <main>
      <section
        aria-labelledby="hero-heading"
        data-pause-offscreen
        className="relative isolate h-[min(42rem,calc(100svh_-_126px_-_env(safe-area-inset-bottom)))] w-full overflow-hidden bg-accent-light sm:h-[calc(100svh-127px)] lg:h-[calc(100svh-110px)]"
      >
        {/* Background Images */}
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <div className="absolute inset-0 -z-20 overflow-hidden">
            {/* Mobile + Tablet */}
            <Image
              src="/assets-a/hero-mobile.png"
              alt=""
              fill
              priority
              quality={100}
              sizes="100vw"
              className="object-cover object-bottom lg:hidden"
            />

            {/* Desktop */}
            <Image
              src="/assets-a/hero.png"
              alt=""
              fill
              priority
              quality={100}
              sizes="100vw"
              className="hidden object-cover object-center lg:block"
            />
          </div>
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
          <div className="flex h-full w-full flex-col items-center justify-start pt-3 text-center sm:pt-10 md:pt-12 lg:items-start lg:justify-center lg:py-0 lg:text-left">
            <header className="relative z-30 mx-auto w-full max-w-[640px] shrink-0 text-center lg:mx-0 lg:text-left">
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
                className="font-heading mt-2 text-[clamp(1.9rem,8.8vw,2.5rem)] leading-[1.05] sm:text-[clamp(2.75rem,8vw,3.85rem)] font-extrabold tracking-[-0.055em] text-secondary sm:mt-6 lg:text-[clamp(2.4rem,4.9vw,4.6rem)]"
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
              <p className="hero-reveal-description mx-auto mt-2 max-w-[480px] text-sm leading-[1.45] text-secondary/90 sm:mt-4 sm:text-lg sm:leading-[1.75] lg:mx-0 lg:mt-5 lg:text-[19px]">
                Explore research peptides with a focus on quality, transparency,
                and the pursuit of scientific discovery.
              </p>

              {/* CTA Buttons */}
              <div className="mt-3 flex flex-nowrap items-center justify-center gap-2.5 sm:mt-6 sm:gap-3 lg:mt-7 lg:justify-start">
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

              {/* Trust Points */}
              <div className="hero-reveal-button">
                <HeroTrustPoints />
              </div>
            </header>

            {/* Animated Product Composition */}
            <div className="relative mx-auto mt-3 min-h-0 w-full max-w-[360px] flex-1 max-sm:max-h-[min(16rem,68vw)] sm:mt-6 sm:max-w-[480px] lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:h-[85%] lg:max-h-[540px] lg:w-[49%] lg:max-w-[600px] lg:-translate-y-1/2">
              <Hero />
            </div>
          </div>
        </div>
      </section>

      <ProductGrid />

      <WhyChooseUs />

      <section
        aria-labelledby="research-banner-heading"
        className="px-4 py-12 sm:px-6 md:py-16 lg:px-8"
      >
        <div className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-primary/10 bg-surface shadow-[0_8px_35px_rgba(8,13,16,0.05)]">
          <picture>
            <source
              media="(min-width: 1024px)"
              srcSet="/assets-a/research-banner-desktop.webp"
            />
            <img
              src="/assets-a/research-banner-mobile.webp"
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-bottom lg:object-right"
            />
          </picture>

          {/* Content */}
          <div className="relative z-10 flex w-full flex-col items-start px-6 pt-10 pb-[max(80vw,300px)] sm:px-10 sm:pt-12 md:px-12 md:pt-14 lg:min-h-[calc(30rem_+_50px)] lg:justify-center lg:px-16 lg:py-14">
            <div className="w-full max-w-[520px]">
              {/* Heading */}
              <h2
                id="research-banner-heading"
                data-aos="fade-up"
                className="section-heading"
              >
                Elevate Your
                <br />
                <span className="text-primary">Research.</span>
              </h2>

              {/* Description */}
              <p
                data-aos="fade-up"
                data-aos-delay="100"
                className="mt-4 max-w-[420px] text-[15px] leading-[1.85] text-secondary/90 sm:text-[17px]"
              >
                Discover research peptides designed for scientific exploration,
                with a focus on precision, quality, and transparent laboratory
                documentation.
              </p>

              {/* CTA */}
              <div data-aos="fade-up" data-aos-delay="200" className="mt-6">
                <Link href="/shop" className="btn-primary group">
                  Explore Collection
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CardSlider />

      <HowItWork />

      <ProductVerification />

      <USShippingCoverage />

      <LaboratoryTransparency />

      <Faqs />

      <CTASection />
    </main>
  );
}

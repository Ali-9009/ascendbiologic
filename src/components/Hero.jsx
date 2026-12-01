"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  FileCheck2,
  Truck,
  Check,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    icon: FlaskConical,
    title: "Research Grade",
    description: "Laboratory Use Only",
  },
  {
    icon: FileCheck2,
    title: "Batch COAs",
    description: "Documentation",
  },
  {
    icon: Truck,
    title: "US Shipping",
    description: "Nationwide Delivery",
  },
];

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
            duration: 1,
          },
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top 85%",
            once: true,
          },
        });

        // Research Badge
        timeline.from(".hero-reveal-badge", {
          autoAlpha: 0,
          y: 25,
          scale: 0.95,
          duration: 0.7,
        });

        // Heading Lines
        timeline.from(
          ".hero-heading-line",
          {
            yPercent: 110,
            autoAlpha: 0,
            stagger: 0.14,
            duration: 1.15,
            ease: "power4.out",
          },
          "-=0.4"
        );

        // Description
        timeline.from(
          ".hero-reveal-description",
          {
            autoAlpha: 0,
            y: 30,
            duration: 0.8,
          },
          "-=0.75"
        );

        // CTA Buttons
        timeline.from(
          ".hero-reveal-button",
          {
            autoAlpha: 0,
            y: 22,
            stagger: 0.12,
            duration: 0.8,
          },
          "-=0.55"
        );

        // Center Product
        timeline.from(
          ".hero-product-center",
          {
            autoAlpha: 0,
            y: 100,
            scale: 0.8,
            duration: 1.4,
            ease: "power3.out",
          },
          0.3
        );

        // Left Product
        timeline.from(
          ".hero-product-left",
          {
            autoAlpha: 0,
            x: 100,
            y: 65,
            rotation: 12,
            scale: 0.85,
            duration: 1.3,
            ease: "power3.out",
          },
          0.6
        );

        // Right Product
        timeline.from(
          ".hero-product-right",
          {
            autoAlpha: 0,
            x: -100,
            y: 65,
            rotation: -12,
            scale: 0.85,
            duration: 1.3,
            ease: "power3.out",
          },
          0.75
        );

        // Research Highlights
        timeline.from(
          ".hero-reveal-highlight",
          {
            autoAlpha: 0,
            y: 20,
            stagger: 0.12,
            duration: 0.7,
          },
          "-=0.65"
        );
      },
      heroRef.current
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="hero-glass relative isolate flex min-h-[calc(100svh-120px)] overflow-hidden lg:min-h-[calc(100svh-128px)]"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-350 flex-1 grid-cols-1 items-center gap-5 px-5 pt-10 pb-0 sm:px-8 sm:pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:px-10 lg:py-8 xl:px-12">
        {/* LEFT — HERO CONTENT */}
        <header className="relative z-30 mx-auto w-full max-w-[680px] text-center lg:mx-0 lg:text-left">
          {/* Premium Testing Pill */}

          <div className="hero-reveal-badge">
            <Link href="/coa" className="hero-testing-pill group">
              <span className="hero-testing-shine" aria-hidden="true" />

              <span className="hero-testing-count">
                <ShieldCheck size={18} strokeWidth={1.8} aria-hidden="true" />

                <span className="font-heading text-xl leading-none font-bold tracking-tighter sm:text-2xl">
                  2X
                </span>
              </span>

              <span className="flex flex-col items-start gap-1.5 pr-4 pl-1">
                <span className="font-heading text-xs leading-none font-bold tracking-tight text-dark sm:text-sm">
                  Quality Tested
                </span>

                <span className="flex items-center gap-2 text-[10px] font-medium text-primary-dark sm:text-[11px]">
                  Purity
                  <span className="size-1 rounded-full bg-primary" />
                  Quantity
                </span>
              </span>
            </Link>
          </div>

          {/* Animated Heading */}

          <h1
            id="hero-heading"
            className="font-heading mt-5 text-[clamp(2.25rem,5.2vw,5rem)] leading-[1.04] font-bold tracking-[-0.055em] text-dark sm:mt-6"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-heading-line block">Beyond Precision.</span>
            </span>

            <span className="block overflow-hidden pb-[0.08em]">
              <span className="hero-heading-line block text-primary">
                Built for Discovery.
              </span>
            </span>
          </h1>

          {/* Description */}

          <p className="hero-reveal-description mx-auto mt-4 max-w-[490px] text-sm leading-[1.8] text-dark/70 sm:text-base lg:mx-0 lg:mt-6 lg:text-lg">
            Explore research peptides with a focus on quality, transparency, and
            the pursuit of scientific discovery.
          </p>

          {/* CTA Buttons */}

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

          {/* Research Highlights */}

          <ul className="mx-auto mt-8 hidden max-w-[650px] grid-cols-3 gap-5 lg:mx-0 lg:mt-10 lg:grid xl:gap-7">
            {highlights.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="hero-reveal-highlight group flex min-w-0 items-center gap-3"
              >
                {/* Premium Glass Icon */}
                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-linear-to-br from-white via-accent-light to-primary/15 text-primary-dark shadow-[inset_0_2px_3px_rgba(255,255,255,0.9),0_5px_15px_rgba(45,183,176,0.08)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-[-6deg] group-hover:border-primary/40 group-hover:shadow-[0_8px_25px_rgba(45,183,176,0.2)] xl:size-13">
                  <Icon
                    size={23}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  />
                </span>

                {/* Highlight Content */}
                <div className="min-w-0">
                  <p className="font-heading text-[13px] leading-tight font-semibold tracking-tight text-dark transition-colors duration-300 group-hover:text-primary-dark xl:text-[15px]">
                    {title}
                  </p>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted xl:text-xs">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </header>

        {/* RIGHT — PRODUCT SHOWCASE */}

        <figure className="relative mx-auto w-full min-w-0 max-w-[640px] self-end lg:max-w-none lg:self-center">
          <div className="relative h-[clamp(280px,85vw,400px)] w-full sm:h-[440px] lg:h-[clamp(380px,65svh,650px)]">
            {/* Left Product */}

            <div className="hero-product-left absolute bottom-[7%] left-[1%] z-10 h-[85%] w-[46%] sm:left-[2%] lg:left-0">
              <div className="hero-vial-left relative size-full">
                <Image
                  src="/prod-pngs/tb-trans.png"
                  alt="TB-500 research peptide vial"
                  fill
                  priority
                  sizes="(max-width: 640px) 46vw, (max-width: 1023px) 290px, 23vw"
                  className="object-contain object-bottom drop-shadow-[0_18px_20px_rgba(0,0,0,0.15)]"
                />
              </div>
            </div>

            {/* Right Product */}

            <div className="hero-product-right absolute right-[1%] bottom-[7%] z-10 h-[85%] w-[46%] sm:right-[2%] lg:right-0">
              <div className="hero-vial-right relative size-full">
                <Image
                  src="/prod-pngs/tir-trans.png"
                  alt="Tirzepatide research peptide vial"
                  fill
                  priority
                  sizes="(max-width: 640px) 46vw, (max-width: 1023px) 290px, 23vw"
                  className="object-contain object-bottom drop-shadow-[0_18px_20px_rgba(0,0,0,0.15)]"
                />
              </div>
            </div>

            {/* Center Product */}

            <div className="hero-product-center absolute bottom-[2%] left-[23%] z-20 h-[96%] w-[54%]">
              <div className="hero-vial-center relative size-full">
                <Image
                  src="/prod-pngs/tes-trans.png"
                  alt="Tesamorelin research peptide vial"
                  fill
                  priority
                  sizes="(max-width: 640px) 54vw, (max-width: 1023px) 340px, 27vw"
                  className="object-contain object-bottom drop-shadow-[0_22px_25px_rgba(0,0,0,0.18)]"
                />
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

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
      className="relative isolate flex min-h-[calc(100svh-120px)] overflow-hidden bg-white lg:min-h-[calc(100svh-128px)]"
    >
      {/* Ambient Mesh Background */}
      <div
        aria-hidden="true"
        className="hero-ambient-bg pointer-events-none absolute inset-0 -z-10"
      />

      {/* Existing Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-350 flex-1 grid-cols-1 items-center gap-5 px-5 pt-10 pb-0 sm:px-8 sm:pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:px-10 lg:py-8 xl:px-12">
        {/* LEFT — HERO CONTENT */}
       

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

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const vials = [
  {
    src: "/prod-pngs/tb-trans.png",
    position: "left-[1%] bottom-0 z-10 h-[76%] w-[29%]",
    rotation: -20,
  },
  {
    src: "/prod-pngs/tir-trans.png",
    position: "left-[17%] bottom-0 z-20 h-[89%] w-[29%]",
    rotation: -10,
  },
  {
    src: "/prod-pngs/sem-trans.png",
    position: "left-[35%] bottom-0 z-30 h-full w-[30%]",
    rotation: 0,
  },
  {
    src: "/prod-pngs/tes-trans.png",
    position: "right-[17%] bottom-0 z-20 h-[89%] w-[29%]",
    rotation: 10,
  },
  {
    src: "/prod-pngs/sel-trans.png",
    position: "right-[1%] bottom-0 z-10 h-[76%] w-[29%]",
    rotation: 20,
  },
];

export default function ResearchCTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        // Heading Reveal
        timeline.from(".research-cta-heading-line", {
          yPercent: 110,
          duration: 0.85,
          stagger: 0.14,
        });

        // Description Reveal
        timeline.from(
          ".research-cta-description",
          {
            y: 25,
            autoAlpha: 0,
            duration: 0.65,
          },
          "-=0.45"
        );

        // Buttons Reveal
        timeline.from(
          ".research-cta-button",
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.12,
          },
          "-=0.4"
        );

        // Product Vials Reveal
        timeline.from(
          ".research-cta-vial",
          {
            y: 120,
            scale: 0.85,
            autoAlpha: 0,
            duration: 1.1,
            stagger: {
              each: 0.12,
              from: "center",
            },
          },
          "-=0.35"
        );

        // Continuous Gentle Floating
        timeline.add(() => {
          gsap.to(".research-cta-vial", {
            y: -10,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
              each: 0.25,
              from: "center",
            },
          });
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="research-cta-heading"
      className="relative isolate w-full overflow-hidden bg-white px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="hero-ambient-bg pointer-events-none absolute inset-0 -z-10"
      />

      {/* Subtle Bottom Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-transparent via-transparent to-primary/10"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        {/* Heading */}
        <h2
          id="research-cta-heading"
          className="font-heading max-w-5xl text-[clamp(2.1rem,4.5vw,4rem)] leading-[1.08] font-semibold tracking-[-0.055em] text-secondary"
        >
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="research-cta-heading-line block">
              Great Research Begins
            </span>
          </span>

          <span className="block overflow-hidden pb-[0.08em]">
            <span className="research-cta-heading-line block text-primary">
              With the Right Compounds.
            </span>
          </span>
        </h2>

        {/* Description */}
        <p className="research-cta-description mx-auto mt-4 max-w-xl text-[15px] leading-[1.8] text-secondary/90 sm:mt-5 sm:text-[17px]">
          Explore our research collection and take the next step in scientific
          discovery with Ascend Biologics.
        </p>

        {/* CTA Buttons */}
        <div className="mt-6 flex flex-nowrap items-center justify-center gap-2 sm:mt-8 sm:gap-4">
          <div className="research-cta-button">
            <Link
              href="/shop"
              className="btn-primary gap-1.5 px-4 sm:gap-2 sm:px-9"
            >
              Explore Collection
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="research-cta-button">
            <Link
              href="/coa"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-full border border-secondary/15 bg-white/80 px-4 text-sm font-semibold whitespace-nowrap text-secondary shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/40 hover:bg-white hover:shadow-md sm:h-13 sm:gap-2 sm:px-8"
            >
              View COAs
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Product Vials */}
        <figure
          aria-hidden="true"
          className="pointer-events-none relative mt-6 h-[200px] w-full max-w-[820px] origin-bottom scale-[0.9] select-none sm:mt-12 sm:h-[340px] sm:scale-100 md:h-[400px] lg:mt-14 lg:h-[460px]"
        >
          {vials.map((vial) => (
            <div
              key={vial.src}
              className={`research-cta-vial absolute ${vial.position}`}
            >
              <div
                className="relative size-full origin-bottom"
                style={{
                  transform: `rotate(${vial.rotation}deg)`,
                }}
              >
                <Image
                  src={vial.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 28vw, (max-width: 1024px) 25vw, 250px"
                  className="object-contain object-bottom drop-shadow-[0_12px_15px_rgba(8,13,16,0.15)]"
                />
              </div>
            </div>
          ))}
        </figure>
      </div>
    </section>
  );
}

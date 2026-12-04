"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroProducts() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(containerRef);

        const floating = gsap.timeline({
          paused: true,
          defaults: {
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          },
        });

        // Independent Floating Animations
        floating
          .to(
            select(".hero-vial-main-inner"),
            {
              y: -12,
              duration: 3.2,
            },
            0
          )
          .to(
            select(".hero-vial-left-inner"),
            {
              y: -9,
              rotation: -10,
              duration: 2.8,
            },
            0.15
          )
          .to(
            select(".hero-vial-right-inner"),
            {
              y: -15,
              rotation: 10,
              duration: 3.5,
            },
            0.3
          );

        // Entrance Animation
        const entrance = gsap.timeline({
          scrollTrigger: {
            trigger:
              containerRef.current.closest("section") || containerRef.current,
            start: "top 85%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
          onComplete: () => floating.play(),
        });

        entrance
          .fromTo(
            select(".hero-vial-main"),
            {
              y: 45,
              scale: 0.92,
              autoAlpha: 0,
            },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 1.15,
            },
            0
          )
          .fromTo(
            select(".hero-vial-left"),
            {
              x: 35,
              y: 30,
              scale: 0.92,
              autoAlpha: 0,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 1.25,
            },
            0.15
          )
          .fromTo(
            select(".hero-vial-right"),
            {
              x: -35,
              y: 30,
              scale: 0.92,
              autoAlpha: 0,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 1.25,
            },
            0.25
          );
      },
      containerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <figure
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto h-full min-h-0 w-full max-w-[600px] select-none"
    >
      {/* Left Product */}
      <div className="hero-vial-left absolute bottom-[15%] left-[3%] z-10 h-[77%] w-[37%]">
        <div
          className="hero-vial-left-inner relative size-full origin-center"
          style={{ transform: "rotate(-12deg)" }}
        >
          <Image
            src="/prod-pngs/tb-trans.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 32vw, (max-width: 1023px) 28vw, 225px"
            className="object-contain object-bottom drop-shadow-[0_10px_15px_rgba(8,13,16,0.10)]"
          />
        </div>
      </div>

      {/* Right Product */}
      <div className="hero-vial-right absolute right-[3%] bottom-[15%] z-10 h-[77%] w-[37%]">
        <div
          className="hero-vial-right-inner relative size-full origin-center"
          style={{ transform: "rotate(12deg)" }}
        >
          <Image
            src="/prod-pngs/tes-trans.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 32vw, (max-width: 1023px) 28vw, 225px"
            className="object-contain object-bottom drop-shadow-[0_10px_15px_rgba(8,13,16,0.10)]"
          />
        </div>
      </div>

      {/* Main Center Product */}
      <div className="hero-vial-main absolute bottom-[3%] left-[30%] z-20 h-[94%] w-[40%]">
        <div className="hero-vial-main-inner relative size-full">
          <Image
            src="/prod-pngs/sem-trans.png"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 36vw, (max-width: 1023px) 30vw, 240px"
            className="object-contain object-bottom drop-shadow-[0_15px_20px_rgba(8,13,16,0.14)]"
          />
        </div>
      </div>
    </figure>
  );
}

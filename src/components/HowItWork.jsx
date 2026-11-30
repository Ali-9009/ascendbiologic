"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Order Placed",
    description: "Select your products and complete checkout.",
    icon: "/icons/order.json",
    x: 10,
    y: 30,
  },
  {
    number: "02",
    title: "Order Review",
    description: "We review your order before processing.",
    icon: "/icons/varified.json",
    x: 30,
    y: 70,
  },
  {
    number: "03",
    title: "Carefully Packed",
    description: "Your products are securely prepared and packed.",
    icon: "/icons/package.json",
    x: 50,
    y: 30,
  },
  {
    number: "04",
    title: "Order Dispatched",
    description: "Your package is handed to the shipping carrier.",
    icon: "/icons/truck.json",
    x: 70,
    y: 70,
  },
  {
    number: "05",
    title: "Track Your Order",
    description: "Receive tracking details when available.",
    icon: "/icons/location.json",
    x: 90,
    y: 30,
  },
];

/* =====================================
   CURVED CONNECTION PATHS
===================================== */

const desktopPaths = [
  "M 120 150 C 245 150, 235 350, 360 350",
  "M 360 350 C 485 350, 475 150, 600 150",
  "M 600 150 C 725 150, 715 350, 840 350",
  "M 840 350 C 965 350, 955 150, 1080 150",
];

const mobilePaths = [
  "M 100 90 C 100 190, 300 190, 300 290",
  "M 300 290 C 300 390, 100 390, 100 490",
  "M 100 490 C 100 590, 300 590, 300 690",
  "M 300 690 C 300 790, 100 790, 100 890",
];

/* =====================================
   ANIMATED SVG CONNECTIONS
===================================== */

function JourneyLines({ mobile = false }) {
  const paths = mobile ? mobilePaths : desktopPaths;

  return (
    <svg
      viewBox={mobile ? "0 0 400 980" : "0 0 1200 500"}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      {paths.map((path, index) => (
        <g key={index}>
          {/* Subtle Background Connection */}
          <path
            d={path}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="1.5"
            opacity="0.12"
            vectorEffect="non-scaling-stroke"
          />

          {/* GSAP Animated Connection */}
          <path
            d={path}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="journey-line"
          />

          {/* Continuously Moving Particle */}
          <g className="journey-particle motion-reduce:hidden">
            <circle r="8" fill="var(--color-primary)" opacity="0.12" />

            <circle r="3.5" fill="var(--color-primary-dark)" />

            <animateMotion
              path={path}
              dur="3s"
              begin={`${index * -0.65}s`}
              repeatCount="indefinite"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}

/* =====================================
   CIRCULAR JOURNEY CHECKPOINT
===================================== */

function JourneyCheckpoint({ step }) {
  return (
    <div className="group relative flex shrink-0 items-center justify-center">
      {/* Outer Rotating Circle */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-full border border-dashed border-primary/30 motion-safe:animate-[spin_22s_linear_infinite]"
      >
        <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />

        <span className="absolute right-0 bottom-1/4 size-1.5 rounded-full bg-primary-dark" />
      </div>

      {/* Secondary Orbit */}
      <div
        aria-hidden="true"
        className="absolute -inset-1.5 rounded-full border border-primary/15"
      />

      {/* Main Glass Circle */}
      <div className="hero-glass relative isolate flex size-22 items-center justify-center overflow-hidden rounded-full border border-primary/20 shadow-sm transition-transform duration-500 group-hover:scale-105 sm:size-28 lg:size-32 xl:size-36">
        {/* Animated Border */}
        <span
          aria-hidden="true"
          className="feature-snake-border pointer-events-none absolute inset-0 z-20 rounded-full"
        />

        {/* Lordicon */}
        <lord-icon
          src={step.icon}
          trigger="loop"
          delay="2000"
          colors="primary:#168b89,secondary:#2db7b0"
          aria-hidden="true"
          className="relative size-11 sm:size-13 lg:size-16 motion-reduce:hidden"
        />

        <span
          aria-hidden="true"
          className="font-heading hidden text-3xl font-bold text-primary-dark motion-reduce:block"
        >
          {step.number}
        </span>
      </div>

      {/* Step Number */}
      <span className="font-heading absolute -top-2 -right-2 z-20 flex size-7 items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-primary-dark to-primary text-[10px] font-bold text-white sm:size-8 sm:text-xs">
        {step.number}
      </span>
    </div>
  );
}

/* =====================================
   STEP CONTENT
===================================== */

function StepContent({ step }) {
  return (
    <>
      <h3 className="font-heading text-base leading-tight font-bold tracking-tight text-dark sm:text-lg xl:text-xl">
        {step.title}
      </h3>

      <p className="mt-2 text-xs leading-[1.8] text-muted sm:text-sm">
        {step.description}
      </p>
    </>
  );
}

/* =====================================
   DESKTOP JOURNEY
===================================== */

function DesktopJourney({ stageRef }) {
  return (
  <div ref={stageRef} className="relative hidden h-[380px] lg:block">
      <JourneyLines />

      <ol className="absolute inset-0">
        {steps.map((step, index) => (
          <li
            key={step.number}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${step.x}%`,
              top: `${step.y}%`,
            }}
          >
            <div className="journey-step relative">
              <JourneyCheckpoint step={step} />

              {/* Alternating Content Positions */}
              <div
                className={`absolute left-1/2 w-[180px] -translate-x-1/2 text-center xl:w-[220px] ${
                  index % 2 === 0 ? "top-full mt-7" : "bottom-full mb-7"
                }`}
              >
                <StepContent step={step} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* =====================================
   MOBILE CURVED JOURNEY
===================================== */

function MobileJourney({ stageRef }) {
  return (
    <div ref={stageRef} className="relative mx-auto mt-10 max-w-md lg:hidden">
      <JourneyLines mobile />

      <ol className="relative grid h-[980px] grid-rows-[180px_repeat(4,200px)]">
        {steps.map((step, index) => {
          const reversed = index % 2 !== 0;

          return (
            <li
              key={step.number}
              className="journey-step grid grid-cols-2 items-center"
            >
              {/* Circular Checkpoint */}
              <div
                className={`flex justify-center ${
                  reversed
                    ? "col-start-2 row-start-1"
                    : "col-start-1 row-start-1"
                }`}
              >
                <JourneyCheckpoint step={step} />
              </div>

              {/* Content */}
              <div
                className={`relative px-2 ${
                  reversed
                    ? "col-start-1 row-start-1 text-right"
                    : "col-start-2 row-start-1 text-left"
                }`}
              >
                <div className="rounded-xl bg-background/90 p-2">
                  <StepContent step={step} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* =====================================
   MAIN SECTION
===================================== */

export default function HowItWork() {
  const sectionRef = useRef(null);
  const desktopRef = useRef(null);
  const mobileRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const animateJourney = (stage) => {
      if (!stage) return;

      const checkpoints = stage.querySelectorAll(".journey-step");
      const lines = stage.querySelectorAll(".journey-line");
      const particles = stage.querySelectorAll(".journey-particle");

      /* Initial Checkpoint State */
      gsap.set(checkpoints, {
        autoAlpha: 0,
        scale: 0.85,
      });

      /* Hide Moving Particles Initially */
      gsap.set(particles, {
        autoAlpha: 0,
      });

      /* Calculate Actual SVG Path Length */
      lines.forEach((line) => {
        const length = line.getTotalLength();

        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      /* Sequential GSAP Timeline */
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top 80%",
          once: true,
        },
      });

      /* First Checkpoint Appears */
      timeline.to(checkpoints[0], {
        autoAlpha: 1,
        scale: 1,
        duration: 0.65,
        ease: "back.out(1.5)",
      });

      /* Draw Each Line, Then Reveal Next Checkpoint */
      lines.forEach((line, index) => {
        timeline
          .to(line, {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.inOut",
          })
          .to(
            checkpoints[index + 1],
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.65,
              ease: "back.out(1.5)",
            },
            "-=0.15"
          );
      });

      /* Start Continuous Moving Particles */
      timeline.to(particles, {
        autoAlpha: 1,
        duration: 0.5,
        stagger: 0.1,
      });

      return timeline;
    };

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        animateJourney(desktopRef.current);
      },
      sectionRef
    );

    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        animateJourney(mobileRef.current);
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate bg-primary/5 w-full overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* =====================================
            SECTION HEADING
        ===================================== */}

        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="how-it-works-heading"
            data-aos="fade-up"
            className="section-heading"
          >
            From Checkout to <span className="text-primary">Delivery.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
          >
            A simple, transparent process designed to keep you informed from
            checkout to shipment tracking.
          </p>
        </header>

        {/* Desktop Animated Journey */}
        <DesktopJourney stageRef={desktopRef} />

        {/* Mobile Animated Journey */}
        <MobileJourney stageRef={mobileRef} />
      </div>
    </section>
  );
}

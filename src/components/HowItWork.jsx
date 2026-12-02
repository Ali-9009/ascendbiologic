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
  },
  {
    number: "02",
    title: "Order Review",
    description: "We review your order before processing.",
    icon: "/icons/verified.json",
  },
  {
    number: "03",
    title: "Carefully Packed",
    description: "Your products are securely prepared and packed.",
    icon: "/icons/package.json",
  },
  {
    number: "04",
    title: "Order Dispatched",
    description: "Your package is handed to the shipping carrier.",
    icon: "/icons/truck.json",
  },
  {
    number: "05",
    title: "Track Your Order",
    description: "Receive tracking details when available.",
    icon: "/icons/location.json",
  },
];

export default function HowItWork() {
  const sectionRef = useRef(null);
  const journeyRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const stage = journeyRef.current;

        if (!stage) return;

        const icons = stage.querySelectorAll(".journey-icon");
        const cards = stage.querySelectorAll(".journey-card");
        const lines = stage.querySelectorAll(".journey-progress");
        const rings = stage.querySelectorAll(".journey-ring");

        gsap.set(cards, {
          opacity: 0.5,
          y: 10,
        });

        gsap.set(icons, {
          opacity: 0.55,
          scale: 0.9,
        });

        gsap.set(lines, {
          scaleX: 0,
          scaleY: 0,
        });

        gsap.set(rings, {
          opacity: 0,
          scale: 0.8,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 80%",
            once: true,
          },
        });

        steps.forEach((_, index) => {
          timeline
            .to(icons[index], {
              opacity: 1,
              scale: 1,
              backgroundColor: "var(--color-accent)",

              duration: 0.35,
              ease: "back.out(1.5)",
            })
            .to(
              rings[index],
              {
                opacity: 0.8,
                scale: 1.12,
                duration: 0.4,
                ease: "power2.out",
              },
              "<"
            )
            .to(
              cards[index],
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: "power2.out",
              },
              "<"
            );

          if (lines[index]) {
            timeline.to(lines[index], {
              scaleX: 1,
              scaleY: 1,
              duration: 0.65,
              ease: "power2.inOut",
            });
          }
        });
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
      className="relative isolate w-full overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Heading */}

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

        {/* Order Journey */}

        <ol
          ref={journeyRef}
          className="relative mt-8 grid gap-5 lg:grid-cols-5 lg:gap-4 xl:gap-5"
        >
          {steps.map((step, index) => (
            <li
              key={step.number}
              className="relative grid min-w-0 grid-cols-[56px_minmax(0,1fr)] items-start gap-4 lg:flex lg:flex-col lg:gap-6"
            >
              {/* Connecting Line */}

              {index !== steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-7 left-7 h-[calc(100%+20px)] w-[2px] -translate-x-1/2 overflow-hidden rounded-full bg-primary/15 lg:top-[30px] lg:left-[30px] lg:h-[2px] lg:w-[calc(100%+16px)] lg:translate-x-0 lg:-translate-y-1/2 xl:w-[calc(100%+20px)]"
                >
                  <span className="journey-progress absolute inset-0 origin-top rounded-full bg-primary lg:origin-left" />
                </div>
              )}

              {/* Circular Icon */}

              <div className="relative z-10 flex size-14 shrink-0 items-center justify-center lg:size-[60px]">
                {/* Outer Ring */}

                <span
                  aria-hidden="true"
                  className="journey-ring pointer-events-none absolute -inset-1 rounded-full border border-primary/25"
                />

                {/* Main Icon Circle */}

                <div className="journey-icon relative flex size-full items-center justify-center rounded-full border border-primary/20 bg-white shadow-[0_4px_15px_rgba(45,183,176,0.08)]">
                  <lord-icon
                    src={step.icon}
                    trigger="loop"
                    delay="2500"
                    colors="primary:#168b89,secondary:#2db7b0"
                    aria-hidden="true"
                    className="size-8 lg:size-9 motion-reduce:hidden"
                  />

                  <span
                    aria-hidden="true"
                    className="font-heading hidden text-lg font-bold text-primary-dark motion-reduce:block"
                  >
                    {step.number}
                  </span>
                </div>
              </div>

              {/* Normal Step Card */}

              <article className="journey-card group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-primary/10 bg-linear-to-br from-white via-white to-accent-light/60 p-5 shadow-[0_4px_8px_rgba(0,0,0,0.02),0_12px_30px_-8px_rgba(0,0,0,0.08),inset_0_2px_3px_rgba(255,255,255,1)] transition-shadow duration-500 ease-out hover:shadow-[0_8px_16px_rgba(45,183,176,0.06),0_20px_40px_-10px_rgba(45,183,176,0.2)] sm:rounded-[28px] sm:p-6 lg:w-full lg:min-h-[170px]">
                {/* Soft Ambient Highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-primary/8 blur-3xl transition-colors duration-500 group-hover:bg-primary/15"
                />

                {/* Decorative Rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full border border-primary/10 transition-transform duration-700 group-hover:scale-125 motion-reduce:transform-none"
                >
                  <span className="absolute inset-3 rounded-full border border-primary/10" />
                  <span className="absolute inset-6 rounded-full border border-primary/10" />
                </div>

                {/* Title */}
                <h3 className="font-heading relative text-lg leading-tight font-semibold tracking-[-0.035em] text-dark transition-colors duration-300 group-hover:text-primary-dark xl:text-xl">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="relative mt-3 text-sm leading-[1.7] text-muted">
                  {step.description}
                </p>

                {/* Animated Bottom Accent */}
                <div aria-hidden="true" className="mt-auto pt-5">
                  <span className="block h-[3px] w-8 rounded-full bg-linear-to-r from-primary-dark to-primary-light transition-all duration-500 ease-out group-hover:w-full motion-reduce:transition-none" />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

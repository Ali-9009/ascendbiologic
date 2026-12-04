"use client";

import { handlePointerGlow } from "@/lib/pointer-glow";

interface Feature {
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
}

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

const features: Feature[] = [
  {
    number: "01",
    title: "99% Verified Purity",
    shortDescription: "Analytically tested for high purity.",
    description:
      "High-purity research peptides backed by analytical testing and strict quality standards.",
    icon: "/icons/content.json",
  },
  {
    number: "02",
    title: "5X Batch Testing",
    shortDescription: "Every batch tested five times.",
    description:
      "Every batch undergoes five rounds of testing for quality, purity, and consistency.",
    icon: "/icons/network.json",
  },
  {
    number: "03",
    title: "24/7 Research Support",
    shortDescription: "Help with products and orders, anytime.",
    description:
      "Dedicated support around the clock for product inquiries and order assistance.",
    icon: "/icons/support.json",
  },
  {
    number: "04",
    title: "USA Lab Tested",
    shortDescription: "US lab tested, with a COA per batch.",
    description:
      "Independently tested by US laboratories with transparent batch-specific COAs.",
    icon: "/icons/verified.json",
  },
  {
    number: "05",
    title: "Secure Nationwide Delivery",
    shortDescription: "Protective packaging, shipped across the US.",
    description:
      "Protective packaging and reliable delivery across the United States.",
    icon: "/icons/world.json",
  },
  {
    number: "06",
    title: "Fast Same-Day Shipping",
    shortDescription: "Eligible orders ship the same day.",
    description:
      "Eligible orders dispatched the same day for faster, dependable delivery.",
    icon: "/icons/truck.json",
  },
];

function FeatureCard({ feature, index }: FeatureCardProps) {
  const handleMouseMove = handlePointerGlow;
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      className="h-full min-w-0"
    >
      <article
        onPointerMove={handleMouseMove}
        className="ascend-benefit-card group relative isolate flex h-full min-w-0 flex-col rounded-2xl p-px sm:rounded-[26px]"
      >
        {/* Animated Border */}
        <span aria-hidden="true" className="ascend-benefit-border" />

        {/* Card Surface */}
        <div className="ascend-benefit-surface relative isolate flex h-full flex-1 flex-col overflow-hidden rounded-[15px] p-3.5 sm:rounded-[25px] sm:p-7 lg:p-8">
          {/* Cursor Spotlight */}
          <span aria-hidden="true" className="ascend-benefit-spotlight" />

          {/* Moving Glass Reflection */}
          <span aria-hidden="true" className="ascend-benefit-reflection" />

          {/* Decorative Rings */}
          <div aria-hidden="true" className="ascend-benefit-rings">
            <span />
            <span />
            <span />
          </div>

          {/* Animated Lordicon */}
          <div className="relative z-10 flex items-start justify-between">
            <div aria-hidden="true" className="ascend-benefit-icon">
              <lord-icon
                src={feature.icon}
                trigger="loop"
                delay="2000"
                colors="primary:#168b89,secondary:#2db7b0"
                className="size-9 sm:size-[46px]"
              />
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 mt-4 flex flex-1 flex-col sm:mt-7">
            <h3 className="font-heading text-[15px] leading-[1.3] font-semibold tracking-tight text-dark transition-colors duration-300 group-hover:text-primary-dark sm:text-[20px]">
              {feature.title}
            </h3>

            {/* Short copy on mobile keeps the boxes compact */}
            <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-muted sm:mt-3 sm:text-base sm:leading-[1.8]">
              <span className="sm:hidden">{feature.shortDescription}</span>
              <span className="hidden sm:inline">{feature.description}</span>
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden px-4 sm:px-6 lg:px-8"
    >

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-4xl text-center">
          <h2 id="why-title" data-aos="fade-up" className="section-heading">
            Why Choose <span className="text-primary">Ascend Biologic?</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[17px]"
          >
            Built around research, quality, reliability, and dedicated support.
          </p>
        </header>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

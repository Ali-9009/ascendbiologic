"use client";

import Script from "next/script";

const features = [
  {
    number: "01",
    title: "Consistent Results",
    description:
      "The same testing and documentation for every batch, every single time.",
    icon: "/icons/network.json",
  },
  {
    number: "02",
    title: "Premium Quality Standards",
    description:
      "99%+ purity and uncompromising standards, with every batch 5x tested.",
    icon: "/icons/content.json",
  },
  {
    number: "03",
    title: "Research Support",
    description:
      "Dedicated assistance with product inquiries and order support.",
    icon: "/icons/support.json",
  },
  {
    number: "04",
    title: "Verified USA Lab Reports",
    description:
      "Transparent COAs, independently tested by accredited US labs.",
    icon: "/icons/verified.json",
  },
  {
    number: "05",
    title: "Nationwide Shipping",
    description:
      "Efficient processing and reliable delivery across the United States.",
    icon: "/icons/world.json",
  },
  {
    number: "06",
    title: "Fast Same-Day Shipping",
    description:
      "Protective packaging and dependable shipping for secure delivery.",
    icon: "/icons/truck.json",
  },
];

function FeatureCard({ feature, index }) {
  const handleMouseMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };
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

            <p className="mt-2 max-w-sm text-[12px] leading-relaxed text-muted sm:mt-3 sm:text-[15px] sm:leading-[1.8]">
              {feature.description}
            </p>

            {/* Animated Bottom Accent */}
            <div className="mt-auto pt-4 sm:pt-6">
              <div aria-hidden="true" className="ascend-benefit-line">
                <span />
              </div>
            </div>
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
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-4xl text-center">
          <h2 id="why-title" data-aos="fade-up" className="section-heading">
            Why Choose <span className="text-primary">Ascend Biologic?</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base"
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

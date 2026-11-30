"use client";

import Script from "next/script";

const features = [
  {
    number: "01",
    title: "Research Network",
    description:
      "Diverse research peptides for scientific and laboratory applications.",
    icon: "/icons/network.json",
  },
  {
    number: "02",
    title: "High-Purity Compounds",
    description:
      "Research compounds focused on quality, consistency, and precision.",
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
    title: "Reliable Order Handling",
    description:
      "Carefully prepared and securely packaged orders with attention to detail.",
    icon: "/icons/order.json",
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
    title: "Fast & Secure Delivery",
    description:
      "Protective packaging and dependable shipping for secure delivery.",
    icon: "/icons/truck.json",
  },
];

function FeatureCard({ feature, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      className="group hero-glass relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-primary/15 p-3.5 transition-[border-color,box-shadow,translate] duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_15px_40px_-15px_rgba(45,183,176,0.2)] motion-reduce:hover:translate-y-0 sm:rounded-3xl sm:p-7 lg:p-8"
    >
      {/* Running Border */}
      <span
        aria-hidden="true"
        className="feature-snake-border pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        style={{ "--card-index": index }}
      />

      {/* Animated Icon */}
      <div className="relative flex items-start justify-between">
        <div
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-xl border border-white bg-linear-to-br from-white/90 to-white/30 shadow-sm transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-primary/20 group-hover:bg-white group-hover:shadow-md motion-reduce:transform-none sm:size-16 sm:rounded-2xl"
        >
          <lord-icon
            src={feature.icon}
            trigger="loop"
            delay="2000"
            colors="primary:#168b89,secondary:#2db7b0"
            className="size-8 sm:size-[46px]"
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative mt-3 flex flex-1 flex-col sm:mt-4">
        <h3 className="font-heading text-[15px] leading-[1.3] font-semibold tracking-tight text-dark transition-colors duration-500 group-hover:text-primary-dark sm:text-[23px]">
          {feature.title}
        </h3>

        <p className="mt-2 max-w-sm text-[12px] leading-relaxed text-dark/65 transition-colors duration-500 group-hover:text-dark/80 sm:mt-3 sm:text-[15px] sm:leading-[1.8]">
          {feature.description}
        </p>
      </div>
    </article>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden bg-primary/5 px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-10 max-w-4xl text-center sm:mb-14">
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

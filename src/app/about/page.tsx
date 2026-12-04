import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Microscope,
  ScanLine,
  ShieldCheck,
  FlaskConical,
  MessageCircle,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface ValueItem {
  icon: LucideIcon;
  title: string;
  description?: string;
}

export const metadata = {
  title: "About Us",
  description:
    "Ascend Biologics supplies high-purity research peptides with a focus on scientific precision, verified quality, and dependable support for modern laboratories.",
};

const values: ValueItem[] = [
  {
    icon: FlaskConical,
    title: "Precision in sourcing and handling",
  },
  {
    icon: ScanLine,
    title: "Transparency in product communication",
  },
  {
    icon: ShieldCheck,
    title: "Consistency across every batch supplied",
  },
];

export default function AboutUsPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <section
        aria-labelledby="about-heading"
        className="px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-primary/10 bg-surface shadow-[0_8px_35px_rgba(8,13,16,0.05)]">
          {/* Desktop Banner */}
          <Image
            src="/assets-a/about-banner.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 1280px, 100vw"
            className="hidden object-cover object-center lg:block"
          />

          {/* Mobile Banner */}
          <Image
            src="/assets-a/about-banner-mobile.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 1280px"
            className="object-cover object-bottom lg:hidden"
          />

          {/* Subtle Mobile Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/60 via-white/10 to-transparent lg:hidden"
          />

          {/* Content */}
          <div className="relative z-10 flex w-full flex-col items-start px-6 pt-10 pb-80 sm:px-10 sm:pt-12 sm:pb-[440px] md:px-12 md:pt-14 md:pb-110 lg:min-h-120 lg:justify-center lg:px-16 lg:py-14">
            <div className="w-full max-w-[520px]">
              {/* Heading */}
              <h1
                id="about-heading"
                data-aos="fade-up"
                className="font-heading text-[clamp(2.3rem,4.5vw,4rem)] leading-[1.08] font-semibold tracking-[-0.055em] text-secondary"
              >
                About
                <br />
                <span className="text-primary">AscendBiologics.</span>
              </h1>

              {/* Description */}
              <p
                data-aos="fade-up"
                data-aos-delay="100"
                className="mt-3 max-w-[450px] text-[15px] leading-[1.85] text-secondary/90 sm:text-[17px]"
              >
                Ascend Biologics supplies high-purity research peptides with a
                focus on scientific precision, verified quality, and dependable
                support for modern laboratories.
              </p>

              {/* CTA */}
              <div data-aos="fade-up" data-aos-delay="200" className="mt-3">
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

      <section
        aria-labelledby="our-purpose-heading"
        className="px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <header data-aos="fade-up" className="mb-7 sm:mb-9">
            <h2
              id="our-purpose-heading"
              className="font-heading mt-3 text-[clamp(1.9rem,3.5vw,3rem)] leading-[1.15] font-semibold tracking-[-0.045em] text-secondary"
            >
              Built Around{" "}
              <span className="text-primary">Scientific Integrity.</span>
            </h2>
          </header>

          {/* Mission & Story */}
          <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
            {/* Our Mission */}
            <article
              data-aos="fade-up"
              className="group relative border-t border-secondary/15 pt-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary-light shadow-[0_5px_12px_rgba(8,13,16,0.12)]">
                    <Target size={23} strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-secondary sm:text-2xl">
                    Our Mission
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-[1.85] text-muted sm:text-base">
                Our mission is to deliver high-purity research peptides backed
                by careful sourcing, analytical verification, and consistent
                handling standards.
              </p>

              <p className="mt-3 text-[15px] leading-[1.85] text-muted sm:text-base">
                Ascend Biologics is built to support laboratories and
                researchers who require reliability at every stage of the
                ordering process.
              </p>

              <span
                aria-hidden="true"
                className="mt-5 block h-0.5 w-10 rounded-full bg-primary transition-all duration-500 group-hover:w-20"
              />
            </article>

            {/* Our Story */}
            <article
              data-aos="fade-up"
              data-aos-delay="100"
              className="group relative border-t border-secondary/15 pt-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary-light shadow-[0_5px_12px_rgba(8,13,16,0.12)]">
                    <Microscope
                      size={23}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>

                  <h3 className="font-heading text-xl font-semibold tracking-tight text-secondary sm:text-2xl">
                    Our Story
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-[1.85] text-muted sm:text-base">
                Ascend Biologics was created around a simple idea: researchers
                should be able to access research compounds from a supplier that
                values clarity, quality control, and professional consistency.
              </p>

              <p className="mt-3 text-[15px] leading-[1.85] text-muted sm:text-base">
                We focus on supplying compounds with the level of care expected
                by scientific professionals working in demanding research
                environments.
              </p>

              <span
                aria-hidden="true"
                className="mt-5 block h-0.5 w-10 rounded-full bg-primary transition-all duration-500 group-hover:w-20"
              />
            </article>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="px-4 py-9 sm:px-6 md:py-12 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="relative isolate overflow-hidden rounded-[28px] border border-primary/10 bg-linear-to-br from-white via-white to-accent-light px-5 py-7 shadow-[0_5px_15px_rgba(8,13,16,0.025),0_15px_40px_-15px_rgba(8,13,16,0.08)] sm:px-8 sm:py-9 lg:px-10">
            {/* Ambient Highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-20 -z-10 size-80 rounded-full bg-primary/8 blur-[100px]"
            />

            {/* Section Heading */}
            <header
              data-aos="fade-up"
              className="grid gap-4 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-12"
            >
              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-primary-dark uppercase">
                  What Guides Us
                </span>

                <h2
                  id="values-heading"
                  className="font-heading mt-2 text-[clamp(1.9rem,3.5vw,3rem)] leading-tight font-semibold tracking-[-0.045em] text-secondary"
                >
                  Our <span className="text-primary">Values.</span>
                </h2>
              </div>

              <p className="max-w-2xl text-[15px] leading-[1.85] text-muted sm:text-base">
                We operate with a clear commitment to scientific integrity,
                transparent communication, and dependable product standards.
                These principles shape how we evaluate quality, present product
                information, and support the research community we serve.
              </p>
            </header>

            {/* Compact Values */}
            <ul className="mt-7 grid divide-y divide-secondary/10 border-t border-secondary/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {values.map(({ icon: Icon, title, description }, index) => (
                <li
                  key={title}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="group flex min-w-0 items-start gap-4 py-5 md:px-5 md:py-7 md:first:pl-0 md:last:pr-0 lg:gap-5"
                >
                  {/* Icon */}
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-white text-primary-dark shadow-[0_4px_12px_rgba(45,183,176,0.08)] transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary group-hover:text-primary-light sm:size-13">
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                  </span>

                  {/* Value Content */}
                  <div className="min-w-0 self-center">
                    <h3 className="font-heading text-base leading-snug font-semibold tracking-tight text-secondary transition-colors duration-300 group-hover:text-primary-dark lg:text-lg">
                      {title}
                    </h3>

                    {description && (
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted sm:text-[15px]">
                        {description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-contact-heading"
        className="px-4 pt-5 pb-12 sm:px-6 md:pt-7 md:pb-16 lg:px-8"
      >
        <div
          data-aos="fade-up"
          className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-secondary px-6 py-8 shadow-[0_12px_35px_rgba(8,13,16,0.12)] sm:px-9 sm:py-10 lg:px-12"
        >
          {/* Background Grid */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(45,183,176,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,183,176,0.04)_1px,transparent_1px)] bg-size-[40px_40px] mask-[linear-gradient(to_left,black,transparent)]"
          />

          {/* Ambient Glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-20 -z-10 size-96 rounded-full bg-primary/15 blur-[110px]"
          />

          {/* Decorative Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-40 -z-10 size-96 rounded-full border border-primary/10"
          >
            <span className="absolute inset-6 rounded-full border border-primary/10" />
            <span className="absolute inset-12 rounded-full border border-primary/10" />
          </div>

          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-12">
            {/* Contact Content */}
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-primary-light">
                <MessageCircle size={16} strokeWidth={1.7} aria-hidden="true" />
                Dedicated Research Support
              </span>

              <h2
                id="about-contact-heading"
                className="font-heading mt-3 text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.04em] text-white"
              >
                Have a Question?{" "}
                <span className="text-primary-light">We&apos;re Here to Help.</span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-white/70">
                For product information, research-use policies, or order
                support, contact our team at{" "}
                <a
                  href="mailto:research@ascendbiologic.com"
                  className="font-medium wrap-break-word text-white underline-offset-4 transition-colors hover:text-primary-light hover:underline"
                >
                  research@ascendbiologic.com
                </a>
                .
              </p>
            </div>

            {/* Contact CTA */}
            <Link
              href="/contact"
              className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 text-sm font-semibold whitespace-nowrap text-secondary shadow-[0_5px_20px_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-y-1 hover:bg-primary-light motion-reduce:transform-none sm:w-auto sm:px-8"
            >
              Contact Us
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

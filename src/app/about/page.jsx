import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Microscope,
  ScanLine,
  ShieldCheck,
  FlaskConical,
  MessageCircle,
} from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "Ascend Biologics supplies high-purity research peptides with a focus on scientific precision, verified quality, and dependable support for modern laboratories.",
};

const values = [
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
      {/* ==========================================
          ABOUT HERO
      ========================================== */}

      <section
        aria-labelledby="about-heading"
        className="hero-glass relative isolate overflow-hidden border-b border-primary/10 px-5 py-10 sm:px-8 md:py-14 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Content */}

          <div data-aos="fade-up" className="text-center lg:text-left">
            <h1
              id="about-heading"
              className="font-heading text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.08] font-semibold tracking-[-0.055em] text-dark"
            >
              About Ascend
              <span className="block text-primary">Biologics.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-[1.9] text-muted sm:text-base lg:mx-0 lg:text-[17px]">
              Ascend Biologics supplies high-purity research peptides with a
              focus on scientific precision, verified quality, and dependable
              support for modern laboratories.
            </p>

            <span
              aria-hidden="true"
              className="mx-auto mt-7 block h-[3px] w-16 rounded-full bg-linear-to-r from-primary-dark to-primary-light lg:mx-0"
            />
          </div>

          {/* Laboratory Image */}

          <figure
            data-aos="fade-up"
            data-aos-delay="100"
            className="group relative min-w-0 rounded-[28px] border border-white/80 bg-white/40 p-2 shadow-[0_15px_50px_rgba(8,13,16,0.07)] backdrop-blur-md sm:rounded-[36px] sm:p-3"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] sm:aspect-[16/11] sm:rounded-[28px]">
              <Image
                src="/assets-a/about.png"
                alt="Research scientist working in a biotechnology laboratory"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Decorative Corners */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 size-16 rounded-tl-[30px] border-t-2 border-l-2 border-primary/40"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-2 size-16 rounded-br-[30px] border-r-2 border-b-2 border-primary/40"
            />
          </figure>
        </div>
      </section>

      {/* ==========================================
          OUR MISSION & OUR STORY
      ========================================== */}

      <section className="px-5 py-12 sm:px-8 md:py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2 lg:gap-6">
          {/* Our Mission */}

          <article
            data-aos="fade-up"
            className="hero-glass group relative isolate flex min-w-0 flex-col overflow-hidden rounded-3xl border border-primary/15 p-6 sm:p-9 lg:p-10"
          >
            <header className="flex items-center justify-between">
              <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-white/90 text-primary-dark shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                <Target size={28} strokeWidth={1.5} />
              </span>
            </header>

            <h2 className="font-heading mt-8 text-[clamp(1.8rem,3vw,2.8rem)] font-semibold tracking-[-0.045em] text-dark">
              Our Mission
            </h2>

            <p className="mt-4 text-sm leading-[1.9] text-muted sm:text-base">
              Our mission is to deliver high-purity research peptides backed by
              careful sourcing, analytical verification, and consistent handling
              standards. Ascend Biologics is built to support laboratories and
              researchers who require reliability at every stage of the ordering
              process.
            </p>

            <div
              aria-hidden="true"
              className="mt-8 h-[2px] w-12 rounded-full bg-primary transition-all duration-500 group-hover:w-24"
            />
          </article>

          {/* Our Story */}

          <article
            data-aos="fade-up"
            data-aos-delay="100"
            className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-3xl border border-primary/15 bg-white p-6 sm:p-9 lg:p-10"
          >
            {/* Decorative Rings */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-28 -z-10 size-80 rounded-full border border-primary/10"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 -z-10 size-64 rounded-full border border-primary/10"
            />

            <header className="flex items-center justify-between">
              <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/15 bg-primary/2 text-primary-dark transition-transform duration-300 group-hover:-translate-y-1">
                <Microscope size={28} strokeWidth={1.5} />
              </span>
            </header>

            <h2 className="font-heading mt-8 text-[clamp(1.8rem,3vw,2.8rem)] font-semibold tracking-[-0.045em] text-dark">
              Our Story
            </h2>

            <p className="mt-4 text-sm leading-[1.9] text-muted sm:text-base">
              Ascend Biologics was created around a simple idea: researchers
              should be able to access research compounds from a supplier that
              values clarity, quality control, and professional consistency. We
              focus on supplying compounds with the level of care expected by
              scientific professionals working in demanding research
              environments.
            </p>

            <div
              aria-hidden="true"
              className="mt-8 h-[2px] w-12 rounded-full bg-primary transition-all duration-500 group-hover:w-24"
            />
          </article>
        </div>
      </section>

      {/* ==========================================
          OUR VALUES
      ========================================== */}

      <section
        aria-labelledby="values-heading"
        className="border-y border-primary/10 bg-primary/2 px-5 py-12 sm:px-8 md:py-16 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          {/* Heading & Description */}

          <header
            data-aos="fade-up"
            className="grid items-center gap-5 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16"
          >
            <div>
              <h2
                id="values-heading"
                className="section-heading mt-3 text-dark"
              >
                Our <span className="text-primary">Values.</span>
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-[1.9] text-muted sm:text-base">
              We operate with a clear commitment to scientific integrity,
              transparent communication, and dependable product standards. These
              principles shape how we evaluate quality, present product
              information, and support the research community we serve.
            </p>
          </header>

          {/* Values Cards */}

          <ul className="mt-8 grid gap-3 sm:mt-10 md:grid-cols-3 md:gap-5">
            {values.map(({ icon: Icon, title }, index) => (
              <li
                key={title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative isolate flex min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-primary/15 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_10px_30px_rgba(45,183,176,0.10)] md:flex-col md:items-start md:rounded-3xl md:p-7 lg:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -bottom-10 -z-10 size-40 rounded-full border border-primary/10 transition-transform duration-500 group-hover:scale-125"
                />

                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-linear-to-br from-white to-primary/15 text-primary-dark">
                  <Icon size={27} strokeWidth={1.5} />
                </span>

                <h3 className="font-heading max-w-[260px] text-base leading-snug font-semibold tracking-tight text-dark md:mt-3 md:text-xl lg:text-2xl">
                  {title}
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ==========================================
          CONTACT SUPPORT
      ========================================== */}

      <section className="px-5 py-12 sm:px-8 md:py-16 lg:px-10">
        <div
          data-aos="fade-up"
          className="hero-glass relative isolate mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-primary/15 px-6 py-9 sm:rounded-[36px] sm:p-10 lg:p-14"
        >
          {/* Decorative Circles */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-28 -z-10 size-96 rounded-full border border-primary/15"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 -z-10 size-80 rounded-full border border-primary/15"
          />

          <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center lg:gap-14">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold text-primary-dark">
                <MessageCircle size={15} strokeWidth={1.7} />
                Need assistance?
              </span>

              <h2 className="font-heading mt-5 text-[clamp(1.7rem,3.5vw,2.8rem)] leading-[1.2] font-semibold tracking-[-0.04em] text-dark">
                Contact the Ascend Biologics team for research or order-related
                questions.
              </h2>

              <p className="mt-4 text-sm leading-[1.9] text-muted sm:text-base">
                If you have questions about products, research-use policies, or
                order support, contact us at{" "}
                <a
                  href="mailto:research@ascendbiologic.com"
                  className="font-semibold wrap-break-word text-primary-dark underline-offset-4 hover:underline"
                >
                  research@ascendbiologic.com
                </a>{" "}
                or use the contact page and our team will assist you.
              </p>
            </div>

            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

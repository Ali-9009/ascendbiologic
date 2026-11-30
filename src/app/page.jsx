import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import Hero from "@/components/Hero";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import ResearchShowcase from "@/components/ResearchShowcase";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <ProductGrid />

      <WhyChooseUs />

      <section
        aria-labelledby="research-use-heading"
        className="relative overflow-hidden px-4 py-12 sm:px-6 md:py-16 lg:px-8"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-10">
          {/* Content */}
          <div data-aos="fade-right">
            <h2 id="research-use-heading" className="section-heading">
              Research Use <span className="text-primary">Only.</span>
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-[1.85] text-muted sm:text-base">
              <p>
                Every serious peptide supplier clearly communicates the{" "}
                <strong className="font-semibold text-dark">
                  Research Use Only (RUO)
                </strong>{" "}
                designation to ensure responsible handling and compliance within
                the scientific community.
              </p>

              <p>
                All products offered by{" "}
                <strong className="font-semibold text-primary-dark">
                  Ascend Biologics
                </strong>{" "}
                are intended strictly for{" "}
                <strong className="font-semibold text-dark">
                  laboratory research purposes.
                </strong>{" "}
                These materials are not for human consumption and are not
                intended for diagnostic, therapeutic, or medical use.
              </p>

              <p>
                By purchasing from our website, customers confirm that they are{" "}
                <strong className="font-semibold text-dark">
                  qualified researchers, laboratories, or research institutions
                </strong>{" "}
                and fully understand the research-use-only designation
                associated with these products.
              </p>
            </div>

            <Link
              href="/shop"
              className="group mt-7 inline-flex items-center gap-5 rounded-full bg-linear-to-r from-primary-dark to-primary py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98]"
            >
              View Research Products
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 transition-colors duration-300 group-hover:bg-white group-hover:text-primary-dark">
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          </div>

          {/* Research Image */}
          <div
            data-aos="fade-left"
            className="relative mx-auto w-full max-w-[540px]"
          >
            <div className="relative aspect-[1.12/1] overflow-hidden rounded-[26px] border border-primary/10 bg-accent-light shadow-[0_20px_55px_-20px_rgba(45,183,176,0.25)] sm:rounded-[34px]">
              <Image
                src="/assets-a/reseach-use.png"
                alt="Ascend Biologics laboratory research"
                fill
                sizes="(max-width: 1023px) 90vw, 540px"
                className="object-cover"
              />
            </div>

            {/* Research Use Badge */}
            <div className="absolute -top-3 -left-3 z-10 flex size-[100px] flex-col items-center justify-center rounded-full border-[5px] border-white bg-linear-to-br from-primary-dark to-primary text-center text-white shadow-sm sm:size-[130px]">
              <ShieldCheck
                strokeWidth={1.5}
                className="size-6 sm:size-8"
                aria-hidden="true"
              />

              <span className="mt-2 text-[10px] leading-tight font-bold tracking-wider uppercase sm:text-xs">
                Research
                <br />
                Use Only
              </span>
            </div>
          </div>
        </div>
      </section>

      <CardSlider />

      <ResearchShowcase />

      <HowItWork />

      <USShippingCoverage />

      <Faqs />

      <CTASection />
    </main>
  );
}

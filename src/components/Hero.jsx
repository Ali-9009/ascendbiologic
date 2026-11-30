"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import AOS from "aos";
import {
  ArrowUpRight,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Tag,
} from "lucide-react";

import "aos/dist/aos.css";

const deals = [
  { quantity: "Buy 2", discount: "5%" },
  { quantity: "Buy 3–4", discount: "10%" },
  { quantity: "Buy 5–9", discount: "15%" },
  { quantity: "Buy 10+", discount: "20%" },
];

export default function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 30,
    });
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-glass relative isolate flex min-h-[calc(100dvh-72px)] flex-col overflow-hidden lg:min-h-[calc(100dvh-128px)]"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-360 flex-1 flex-col px-4 pt-14 pb-0 sm:px-8 sm:pt-16 lg:px-10 lg:pt-[clamp(1.5rem,4vh,3.5rem)] xl:px-12">
        {/* Hero Content */}
        <header className="relative z-30 mx-auto w-full max-w-6xl shrink-0 text-center">
          <h1
            id="hero-heading"
            data-aos="fade-up"
            data-aos-delay="100"
            className="font-heading text-[clamp(2rem,4.2vw,4.5rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-dark"
          >
            Precision That{" "}
            <span className="text-primary">Advances Research.</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mx-auto mt-3 max-w-4xl text-sm leading-relaxed text-dark/65 sm:mt-4 sm:text-base lg:text-lg"
          >
            Research peptides with a focus on purity, precision, and scientific
            discovery.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-5 flex justify-center sm:mt-6"
          >
            <Link
              href="/shop"
              className="group inline-flex items-center gap-5 rounded-full bg-dark px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-primary sm:px-7 sm:py-3.5"
            >
              Explore Peptides
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </header>

        {/* Bottom Showcase */}
        <div className="mt-4 grid flex-1 grid-cols-1 content-center items-center gap-4 sm:mt-6 lg:mt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.15fr)_minmax(0,1fr)] lg:content-end lg:items-end lg:gap-4 xl:gap-6">
          {/* Left — Volume Deals */}
          <aside
            data-aos="fade-right"
            data-aos-delay="400"
            className="hidden min-w-0 rounded-3xl border border-white/80 bg-linear-to-br from-white/65 to-white/25 p-4 shadow-[0_8px_32px_rgba(255,255,255,0.15)] backdrop-blur-lg transition-colors duration-300 hover:border-white hover:from-white/80 hover:to-white/40 lg:mb-6 lg:block xl:mb-8 xl:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-white/50 text-primary-dark xl:size-10">
                <Tag size={18} strokeWidth={1.8} />
              </span>

              <span className="rounded-full border border-white/70 bg-white/40 px-2.5 py-1 text-[9px] font-bold tracking-wider text-primary-dark uppercase xl:text-[10px]">
                Volume Deals
              </span>
            </div>

            <h2 className="text-base font-semibold text-dark xl:text-xl">
              Buy More. <span className="text-primary">Save More.</span>
            </h2>

            <ul className="mt-3 divide-y divide-white/60">
              {deals.map((deal) => (
                <li
                  key={deal.quantity}
                  className="flex items-center justify-between gap-2 py-2"
                >
                  <span className="text-xs font-medium text-dark/75 xl:text-sm">
                    {deal.quantity}
                  </span>

                  <span className="shrink-0 rounded-md border border-white/60 bg-white/45 px-2.5 py-1 text-xs font-bold text-primary-dark">
                    {deal.discount} OFF
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/shop"
              className="group mt-3 inline-flex items-center gap-2 text-xs font-bold text-primary-dark"
            >
              Explore Deals
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </aside>

          {/* Center — Floating Product Showcase */}
          <figure
            data-aos="zoom-in-up"
            data-aos-delay="200"
            className="relative mx-auto h-[clamp(240px,85vw,360px)] w-full min-w-0 max-w-175 sm:h-[clamp(300px,45svh,440px)] lg:h-[clamp(340px,50svh,580px)] lg:max-w-none"
          >
            {/* Left Vial */}
            <div className="absolute bottom-[5%] left-[3%] z-10 h-[80%] w-[38%] lg:-bottom-[2%] lg:left-[8%] lg:h-[90%] lg:w-[44%]">
              <div className="hero-vial-left relative size-full">
                <Image
                  src="/prod-pngs/tb-trans.png"
                  alt="TB-500 research peptide vial"
                  fill
                  priority
                  sizes="(max-width: 640px) 40vw, (max-width: 1023px) 240px, 22vw"
                  className="object-contain object-bottom drop-shadow-[0_15px_18px_rgba(0,0,0,0.15)]"
                />
              </div>
            </div>

            {/* Right Vial */}
            <div className="absolute right-[3%] bottom-[5%] z-10 h-[80%] w-[38%] lg:right-[8%] lg:-bottom-[2%] lg:h-[90%] lg:w-[44%]">
              <div className="hero-vial-right relative size-full">
                <Image
                  src="/prod-pngs/tir-trans.png"
                  alt="Tirzepatide research peptide vial"
                  fill
                  priority
                  sizes="(max-width: 640px) 40vw, (max-width: 1023px) 240px, 22vw"
                  className="object-contain object-bottom drop-shadow-[0_15px_18px_rgba(0,0,0,0.15)]"
                />
              </div>
            </div>

            {/* Center Vial */}
            <div className="absolute bottom-[2%] left-[30%] z-20 h-[92%] w-[40%] lg:-bottom-[2%] lg:left-[25%] lg:h-full lg:w-[50%]">
              <div className="hero-vial-center relative size-full">
                <Image
                  src="/prod-pngs/tes-trans.png"
                  alt="Tesamorelin research peptide vial"
                  fill
                  priority
                  sizes="(max-width: 640px) 42vw, (max-width: 1023px) 280px, 25vw"
                  className="object-contain object-bottom drop-shadow-[0_20px_22px_rgba(0,0,0,0.18)]"
                />
              </div>
            </div>
          </figure>

          {/* Right — Featured Product */}
          <article
            data-aos="fade-left"
            data-aos-delay="400"
            className="group hidden min-w-0 rounded-3xl border border-white/80 bg-linear-to-br from-white/65 to-white/25 p-2.5 backdrop-blur-lg lg:mb-6 lg:block xl:mb-8 xl:p-3"
          >
            {/* Product Image */}
            <Link
              href="/products/bpc-157"
              aria-label="View BPC-157 product details"
              className="group/image block rounded-2xl"
            >
              <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/60">
                <Image
                  src="/products/bpc-157.webp"
                  alt="BPC-157 research peptide"
                  fill
                  sizes="(min-width: 1280px) 300px, 240px"
                  className="object-cover transition-transform duration-700 group-hover/image:scale-105"
                />

                {/* Featured Badge */}
                <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3 py-1.5 text-[10px] font-bold tracking-wide text-primary-dark uppercase backdrop-blur-md">
                  <span className="relative flex size-1.5">
                    <span className="absolute size-full animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative size-full rounded-full bg-primary" />
                  </span>
                  Featured
                </span>

                {/* Arrow Icon */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full border border-white/80 bg-white/85 text-dark backdrop-blur-md transition-all duration-300 group-hover/image:border-dark group-hover/image:bg-dark group-hover/image:text-white"
                >
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover/image:translate-x-0.5 group-hover/image:-translate-y-0.5"
                  />
                </span>
              </figure>
            </Link>

            {/* Product Details */}
            <div className="px-2 pt-2 pb-2">
              <div className="mt-1 flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold tracking-tight text-dark">
                  BPC-157
                </h2>

                <span className="font-heading text-lg font-semibold text-dark">
                  $59.00
                </span>
              </div>

              <p className="mt-1 text-xs text-dark/60">10mg · Research Use</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

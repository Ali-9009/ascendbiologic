"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import { ArrowUpRight, FlaskConical } from "lucide-react";

import { products } from "@/data/products";

import "swiper/css";

function formatPrice(value) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value));
}

/* =====================================
   SHOWCASE PRODUCT CARD
===================================== */

function ShowcaseCard({ product }) {
  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasDiscount =
    price != null && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  return (
    <article className="group flex h-full min-w-0 flex-col">
      {/* Product Image */}
      <Link
        href={productUrl}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden rounded-3xl border border-primary/5 bg-primary/5 transition-colors duration-500 hover:bg-primary/10"
      >
        <figure className="relative aspect-[1/1.12] overflow-hidden rounded-[16px] bg-linear-to-b from-accent via-white to-accent-light sm:rounded-[20px]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={56}
                strokeWidth={1.2}
                className="text-primary/40"
              />
            </div>
          )}

          {/* Strength Badge */}
          {strength && (
            <span className="absolute bottom-3 left-3 z-10 rounded-full border border-white/80 bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-primary-dark shadow-sm backdrop-blur-md sm:bottom-4 sm:left-4 sm:text-xs">
              {strength}

              {variants.length > 1 && (
                <span className="ml-1 text-muted">+{variants.length - 1}</span>
              )}
            </span>
          )}

          {/* Floating Arrow */}
          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 z-10 flex size-9 items-center justify-center rounded-full bg-linear-to-br from-primary-dark to-primary text-white shadow-[0_5px_20px_-5px_rgba(0,0,0,0.25)] transition-[scale,box-shadow] duration-500 group-hover:scale-110 group-hover:shadow-lg sm:right-4 sm:bottom-4 sm:size-11"
          >
            <ArrowUpRight
              size={20}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </figure>
      </Link>

      {/* Product Information */}
      <div className="flex flex-1 flex-col px-1 pt-3 sm:px-2">
        {/* Category */}
        <p className="flex items-center gap-1.5 text-[8px] font-semibold tracking-wider text-muted uppercase sm:text-[10px]">
          <span className="size-1.5 shrink-0 rounded-full bg-primary" />

          {product.category || "Research Peptides"}
        </p>

        {/* Product Name */}
        <Link href={productUrl} className="mt-2 block">
          <h3 className="font-heading line-clamp-2 text-base leading-tight font-bold tracking-tight text-dark transition-colors duration-300 group-hover:text-primary-dark sm:text-xl">
            {product.name}
          </h3>
        </Link>

        {/* Price & Link */}
        <div className="mt-auto pt-2">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-border pt-2">
            <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
              {formatPrice(price) ? (
                <>
                  <span className="font-heading text-lg font-bold tracking-tight text-primary-dark sm:text-2xl">
                    {formatPrice(price)}
                  </span>

                  {hasDiscount && (
                    <span className="font-medium text-muted line-through text-sm">
                      {formatPrice(compareAt)}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-sm font-semibold text-muted">
                  View pricing
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* =====================================
   PRODUCT SHOWCASE SLIDER
===================================== */

export default function CardSlider({ currentProduct = null }) {
  const sortedProducts = useMemo(() => {
    const displayProducts = products.filter(
      (product) =>
        product.active !== false && product.slug !== currentProduct?.slug
    );

    return currentProduct
      ? [...displayProducts].sort((a, b) => {
          const aMatch = a.category === currentProduct.category ? 1 : 0;

          const bMatch = b.category === currentProduct.category ? 1 : 0;

          return bMatch - aMatch;
        })
      : displayProducts;
  }, [currentProduct?.slug, currentProduct?.category]);

  if (!sortedProducts.length) return null;

  const canLoop = sortedProducts.length >= 6;

  return (
    <section
      id="bestsellers"
      aria-labelledby="bestsellers-title"
      className="relative isolate overflow-hidden bg-primary/5 py-12 md:py-16"
    >
      {/* Section Header */}
      <header className="mx-auto mb-9 max-w-4xl px-5 text-center sm:mb-14">
        <h2
          id="bestsellers-title"
          data-aos="fade-up"
          className="section-heading"
        >
          Research <span className="text-primary">Favorites.</span>
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
        >
          Explore a diverse collection of compounds for laboratory research.
        </p>
      </header>

      {/* Full Width Carousel */}
      <div
        data-aos="fade-up"
        data-aos-delay="200"
        className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <Swiper
          modules={[Autoplay, A11y]}
          loop={canLoop}
          centeredSlides={canLoop}
          speed={5500}
          autoplay={
            canLoop
              ? {
                  delay: 0,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                  waitForTransition: true,
                }
              : false
          }
          allowTouchMove
          simulateTouch
          grabCursor
          watchOverflow
          slidesPerView={1.65}
          spaceBetween={12}
          breakpoints={{
            480: {
              slidesPerView: 2.2,
              spaceBetween: 15,
            },
            640: {
              slidesPerView: 2.6,
              spaceBetween: 18,
            },
            768: {
              slidesPerView: 3.2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3.6,
              spaceBetween: 22,
            },
            1280: {
              slidesPerView: 4.2,
              spaceBetween: 24,
            },
          }}
          className="continuous-product-slider py-2!"
          aria-label="Research product collection"
        >
          {sortedProducts.map((product) => (
            <SwiperSlide key={product.id ?? product.slug} className="h-auto!">
              <ShowcaseCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Left Edge Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 bg-linear-to-r from-background via-background/70 to-transparent md:block lg:w-24"
        />

        {/* Right Edge Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 bg-linear-to-l from-background via-background/70 to-transparent md:block lg:w-24"
        />
      </div>

      {/* Section CTA */}
      <div data-aos="fade-up" className="mt-10 flex justify-center sm:mt-14">
        <Link
          href="/shop"
          className="group inline-flex items-center gap-5 rounded-full bg-linear-to-r from-primary-dark to-primary py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          Explore All Products
          <span className="flex size-9 items-center justify-center rounded-full border border-white/30 bg-white/15 transition-colors duration-300 group-hover:bg-white group-hover:text-primary-dark">
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}

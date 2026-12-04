"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, A11y } from "swiper/modules";
import { ArrowUpRight, FlaskConical } from "lucide-react";

import { products } from "@/data/products";
import type { Product, ProductVariant } from "@/types";

import "swiper/css";

/** Legacy/optional fields the card falls back to when a variant lacks them. */
type ShowcaseVariant = ProductVariant & {
  strength?: string;
  size?: string;
};

type ShowcaseProduct = Product & {
  price?: number | null;
  compareAt?: number | null;
  variants: ShowcaseVariant[];
};

interface ShowcaseCardProps {
  product: ShowcaseProduct;
}

function formatPrice(value: number | string | null | undefined): string | null {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value));
}

function ShowcaseCard({ product }: ShowcaseCardProps) {
  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasDiscount =
    price != null && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  return (
    <article className="showcase-product-card group relative flex h-full min-w-0 flex-col rounded-[24px] border border-primary/15 bg-white p-2 sm:rounded-[28px] sm:p-2.5">
      {/* Product Image */}

      <Link
        href={productUrl}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden rounded-[17px] sm:rounded-[20px]"
      >
        <figure className="relative aspect-[1/1.12] overflow-hidden bg-linear-to-b from-accent via-white to-accent-light">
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
            <span className="absolute bottom-3 left-3 z-10 rounded-full border border-white/80 bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-primary-dark shadow-sm backdrop-blur-md sm:text-xs">
              {strength}

              {variants.length > 1 && (
                <span className="ml-1 text-muted">+{variants.length - 1}</span>
              )}
            </span>
          )}

          {/* Floating Arrow */}

          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 z-10 flex size-9 items-center justify-center rounded-full border border-primary/20 bg-white/85 text-primary-dark shadow-sm backdrop-blur-md transition-all duration-500 group-hover:scale-105 group-hover:border-primary-dark group-hover:bg-primary-dark group-hover:text-white sm:size-11"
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

      <div className="flex flex-1 flex-col px-2 pt-4 pb-2 sm:px-3 sm:pb-3">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-muted uppercase sm:text-[11px]">
          <span className="size-1.5 shrink-0 rounded-full bg-primary" />

          {product.category || "Research Peptides"}
        </p>

        <Link href={productUrl} className="mt-2 block">
          <h3 className="font-heading line-clamp-2 text-base leading-tight font-semibold tracking-tight text-dark transition-colors duration-300 group-hover:text-primary-dark sm:text-xl">
            {product.name}
          </h3>
        </Link>

        {/* Price */}

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline gap-2">
            {formatPrice(price) ? (
              <>
                <span className="font-heading text-lg font-bold tracking-tight text-primary-dark sm:text-2xl">
                  {formatPrice(price)}
                </span>

                {hasDiscount && (
                  <span className="text-xs font-medium text-muted line-through sm:text-sm">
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
    </article>
  );
}

interface CardSliderProps {
  currentProduct?: Product | null;
}

export default function CardSlider({ currentProduct = null }: CardSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const pausedPositionRef = useRef<number | null>(null);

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

  const canLoop = sortedProducts.length >= 6;

  /* Pause immediately on hover */

  const pauseSlider = () => {
    const swiper = swiperRef.current;

    if (
      !swiper ||
      swiper.destroyed ||
      !canLoop ||
      pausedPositionRef.current !== null ||
      !swiper.autoplay?.running
    ) {
      return;
    }

    const currentPosition = swiper.getTranslate();

    pausedPositionRef.current = currentPosition;

    swiper.autoplay.stop();
    swiper.setTransition(0);
    swiper.setTranslate(currentPosition);
    swiper.updateProgress(currentPosition);
    swiper.animating = false;
  };

  /* Resume when mouse leaves */

  const resumeSlider = () => {
    const swiper = swiperRef.current;

    if (
      !swiper ||
      swiper.destroyed ||
      !canLoop ||
      pausedPositionRef.current === null
    ) {
      return;
    }

    pausedPositionRef.current = null;

    swiper.updateActiveIndex();
    swiper.updateSlidesClasses();
    swiper.autoplay.start();
  };

  if (!sortedProducts.length) return null;

  return (
    <section
      id="research-favorites"
      aria-labelledby="research-favorites-title"
      className="relative isolate overflow-hidden"
    >
      {/* Section Header */}

      <header className="mx-auto mb-6 max-w-4xl px-5 text-center">
        <h2
          id="research-favorites-title"
          data-aos="fade-up"
          className="section-heading"
        >
          Research <span className="text-primary">Favorites.</span>
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]"
        >
          Explore a diverse collection of compounds for laboratory research.
        </p>
      </header>

      {/* Product Carousel */}

      <div
        data-aos="fade-up"
        data-aos-delay="200"
        className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div onMouseEnter={pauseSlider} onMouseLeave={resumeSlider}>
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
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
            className="continuous-product-slider py-3!"
            aria-label="Research product collection"
          >
            {sortedProducts.map((product) => (
              <SwiperSlide key={product.id ?? product.slug} className="h-auto!">
                <ShowcaseCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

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

      <div data-aos="fade-up" className="mt-8 flex justify-center">
        <Link href="/shop" className="btn-primary">
          Explore All Products
        </Link>
      </div>
    </section>
  );
}

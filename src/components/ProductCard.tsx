"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Eye, FlaskConical } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

// Strength labels longer than this (blend labels like "BPC 5mg / TB 5mg")
// don't fit side by side on a small card, so they stack instead.
const SHORT_LABEL_MAX = 8;
const MAX_VARIANTS_IN_ROW = 4;

const formatPrice = (price: number | string | null | undefined) => {
  if (price == null || !Number.isFinite(Number(price))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));
};

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );

  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const { addItem } = useCart();

  const variants = product.variants ?? [];
  const variant = variants[selectedVariant];

  const inStock =
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0);

  const hasPrice =
    variant?.price != null && Number.isFinite(Number(variant.price));

  const canAdd = Boolean(variant && inStock && hasPrice);

  // Short strengths (10mg, 20mg, 30mg) share one row; long blend labels
  // or many options stack one per line, like tags.
  const stackVariants =
    variants.length > MAX_VARIANTS_IN_ROW ||
    variants.some((item) => String(item.label).length > SHORT_LABEL_MAX);

  const handleAddToCart = () => {
    if (!canAdd || adding) return;

    try {
      setAdding(true);
      setError("");

      if (!variant) return;
      addItem(product, variant, 1);
    } catch (err) {
      setError((err instanceof Error && err.message) || "Unable to add to cart.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-background p-1.5 shadow-sm sm:rounded-3xl transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl motion-reduce:transform-none sm:p-3">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-surface sm:rounded-2xl">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-dark"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <FlaskConical
                size={44}
                className="text-primary/40"
                strokeWidth={1.2}
              />
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={() => onQuickView?.(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-2 right-2 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-background/95 text-text shadow-sm transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark motion-reduce:transform-none sm:top-3 sm:right-3 sm:h-9 sm:w-9"
        >
          <Eye size={17} strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-0.5 pt-2 pb-0.5 sm:px-1.5 sm:pt-5 sm:pb-1">
        <Link
          href={`/products/${product.slug}`}
          className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
        >
          <h3 className="font-heading line-clamp-2 text-[15px] leading-5 font-semibold text-text transition-colors duration-200 group-hover:text-primary-dark sm:text-lg sm:leading-6">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 min-h-7 sm:mt-3 sm:min-h-9">
          {variants.length > 1 ? (
            <div
              className={
                stackVariants
                  ? "flex flex-col items-stretch gap-1.5 sm:gap-2"
                  : "grid gap-1.5 sm:flex sm:flex-nowrap sm:items-center sm:gap-2"
              }
              style={
                stackVariants
                  ? undefined
                  : {
                      gridTemplateColumns: `repeat(${variants.length}, minmax(0, 1fr))`,
                    }
              }
            >
              {variants.map((item, index) => {
                const selected = selectedVariant === index;

                const unavailable =
                  item.inStock === false ||
                  (item.stock != null && Number(item.stock) < 1);

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={unavailable}
                    onClick={() => {
                      setSelectedVariant(index);
                      setError("");
                    }}
                    aria-pressed={selected}
                    title={item.label}
                    className={`inline-flex h-7 min-w-0 items-center rounded-full border text-[11px] leading-none font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark sm:h-8 sm:text-[13px] ${
                      stackVariants
                        ? "w-full justify-start truncate px-3 sm:px-3.5"
                        : "justify-center px-1.5 sm:shrink-0 sm:px-3"
                    } ${
                      selected
                        ? "border-secondary bg-secondary text-white shadow-sm"
                        : "border-primary/20 bg-white text-dark hover:border-secondary/50 hover:bg-primary/5"
                    } ${unavailable ? "cursor-not-allowed opacity-40" : ""}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="inline-flex h-7 items-center justify-center rounded-full border border-secondary bg-secondary px-2.5 text-[11px] leading-none font-semibold whitespace-nowrap text-white shadow-sm sm:h-8 sm:px-3 sm:text-[13px]">
              {variant?.label ?? "Standard"}
            </span>
          )}
        </div>

        <div className="mt-auto pt-2 sm:pt-3">
          <div className="flex  flex-wrap items-center gap-x-2 gap-y-0.5 border-t border-border pt-2 sm:pt-3">
            <span className="font-heading text-base leading-none font-semibold text-text tabular-nums sm:text-xl">
              {hasPrice ? formatPrice(variant.price) : "Price pending"}
            </span>
            {hasPrice &&
              variant.compareAt != null &&
              Number(variant.compareAt) > Number(variant.price) && (
                <span className="text-xs text-muted line-through tabular-nums">
                  {formatPrice(variant.compareAt)}
                </span>
              )}
          </div>

          {error && (
            <p role="alert" className="mt-2 text-xs text-red-600">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!canAdd || adding}
            aria-label={`Add ${product.name} to cart`}
            className="btn-primary mt-2.5 h-10 w-full px-3 shadow-none! text-[13px] sm:mt-3 sm:h-13 sm:px-9 sm:text-sm"
          >
            {adding ? (
              <span className="flex items-center gap-2">
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  aria-hidden="true"
                />
                Adding...
              </span>
            ) : (
              <>
                <Plus size={16} strokeWidth={2} aria-hidden="true" />
                <span>
                  {!inStock
                    ? "Out of Stock"
                    : !hasPrice
                      ? "Unavailable"
                      : "Add to Cart"}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

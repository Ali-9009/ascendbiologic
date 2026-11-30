"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Eye, FlaskConical } from "lucide-react";
import { useCart } from "@/context/CartContext";

const MAX_VISIBLE_VARIANTS = 2;

const formatPrice = (price) => {
  if (price == null || !Number.isFinite(Number(price))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));
};

export default function ProductCard({ product, onQuickView }) {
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

  // Always include selected dosage in the visible list.
  const visibleIndices = Array.from(
    { length: Math.min(MAX_VISIBLE_VARIANTS, variants.length) },
    (_, index) => index
  );

  if (
    selectedVariant >= MAX_VISIBLE_VARIANTS &&
    visibleIndices.length === MAX_VISIBLE_VARIANTS
  ) {
    visibleIndices[MAX_VISIBLE_VARIANTS - 1] = selectedVariant;
  }

  const hiddenCount = Math.max(0, variants.length - MAX_VISIBLE_VARIANTS);

  const handleAddToCart = () => {
    if (!canAdd || adding) return;

    try {
      setAdding(true);
      setError("");

      addItem(product, variant, 1);
    } catch (err) {
      setError(err.message || "Unable to add to cart.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-background p-2 shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl motion-reduce:transform-none sm:p-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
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

        {product.badge && (
          <span className="absolute top-2 left-2 z-10 rounded-full border border-border/70 bg-background/95 px-2 py-1 text-[10px] leading-none font-semibold text-primary-dark shadow-sm sm:top-3 sm:left-3 sm:px-2.5 sm:py-1.5 sm:text-xs">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onQuickView?.(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-2 right-2 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-background/95 text-text shadow-sm transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark motion-reduce:transform-none sm:top-3 sm:right-3 sm:h-9 sm:w-9"
        >
          <Eye size={17} strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-1 pt-4 pb-1 sm:px-1.5 sm:pt-5">
        <Link
          href={`/products/${product.slug}`}
          className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
        >
          <h3 className="font-heading line-clamp-2 text-base leading-6 font-semibold text-text transition-colors duration-200 group-hover:text-primary-dark sm:text-lg">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 min-h-8">
          {variants.length > 1 ? (
            <div className="flex flex-nowrap items-center gap-1.5">
              {visibleIndices.map((index) => {
                const item = variants[index];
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
                    className={`inline-flex h-8 min-w-0 shrink-0 items-center justify-center rounded-lg border px-2 text-[10px] leading-none font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark sm:px-3 sm:text-xs ${
                      selected
                        ? "border-primary-dark bg-accent text-primary-dark shadow-sm"
                        : "border-border bg-background text-muted hover:border-primary hover:text-primary-dark"
                    } ${unavailable ? "cursor-not-allowed opacity-40" : ""}`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {hiddenCount > 0 && (
                <button
                  type="button"
                  onClick={() => onQuickView?.(product)}
                  aria-label={`View ${hiddenCount} more variants of ${product.name}`}
                  className="inline-flex h-8 min-w-0 shrink-0 items-center justify-center rounded-lg border border-border bg-surface px-2 text-[10px] leading-none font-semibold whitespace-nowrap text-muted transition-[background-color,border-color,color] duration-200 hover:border-primary hover:bg-accent hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark sm:px-3 sm:text-xs"
                >
                  +{hiddenCount}
                  <span className="hidden sm:inline"> more</span>
                </button>
              )}
            </div>
          ) : (
            <span className="inline-flex h-8 items-center justify-center rounded-lg border border-primary-dark bg-accent px-2 text-[10px] leading-none font-semibold whitespace-nowrap text-primary-dark shadow-sm sm:px-3 sm:text-xs">
              {variant?.label ?? "Standard"}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3">
          <div className="flex  flex-wrap items-center gap-x-2 gap-y-0.5 border-t border-border pt-3">
            <span className="font-heading text-lg leading-none font-semibold text-text tabular-nums sm:text-xl">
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
            className="relative mt-4 flex h-10 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(115deg,var(--color-primary-dark),var(--color-primary))] px-3 text-xs font-semibold text-white shadow-sm transition-[box-shadow,transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-sm motion-reduce:transform-none sm:h-11 sm:text-sm"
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

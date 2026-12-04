"use client";

import { Truck, Check } from "lucide-react";
import { CART_SETTINGS, formatCartMoney, useCart } from "@/context/CartContext";

export default function FreeShippingProgress({ compact = false }) {
  const { remaining, freeShippingProgress, qualifiesForFreeShipping } =
    useCart();

  const progress = Math.max(0, Math.min(100, freeShippingProgress));

  return (
    <div
      className={`relative isolate overflow-hidden rounded-2xl border border-primary/15 bg-linear-to-br from-white via-primary/5 to-primary/15 ${
        compact ? "p-3.5" : "p-5"
      }`}
    >
      {/* Decorative Curves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 -z-10 size-44 rounded-full border border-primary/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 -z-10 size-36 rounded-full border border-primary/10"
      />

      <div className="relative flex items-start gap-3">
        {/* Shipping Icon */}
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
            qualifiesForFreeShipping
              ? "border-primary-dark bg-primary-dark text-white"
              : "border-primary/20 bg-white text-primary-dark"
          }`}
        >
          {qualifiesForFreeShipping ? (
            <Check size={19} strokeWidth={2} />
          ) : (
            <Truck size={19} strokeWidth={1.7} />
          )}
        </span>

        <div className="min-w-0 flex-1">
          {/* Shipping Message */}
          <p className="text-xs leading-relaxed font-semibold text-dark sm:text-[13px]">
            {qualifiesForFreeShipping ? (
              <span className="text-primary-dark">
                You&apos;ve unlocked free shipping!
              </span>
            ) : (
              <>
                You&apos;re{" "}
                <strong className="font-bold text-primary-dark">
                  {formatCartMoney(remaining)}
                </strong>{" "}
                away from free shipping.
              </>
            )}
          </p>

          {/* Progress Bar */}
          <div
            role="progressbar"
            aria-label="Free shipping progress"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-3 h-2 overflow-hidden rounded-full bg-primary/15"
          >
            <div
              className="relative h-full overflow-hidden rounded-full bg-linear-to-r from-primary-dark to-primary transition-[width] duration-700 ease-out"
              style={{
                width: `${progress}%`,
              }}
            >
              {/* Subtle Striped Pattern */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[repeating-linear-gradient(120deg,transparent_0px,transparent_8px,rgba(255,255,255,0.15)_8px,rgba(255,255,255,0.15)_14px)]"
              />
            </div>
          </div>

          {/* Shipping Details */}
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-[11px] leading-relaxed text-muted sm:text-xs">
              Free shipping over{" "}
              <strong className="font-semibold text-dark">
                {formatCartMoney(CART_SETTINGS.freeShippingThreshold)}
              </strong>{" "}
              · Before taxes
            </p>

            <span className="text-[10px] font-bold text-primary-dark tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

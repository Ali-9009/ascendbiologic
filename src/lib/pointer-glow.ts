import type { PointerEvent } from "react";

// Pointer-following glow for cards. Pointer events can fire far more often
// than the screen refreshes, so the position is written at most once per
// animation frame, as --mouse-x / --mouse-y on the card.

const pending = new WeakMap<HTMLElement, { x: number; y: number }>();

export function handlePointerGlow(event: PointerEvent<HTMLElement>): void {
  if (event.pointerType === "touch") return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const alreadyScheduled = pending.has(card);

  pending.set(card, {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  });
  if (alreadyScheduled) return;

  requestAnimationFrame(() => {
    const point = pending.get(card);
    pending.delete(card);
    if (!point) return;
    card.style.setProperty("--mouse-x", `${point.x}px`);
    card.style.setProperty("--mouse-y", `${point.y}px`);
  });
}

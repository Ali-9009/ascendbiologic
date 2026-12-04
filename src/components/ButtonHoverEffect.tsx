"use client";

import { useEffect } from "react";

export default function ButtonHoverEffect() {
  useEffect(() => {
    function updatePosition(event: PointerEvent) {
      if (!(event.target instanceof Element)) return;

      const button = event.target.closest<HTMLElement>(".btn-primary");

      if (!button) return;

      // Ignore movement between children of the same button.
      if (
        event.relatedTarget instanceof Node &&
        button.contains(event.relatedTarget)
      ) {
        return;
      }

      const rect = button.getBoundingClientRect();

      button.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);

      button.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    }

    document.addEventListener("pointerover", updatePosition);
    document.addEventListener("pointerout", updatePosition);

    return () => {
      document.removeEventListener("pointerover", updatePosition);
      document.removeEventListener("pointerout", updatePosition);
    };
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Looping CSS animations keep running even when they are scrolled out of
// view, and every running loop competes for the frames of the one you are
// looking at. Sections marked with `data-pause-offscreen` get
// `data-offscreen` while they are not visible; globals.css pauses every
// animation inside them until they scroll back into view.
export default function PauseOffscreenAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
        }
      },
      // Resume slightly before a section enters the screen.
      { rootMargin: "200px 0px" },
    );

    const sections = document.querySelectorAll("[data-pause-offscreen]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.removeAttribute("data-offscreen"));
    };
  }, [pathname]);

  return null;
}

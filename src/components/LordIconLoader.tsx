"use client";

import { useEffect } from "react";

// Registers the <lord-icon> element for the whole site from the installed
// @lordicon/element package, so the animated icons ship with the site instead
// of depending on Lordicon's CDN script (which ad blockers and slow networks
// can stop). Mounted once in the root layout.
export default function LordIconLoader() {
  useEffect(() => {
    import("@lordicon/element")
      .then(({ defineElement }) => defineElement())
      .catch(() => {
        // Icons are decorative; the page works without them.
      });
  }, []);

  return null;
}

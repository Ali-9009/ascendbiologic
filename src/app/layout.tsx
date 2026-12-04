import ButtonHoverEffect from "@/components/ButtonHoverEffect";
import CartShell from "@/components/cart/CartShell";
import FloatingCart from "@/components/FloatingCart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NewsletterPopup from "@/components/NewsletterPopup";
import LordIconLoader from "@/components/LordIconLoader";
import PauseOffscreenAnimations from "@/components/PauseOffscreenAnimations";
import ResearcherGate from "@/components/ResearcherGate";
import "@/styles/globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";

export const metadata: Metadata = {
  metadataBase: new URL("https://ascendbiologic.vercel.app"),

  title: {
    default: "Ascend Biologic | Premium Research Peptides",
    template: "%s | Ascend Biologic",
  },

  description:
    "Explore research peptides at Ascend Biologic. Discover compounds intended exclusively for laboratory research and scientific applications.",

  applicationName: "Ascend Biologic",

  keywords: [
    "Ascend Biologic",
    "Research Peptides",
    "Laboratory Research",
    "Research Compounds",
    "Scientific Research",
    "Biotechnology",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Ascend Biologic | Premium Research Peptides",
    description:
      "Precision that advances research. Explore our collection of research peptides and laboratory compounds.",
    url: "https://ascendbiologic.vercel.app",
    siteName: "Ascend Biologic",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Ascend Biologic — Premium Research Peptides",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ascend Biologic | Premium Research Peptides",
    description:
      "Precision that advances research. Discover our research peptide collection.",
    images: ["/og-image.jpg"],
  },
};

// Heading Font - Archivo
const headingFont = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2",
  variable: "--font-archivo",
  display: "swap",
  weight: "400 900",
});

// Body Font - DM Sans
const bodyFont = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-dm-sans",
  display: "swap",
  weight: "400 700",
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable}`}
      // The inline script below adds data-researcher-verified before React
      // hydrates; that difference is expected.
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint: visitors who already passed the age gate
            get <html data-researcher-verified>, which hides the server-rendered
            gate instantly. Everyone else sees the gate as the very first
            thing on screen. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("ascend-researcher-verified-v1")==="accepted")document.documentElement.setAttribute("data-researcher-verified","true")}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">
        <CartShell>
          <ResearcherGate />
          <NewsletterPopup />
          <FloatingCart />
          <Header />
          {children}
          <Footer />
        </CartShell>
        <ButtonHoverEffect />
        <PauseOffscreenAnimations />
        <LordIconLoader />
      </body>
    </html>
  );
}

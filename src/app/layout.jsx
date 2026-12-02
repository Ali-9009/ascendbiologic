import ButtonHoverEffect from "@/components/ButtonHoverEffect";
import CartShell from "@/components/cart/CartShell";
import FloatingCart from "@/components/FloatingCart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NewsletterPopup from "@/components/NewsletterPopup";
import ResearcherGate from "@/components/ResearcherGate";
import "@/styles/globals.css";

import { Archivo, DM_Sans } from "next/font/google";

export const metadata = {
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
        url: "/assets-a/og-image.png",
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
    images: ["/assets-a/og-image.png"],
  },
  images: [
    {
      url: "/assets-a/og-image.png",
      width: 1200,
      height: 630,
      type: "image/png",
      alt: "Ascend Biologic — Premium Research Peptides",
    },
  ],
};

// Heading Font - Archivo
const headingFont = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

// Body Font - DM Sans
const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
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
      </body>
    </html>
  );
}
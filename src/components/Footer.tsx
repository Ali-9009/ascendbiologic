import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";

interface FooterLink {
  href: string;
  label?: string;
  name?: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const footerLinks: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "COA", href: "/coa" },
      { label: "Partner Program", href: "/partner-program" },
      { label: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Refund and Returns", href: "/refund-returns" },
    ],
  },
];

function PaymentMethods() {
  const paymentClass =
    "flex h-10 w-[66px] items-center justify-center rounded-lg border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:h-11 sm:w-[74px]";

  return (
    <ul
      aria-label="Accepted payment methods"
      className="flex flex-wrap items-center gap-2 sm:gap-3"
    >
      {/* American Express */}
      <li className={paymentClass} aria-label="American Express">
        <span className="flex h-7 w-12 flex-col items-center justify-center rounded-xs bg-[#006FCF] font-[Arial] text-[7px] leading-[1.1] font-extrabold tracking-tight text-white">
          AMERICAN
          <br />
          EXPRESS
        </span>
      </li>

      {/* Visa */}
      <li className={paymentClass} aria-label="Visa">
        <span className="font-[Arial] text-[22px] font-black tracking-[-1.5px] text-[#1434CB] italic">
          VISA
        </span>
      </li>

      {/* Mastercard */}
      <li className={paymentClass} aria-label="Mastercard">
        <span className="flex flex-col items-center gap-0.5">
          <span className="relative block h-5 w-[34px]">
            <span className="absolute top-0 left-0 size-5 rounded-full bg-[#EB001B]" />
            <span className="absolute top-0 right-0 size-5 rounded-full bg-[#F79E1B] mix-blend-multiply" />
          </span>

          <span className="font-[Arial] text-[7px] leading-none font-semibold text-[#252525]">
            mastercard
          </span>
        </span>
      </li>

      {/* Venmo */}
      <li className={paymentClass} aria-label="Venmo">
        <span className="flex items-center gap-0.5 font-[Arial] font-extrabold italic text-[#008CFF]">
          <span className="text-xl leading-none">V</span>
          <span className="text-[11px]">venmo</span>
        </span>
      </li>

      {/* Zelle */}
      <li className={paymentClass} aria-label="Zelle">
        <span className="font-[Arial] text-[23px] font-extrabold tracking-[-1.8px] text-[#6D1ED4]">
          Zelle
        </span>
      </li>
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate w-full overflow-hidden border-t border-white/10 bg-secondary text-white">
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(45,183,176,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,183,176,0.035)_1px,transparent_1px)] bg-size-[48px_48px] mask-[linear-gradient(to_bottom,transparent,black)]"
      />

      {/* Soft Ambient Highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 size-[400px] rounded-full bg-primary/5 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 size-[400px] rounded-full bg-primary/8 blur-[150px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-8 pb-10 sm:pt-16 sm:pb-10 lg:grid-cols-[1.5fr_0.8fr_0.8fr_0.9fr] lg:gap-12 lg:pt-14">
          {/* Brand Column */}

          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Ascend Biologic homepage"
              className="inline-flex items-center"
            >
              <Image
                src="/assets-a/ascendbiologic.png"
                alt="Ascend Biologic"
                width={200}
                height={100}
                className="h-auto w-36 brightness-0 invert sm:w-44"
              />
            </Link>

            <p className="max-w-[330px] text-sm leading-[1.85] text-white">
              Advancing scientific exploration through a diverse collection of
              research peptides and laboratory compounds.
            </p>
          </div>

          {/* Navigation Columns */}

          {footerLinks.map((column) => (
            <nav
              key={column.title}
              aria-label={`${column.title} footer links`}
              className="min-w-0"
            >
              <h3 className="font-heading text-base font-bold tracking-tight text-white">
                {column.title}
              </h3>

              {/* Heading Accent */}

              <span
                aria-hidden="true"
                className="mt-3 mb-5 block h-0.5 w-8 rounded-full bg-linear-to-r from-primary to-primary/10"
              />

              <ul className="space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-md text-white transition-colors duration-300 hover:text-primary-light"
                    >
                      {link.label ?? link.name}

                      <ArrowUpRight
                        aria-hidden="true"
                        size={12}
                        className="-translate-x-1 text-primary-light opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* FDA Disclaimer */}

        <section
          aria-labelledby="footer-fda-title"
          className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-white/5 to-white/2 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:rounded-3xl sm:p-6"
        >
          {/* Subtle Highlight */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 size-52 rounded-full bg-primary/5 blur-3xl"
          />

          <div className="relative flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary-light shadow-sm sm:size-10">
              <ShieldAlert size={20} strokeWidth={1.7} aria-hidden="true" />
            </span>

            <h3
              id="footer-fda-title"
              className="font-heading text-base font-semibold text-white sm:text-lg"
            >
              FDA Disclaimer
            </h3>
          </div>

          <p className="relative mt-3 text-xs leading-[1.9] text-white/80 sm:text-[13px]">
            These products have not been evaluated or approved by the United
            States Food and Drug Administration, and no statement published on
            this site has been evaluated by it. They are not drugs, foods,
            dietary supplements, cosmetics, or medical devices, and nothing
            offered or described here is intended to diagnose, treat, cure,
            mitigate, or prevent any disease or health condition. For in-vitro
            laboratory research use only.
          </p>
        </section>

        {/* Payment Methods */}

        <div className="mt-7 flex flex-col gap-5 border-b border-white/10 pb-7 sm:mt-9 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-sm font-bold text-white">
              Payment Methods
            </h3>

            <p className="mt-1.5 text-xs text-white/80">
              Payment options available at checkout.
            </p>
          </div>

          <PaymentMethods />
        </div>

        {/* Copyright */}

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/80">
            © {new Date().getFullYear()} Ascend Biologic. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs font-medium text-primary-light">
            <span className="relative flex size-2 items-center justify-center">
              <span className="absolute size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />
              <span className="relative size-1.5 rounded-full bg-primary" />
            </span>
            Advancing Scientific Research.
          </p>
        </div>

        {/* Premium Brand Watermark */}

        <div
          aria-hidden="true"
          className="pointer-events-none w-full overflow-hidden select-none"
        >
          <svg
            viewBox="0 0 1200 140"
            className="block h-auto w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="footerBrandGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="var(--color-primary-light)"
                  stopOpacity="0.25"
                />

                <stop
                  offset="55%"
                  stopColor="var(--color-primary)"
                  stopOpacity="0.12"
                />

                <stop
                  offset="100%"
                  stopColor="var(--color-primary)"
                  stopOpacity="0.015"
                />
              </linearGradient>
            </defs>

            <text
              x="600"
              y="118"
              textAnchor="middle"
              textLength="1190"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footerBrandGradient)"
              className="font-heading text-[140px] font-black tracking-[-0.065em]"
            >
              ASCEND BIOLOGIC
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}

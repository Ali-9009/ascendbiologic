"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Search,
  UserRound,
  ShoppingBag,
  FlaskConical,
  ChevronRight,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import HeaderSearch from "./HeaderSearch";

const navLinks = [
  { name: "Shop", href: "/shop" },
  { name: "COA", href: "/coa" },
  { name: "About", href: "/about" },
  { name: "FAQs", href: "/faqs" },
  { name: "Contact", href: "/contact" },
  { name: "Partner Program", href: "/partner-program" },
  { name: "Track Order", href: "/track-order" },
];

function AnnouncementBar() {
  const discounts = [
    { quantity: "Buy 2", discount: "5% OFF" },
    { quantity: "Buy 3–4", discount: "10% OFF" },
    { quantity: "Buy 5–9", discount: "15% OFF" },
    { quantity: "Buy 10+", discount: "20% OFF" },
  ];

  const particles = Array.from({ length: 24 }, (_, index) => ({
    id: index,
    left: `${(index * 17.3) % 100}%`,
    size: 2 + (index % 4),
    duration: `${2.5 + (index % 5) * 0.7}s`,
    delay: `-${index * 0.45}s`,
    opacity: 0.25 + (index % 4) * 0.15,
  }));

  function AnnouncementContent({ duplicate = false }) {
    return (
      <div
        aria-hidden={duplicate ? true : undefined}
        className="flex shrink-0 items-center gap-4 whitespace-nowrap px-5 xl:gap-6"
      >
        {/* Promotion Title */}
        <span className="flex shrink-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="relative flex size-2.5 items-center justify-center"
          >
            <span className="absolute size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />

            <span className="relative size-2 rounded-full bg-primary-dark" />
          </span>

          <span className="font-heading text-[12px] font-extrabold tracking-[0.06em] text-primary-dark">
            BUY MORE, SAVE MORE
          </span>
        </span>

        {/* Divider */}
        <span aria-hidden="true" className="h-4 w-px bg-primary/25" />

        {/* Discount Tiers */}
        <div className="flex items-center gap-4 xl:gap-6">
          {discounts.map((item, index) => (
            <div
              key={item.quantity}
              className="flex items-center gap-4 xl:gap-6"
            >
              <span className="flex items-center gap-1.5 text-[12px]">
                <span className="font-medium text-dark/80">
                  {item.quantity}:
                </span>

                <strong className="font-heading rounded-md border border-primary/15 bg-white/75 px-2 py-1 text-[11px] font-extrabold text-primary-dark">
                  {item.discount}
                </strong>
              </span>

              {index !== discounts.length - 1 && (
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-primary/50"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside
      aria-label="Volume discount promotion"
      className="relative isolate w-full overflow-hidden border-b border-primary/15 bg-linear-to-r from-primary/15 via-accent-light to-primary/15 py-2"
    >
      {/* Subtle Diagonal Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(125deg,transparent_0px,transparent_35px,rgba(255,255,255,0.5)_36px,transparent_70px)]"
      />

      {/* Soft Center Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.65),transparent_75%)]"
      />

      {/* Continuously Falling Water Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
      >
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="announcement-particle absolute top-0 rounded-full bg-linear-to-b from-white/20 to-primary"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size * 1.8,
              opacity: particle.opacity * 0.65,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Desktop — Static */}
      <div className="relative z-10 mx-auto hidden max-w-7xl items-center justify-center xl:flex">
        <AnnouncementContent />
      </div>

      {/* Mobile & Tablet — Infinite Marquee */}
      <div className="announcement-mobile relative z-10 overflow-hidden xl:hidden">
        {/* Left Edge Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 bg-linear-to-r from-[#dff4f2] to-transparent"
        />

        {/* Right Edge Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-6 bg-linear-to-l from-[#dff4f2] to-transparent"
        />

        <div className="announcement-marquee flex w-max items-center motion-reduce:animate-none">
          <AnnouncementContent />
          <AnnouncementContent duplicate />
        </div>
      </div>
    </aside>
  );
}

function MobileSidebar({ open, onClose, pathname }) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[100] lg:hidden ${
        open ? "visible" : "invisible delay-300"
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        inert={!open}
        className={`absolute inset-y-0 right-0 flex w-[min(340px,90vw)] flex-col bg-white shadow-xl transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EEE6EF] px-5 py-4">
          <Link href="/" onClick={onClose} aria-label="Spectrum home">
            <Image
              src="/assets-a/ascendbiologic.webp"
              alt="Spectrum Biosciences"
              width={160}
              height={55}
              className="h-10 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="text-primary hover:bg-primary flex size-9 items-center justify-center rounded-full bg-[#E3F2FF] transition-colors hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <nav
          aria-label="Sidebar navigation"
          className="flex-1 overflow-y-auto px-4 py-5"
        >
          <p className="mb-3 px-3 text-[11px] font-bold tracking-[0.12em] text-[#9B8C9F] uppercase">
            Navigation
          </p>

          <div className="space-y-1">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-sans text-sm font-semibold transition-colors ${
                    active
                      ? "text-primary bg-[#E3F2FF]"
                      : "hover:text-primary text-[#514653]"
                  }`}
                >
                  {link.name}
                  <ChevronRight
                    size={17}
                    className={active ? "text-primary" : "text-[#B6A7BA]"}
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-6 border-t border-[#EEE6EF] pt-5">
            <p className="mb-3 px-3 text-[11px] font-bold tracking-[0.12em] text-[#9B8C9F] uppercase">
              Account
            </p>

            <Link
              href="/account"
              onClick={onClose}
              className="hover:text-primary flex items-center gap-3 rounded-xl px-4 py-3.5 text-[14px] font-semibold text-[#514653] transition-colors hover:bg-[#FAF5FB]"
            >
              <UserRound size={19} />
              My Account
              <ChevronRight size={17} className="ml-auto text-[#B6A7BA]" />
            </Link>
          </div>
        </nav>

        <div className="border-t border-[#EEE6EF] px-5 py-4">
          <p className="flex items-center gap-2 text-[11px] text-[#8B7E8E]">
            <FlaskConical size={15} className="text-primary" />
            For laboratory research use only
          </p>
        </div>
      </aside>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  return (
    <>
      <AnnouncementBar />

      <header
        className={`sticky top-0 z-50 w-full border-b transition-[background-color,backdrop-filter,box-shadow,border-color] duration-500 ease-in-out ${
          scrolled
            ? "border-white/40 bg-white/65 shadow-[0_10px_40px_rgba(7,59,104,0.10)] backdrop-blur-[24px] backdrop-saturate-150"
            : "border-[#E2EDF2] bg-white shadow-none backdrop-blur-none"
        } `}
      >
        <div
          className={`mx-auto grid max-w-[1360px] grid-cols-[1fr_auto] items-center gap-4 px-4 transition-[padding] duration-300 ease-in-out sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10 ${scrolled ? "py-1" : "py-2"} `}
        >
          <Link
            href="/"
            aria-label="Spectrum Biosciences home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/assets-a/ascendbiologic.webp"
              alt="Spectrum Biosciences"
              width={200}
              height={65}
              priority
              className="h-16 w-auto origin-left object-contain transition-[height] duration-300 ease-in-out"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-center gap-7 lg:flex xl:gap-10"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group text-md relative font-sans font-medium whitespace-nowrap transition-colors duration-300 ${
                    active
                      ? "text-primary"
                      : "hover:text-primary text-[#514654]"
                  }`}
                >
                  {link.name}

                  <span
                    className={`bg-secondary absolute -bottom-2 left-0 h-[2px] rounded-full transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end">
            <button
              type="button"
              data-header-search-trigger
              onClick={() => {
                setSearchOpen((current) => !current);
                setMenuOpen(false);
              }}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              aria-controls="header-search"
              className="text-primary relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            <Link
              href="/account"
              aria-label="My account"
              className="text-primary relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              <UserRound size={21} />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart, ${cartCount} items`}
              className="text-primary relative flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11"
            >
              <ShoppingBag size={21} strokeWidth={1.8} />

              {cartCount > 0 && (
                <span className="bg-secondary absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 font-sans text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(true);
                setSearchOpen(false);
              }}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="text-primary flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:bg-[#E3F2FF] sm:h-11 sm:w-11 lg:hidden"
            >
              <Menu size={24} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />

      <style jsx global>{`
        @keyframes spectrum-announcement-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .announcement-track {
          animation: spectrum-announcement-scroll 45s linear infinite;
          will-change: transform;
        }

        @media (max-width: 640px) {
          .announcement-track {
            animation-duration: 35s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-track {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

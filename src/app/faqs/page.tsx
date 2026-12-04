import type { ReactNode } from "react";
import Link from "next/link";
import {
  Plus,
  FlaskConical,
  PackageCheck,
  FileCheck2,
  MessageCircle,
} from "lucide-react";

import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about Ascend Biologic research peptides, product documentation, shipping, and ordering.",
};

const groups = [
  {
    id: "research",
    title: "Products & Research",
    icon: FlaskConical,
    items: [
      {
        question: "What are research peptides?",
        answer:
          "Research peptides are short chains of amino acids used in scientific and laboratory investigations. Our collection is intended exclusively for research applications.",
      },
      {
        question: "Are your products intended for human use?",
        answer:
          "No. All Ascend Biologic products are intended for laboratory research only. They are not intended for human consumption, veterinary use, or therapeutic applications.",
      },
      {
        question: "How should research peptides be stored?",
        answer:
          "Storage requirements vary by compound. Refer to the product-specific documentation and follow your laboratory's established handling procedures.",
      },
      {
        question: "Do you provide dosing instructions?",
        answer:
          "No. We do not provide personal-use, dosing, or administration guidance. Products are supplied exclusively for appropriate scientific research.",
      },
    ],
  },
  {
    id: "orders",
    title: "Orders & Shipping",
    icon: PackageCheck,
    items: [
      {
        question: "Do you offer volume discounts?",
        answer:
          "Yes. Eligible products offer 10% savings on 3-vial packs and 15% savings on 5-vial packs. Available discounts are displayed on the product page.",
      },
      {
        question: "How are shipping charges calculated?",
        answer:
          "Applicable shipping charges and available delivery options are displayed during checkout before you complete your order.",
      },
      {
        question: "Can I modify my shopping cart?",
        answer:
          "Yes. You can adjust quantities, remove products, or clear your cart at any time before completing your order.",
      },
      {
        question: "How can I get help with my order?",
        answer:
          "Contact our support team with your order reference and a brief description of your inquiry. Please do not include sensitive payment information.",
      },
    ],
  },
  {
    id: "documentation",
    title: "Quality & Documentation",
    icon: FileCheck2,
    items: [
      {
        question: "Where can I find certificates of analysis?",
        answer:
          "Visit our Certificate of Analysis library or the documentation section of an individual product page to explore available batch-specific reports.",
      },
      {
        question: "What information is included in a COA?",
        answer:
          "A Certificate of Analysis may include compound identification, purity results, analytical methods, and batch information, depending on the available laboratory documentation.",
      },
      {
        question: "What if a certificate is unavailable?",
        answer:
          "Contact our team to inquire about the documentation available for your selected product or batch.",
      },
    ],
  },
];

/* ==========================================
   FAQ ITEM
========================================== */

interface FAQItemProps {
  question: string;
  answer: ReactNode;
}

function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <details className="group/faq overflow-hidden rounded-2xl border border-primary/15 bg-white transition-colors duration-300 hover:border-primary/30 open:border-primary/30 open:bg-primary/2">
      <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-left marker:content-none sm:px-5 [&::-webkit-details-marker]:hidden">
        <span className="text-md leading-relaxed font-semibold text-dark transition-colors duration-300 group-open/faq:text-primary-dark sm:text-[16px]">
          {question}
        </span>

        {/* Expand Button */}
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-primary/2 text-primary-dark transition-all duration-300 group-open/faq:border-primary/30 group-open/faq:bg-primary/15"
        >
          <Plus
            size={17}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-open/faq:rotate-45"
          />
        </span>
      </summary>

      <div className="px-4 pb-5 sm:px-5">
        <p className="border-t border-primary/10 pt-4 text-md leading-7 text-muted">
          {answer}
        </p>
      </div>
    </details>
  );
}

/* ==========================================
   FAQ PAGE
========================================== */

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        variant="faq"
        title="Your Questions."
        highlight="Our Answers."
        description="Everything you need to know about research, orders, and documentation."
      />

      <section
        aria-label="Frequently asked questions"
        className="px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl">
          {/* =====================================
              CATEGORY NAVIGATION
          ===================================== */}

          <nav
            aria-label="FAQ topics"
            className="mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:mb-12 sm:gap-3"
          >
            {groups.map(({ id, title, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-secondary/15 bg-white px-4 py-2.5 text-sm font-semibold text-secondary shadow-[0_3px_10px_rgba(8,13,16,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary hover:bg-secondary hover:text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark motion-reduce:transform-none sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm"
              >
                <Icon
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 text-primary-dark transition-colors duration-300 group-hover:text-primary-light"
                />

                {title}
              </a>
            ))}
          </nav>

          {/* =====================================
              FAQ GROUPS
          ===================================== */}

          <div className="space-y-9 sm:space-y-12">
            {groups.map(({ id, title, icon: Icon, items }, index) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="scroll-mt-36"
              >
                {/* Category Heading */}

                <header className="mb-5 flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-linear-to-br from-white to-primary/15 text-primary-dark">
                    <Icon size={21} strokeWidth={1.6} />
                  </span>

                  <div>
                    <h2
                      id={`${id}-heading`}
                      className="font-heading mt-0.5 text-xl font-semibold tracking-tight text-dark sm:text-2xl"
                    >
                      {title}
                    </h2>
                  </div>

                  <span
                    aria-hidden="true"
                    className="ml-3 hidden h-px flex-1 bg-linear-to-r from-primary/20 to-transparent sm:block"
                  />
                </header>

                {/* Questions */}

                <div className="space-y-2.5">
                  {items.map((item) => (
                    <FAQItem
                      key={item.question}
                      question={item.question}
                      answer={item.answer}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

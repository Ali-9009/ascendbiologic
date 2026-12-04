"use client";

import { type ReactNode, useState, useId } from "react";
import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";

interface FaqEntry {
  question: string;
  answer: ReactNode;
}

interface FAQItemProps {
  faq: FaqEntry;
  isOpen: boolean;
  onToggle: () => void;
}

const faqs: FaqEntry[] = [
  {
    question: "What are research peptides?",
    answer:
      "Research peptides are short chains of amino acids used for laboratory, in vitro, or analytical science work. They are not approved for human or veterinary use and are intended solely for experimental or research purposes.",
  },
  {
    question: "How should the peptides be stored?",
    answer:
      "Peptides are best kept in cool, dry conditions and protected from moisture. Refer to the specific product documentation for recommended storage conditions. After reconstitution, follow laboratory-specific guidance and the instructions indicated on the product page.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Orders placed by 3 PM EST ship the same or next business day. Delivery times depend on the destination; most U.S. orders arrive in 3 business days with standard services.",
  },
  {
    question: "What is your refund / return policy?",
    answer: (
      <>
        Because these are specialized research compounds, we do not accept
        returns once the product has left the facility, unless there is an error
        on our part or the product fails QC. If you believe there is a quality
        issue, contact us at{" "}
        <a
          href="mailto:research@ascendbiologic.com"
          className="font-semibold text-primary-dark underline-offset-4 hover:underline"
        >
          research@ascendbiologic.com
        </a>{" "}
        with your order number and batch/lot information, and we will review the
        COA and available options.
      </>
    ),
  },
  {
    question: "Are you responsible for how your peptides are used?",
    answer: (
      <>
        All compounds sold by Ascend Biologic are for laboratory research use
        only and are not intended for human or veterinary consumption. We do not
        condone, support, or accept any misuse of our products.
        <strong className="mt-3 block font-semibold text-dark">
          By purchasing from our site, you agree that you are solely responsible
          for how these compounds are handled, stored, and used. Ascend Biologic
          assumes no liability for misuse or non-research applications.
        </strong>
      </>
    ),
  },
];

function FAQItem({ faq, isOpen, onToggle }: FAQItemProps) {
  const id = useId();
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;

  return (
    <article
      className={`group overflow-hidden rounded-2xl border transition-[background-color,border-color] duration-500 ${
        isOpen
          ? "border-primary/25 bg-white"
          : "border-border bg-white hover:border-primary/30"
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-6 sm:py-5"
        >
          {/* Question */}
          <span
            className={`font-heading text-sm leading-snug font-semibold tracking-tight transition-colors duration-300 sm:text-base lg:text-[17px] ${
              isOpen
                ? "text-primary-dark"
                : "text-dark group-hover:text-primary-dark"
            }`}
          >
            {faq.question}
          </span>

          {/* Accordion Icon */}
          <span
            aria-hidden="true"
            className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color] duration-300 sm:size-9 ${
              isOpen
                ? "border-primary-dark bg-primary-dark text-white"
                : "border-border bg-surface text-dark group-hover:border-primary/30 group-hover:text-primary-dark"
            }`}
          >
            <Plus
              size={17}
              strokeWidth={1.8}
              className={`transition-transform duration-500 ease-out motion-reduce:transition-none ${
                isOpen ? "rotate-45" : "rotate-0"
              }`}
            />
          </span>
        </button>
      </h3>

      {/* Animated Answer */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-4 pb-5 sm:px-6 sm:pb-6">
            <div className="mb-4 h-px bg-primary/15" />

            <p className="max-w-3xl text-sm leading-[1.85] text-muted sm:text-[15px]">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <header
          data-aos="fade-up"
          className="mx-auto mb-9 max-w-3xl text-center sm:mb-12"
        >
          <h2 id="faq-heading" className="section-heading">
            Frequently Asked <span className="text-primary">Questions.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
            Everything you need to know about our research compounds, shipping,
            and order policies.
          </p>
        </header>

        {/* FAQ Accordion */}
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div
          data-aos="fade-up"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center sm:mt-10"
        >
          <p className="text-[15px] text-muted">Still have questions?</p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark transition-colors duration-300 hover:text-primary"
          >
            Contact our team
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

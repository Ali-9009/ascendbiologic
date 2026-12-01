"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  FileCheck2,
  FileSearch,
  FlaskConical,
  ShieldCheck,
  Search,
  X,
} from "lucide-react";

import { products } from "@/data/products";
import { coaRecords } from "@/data/coa-records";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

function CoACard({ product }) {
  const [variantIndex, setVariantIndex] = useState(product.defaultVariant ?? 0);

  const variants = product.variants || [];
  const variant = variants[variantIndex] || variants[0];

  const realRecord =
    coaRecords[`${product.slug}:${variant?.id}`] ||
    coaRecords[variant?.id] ||
    null;

  const sampleNumber = (Number(product.id) || 1) * 17 + variantIndex * 13;

  const samplePurity = (98.5 + (sampleNumber % 140) / 100).toFixed(2);

  const record = realRecord || {
    demo: true,
    purity: `${samplePurity}%`,
    lot: `DEMO-${String(product.id).padStart(3, "0")}`,
    testDate: "Sample · 2026",
    laboratory: "Demo Laboratory",
    methodology: "HPLC / Mass Spec",
  };

  const isDemo = !realRecord || Boolean(record.demo);
  const pdfUrl = record.pdfUrl;
  const hasCertificate = !isDemo && Boolean(pdfUrl);

  const details = [
    {
      label: "Batch / Lot",
      value: record.lot || "Not provided",
      accent: true,
    },
    {
      label: "Test Date",
      value: record.testDate || "Not provided",
    },
    {
      label: "Laboratory",
      value: record.laboratory || "Not provided",
    },
    {
      label: "Methodology",
      value: record.methodology || "Not provided",
    },
  ];

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-primary/15 bg-white p-4 shadow-[0_4px_20px_rgba(8,13,16,0.035)] transition-all duration-500 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_15px_40px_rgba(45,183,176,0.12)] sm:p-5">
      {/* Top Gradient Accent */}
      <span
        aria-hidden="true"
        className="absolute inset-x-5 top-0 h-[3px] rounded-full bg-linear-to-r from-primary-dark via-primary-light to-transparent"
      />

      {/* =====================================
          PRODUCT HEADER
      ===================================== */}

      <header className="flex min-w-0 items-center gap-3">
        {/* Product Thumbnail */}

        <figure className="relative size-[72px] shrink-0 overflow-hidden rounded-xl border border-primary/10 bg-linear-to-br from-white to-primary/5 sm:size-20">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="80px"
              className="object-contain transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical size={28} className="text-primary/40" />
            </div>
          )}
        </figure>

        {/* Product Information */}

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium text-muted">
            {product.category || "Research Peptides"}
          </p>

          <h2 className="font-heading mt-1 text-base leading-tight font-bold tracking-tight text-dark sm:text-lg">
            {product.name}
          </h2>

          {variant?.label && (
            <p className="mt-1 text-[11px] text-muted">{variant.label}</p>
          )}
        </div>

        {/* Certificate Status */}

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-1 text-[9px] font-semibold whitespace-nowrap text-primary-dark">
          <span className="relative flex size-1.5">
            <span className="absolute size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />

            <span className="relative size-full rounded-full bg-primary" />
          </span>

          {hasCertificate
            ? "COA Available"
            : isDemo
              ? "Sample COA"
              : "COA Pending"}
        </span>
      </header>

      {/* =====================================
          VARIANT SELECTOR
      ===================================== */}

      {variants.length > 1 && (
        <div
          role="group"
          aria-label={`Select strength for ${product.name}`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {variants.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={variantIndex === index}
              onClick={() => setVariantIndex(index)}
              className={`rounded-full border px-3 py-1 text-[10px] font-semibold transition-all duration-300 ${
                variantIndex === index
                  ? "border-primary/40 bg-primary/15 text-primary-dark"
                  : "border-primary/10 bg-white text-muted hover:border-primary/30"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* =====================================
          PURITY & PACKAGING PANELS
      ===================================== */}

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {/* Purity */}

        <div className="relative isolate overflow-hidden rounded-2xl border border-primary/30 bg-linear-to-br from-white to-primary/10 p-3">
          <span
            aria-hidden="true"
            className="absolute -top-8 -right-8 -z-10 size-24 rounded-full border border-primary/15"
          />

          <div className="flex items-center justify-between gap-1">
            <p className="text-[9px] font-bold tracking-wider text-primary-dark uppercase">
              HPLC Purity
            </p>

            <Check
              size={13}
              strokeWidth={2}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />
          </div>

          <p className="font-heading mt-2 text-lg leading-none font-bold tracking-tight text-primary-dark">
            {record.purity || "See Report"}
          </p>

          <p className="mt-1.5 text-[10px] text-muted">
            {isDemo ? "Illustrative Value" : "Reported Purity"}
          </p>
        </div>

        {/* Packaging */}

        <div className="rounded-2xl border border-primary/10 bg-linear-to-br from-white to-surface p-3">
          <div className="flex items-center justify-between gap-1">
            <p className="text-[9px] font-bold tracking-wider text-muted uppercase">
              Unit Packaging
            </p>

            <FlaskConical
              size={13}
              strokeWidth={1.7}
              className="shrink-0 text-muted"
            />
          </div>

          <p className="font-heading mt-2 text-lg leading-none font-bold tracking-tight text-dark">
            Single Vial
          </p>

          <p className="mt-1.5 text-[10px] text-muted">
            {variant?.label || "Research Compound"}
          </p>
        </div>
      </div>

      {/* =====================================
          LABORATORY INFORMATION
      ===================================== */}

      <dl className="mt-3 grid grid-cols-2 overflow-hidden rounded-xl border border-primary/10 bg-white">
        {details.map((detail, index) => (
          <div
            key={detail.label}
            className={`min-w-0 px-3 py-3 ${
              index % 2 === 0 ? "border-r border-primary/10" : ""
            } ${index < 2 ? "border-b border-primary/10" : ""}`}
          >
            <dt className="text-[9px] font-bold tracking-wider text-muted uppercase">
              {detail.label}
            </dt>

            <dd
              className={`mt-1.5 text-[11px] leading-relaxed font-semibold wrap-break-word ${
                detail.accent ? "text-primary-dark" : "text-dark"
              }`}
            >
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* =====================================
          CERTIFICATE STATUS NOTE
      ===================================== */}

      <div className="mt-3 flex items-start gap-2 rounded-xl border border-primary/10 bg-primary/5 px-3 py-2.5">
        <ShieldCheck
          size={16}
          strokeWidth={1.7}
          className="mt-0.5 shrink-0 text-primary-dark"
        />

        <p className="text-xs leading-relaxed font-medium text-dark/75">
          {isDemo
            ? "Sample laboratory data for demonstration only."
            : hasCertificate
              ? "Batch documentation available for review."
              : "Batch documentation is not yet available."}
        </p>
      </div>

      {/* =====================================
          CERTIFICATE BUTTON
      ===================================== */}

     
    </article>
  );
}

export default function CoALibrary() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("all");
  const catalog = useMemo(
    () =>
      products
        .filter((product) => product.active !== false)
        .flatMap((product) =>
          (product.variants || []).map((variant) => ({
            product,
            variant,
            record: coaRecords[`${product.slug}:${variant.id}`] || null,
          })),
        ),
    [],
  );
  const categories = useMemo(
    () => [
      ...new Set(
        catalog.map(({ product }) => product.category).filter(Boolean),
      ),
    ],
    [catalog],
  );
  const filtered = useMemo(
    () =>
      catalog.filter(({ product, variant, record }) => {
        if (filter === "available" && (record?.demo || !record?.pdfUrl))
          return false;
        if (filter === "pending" && !record?.demo && record?.pdfUrl)
          return false;
        if (category !== "all" && product.category !== category) return false;
        return `${product.name} ${product.slug} ${product.category || ""} ${variant.label} ${record?.lot || ""} ${record?.accession || ""}`
          .toLowerCase()
          .includes(query.trim().toLowerCase());
      }),
    [catalog, query, filter, category],
  );
  const availableCount = catalog.filter(({ record }) =>
    Boolean(record?.pdfUrl && !record?.demo),
  ).length;

  return (
    <main className="min-h-screen bg-white">
      <PageHero
        variant="coa"
        title="Quality Through"
        highlight="Transparency."
        description="Explore batch-specific certificates and analytical documentation."
      />

      <section
        aria-label="Certificate of Analysis library"
        className="relative px-4 py-10 sm:px-6 sm:py-14 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex min-w-0 flex-col gap-3 border-b border-[#EEE6EF] pb-6 sm:flex-row sm:items-center sm:gap-4">
            <div className="relative w-full min-w-0 sm:flex-1 lg:max-w-[390px]">
              <Search
                size={17}
                className="text-primary/60 pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 sm:left-4"
              />
              <label htmlFor="coa-search" className="sr-only">
                Search products or batches
              </label>
              <input
                id="coa-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search compounds..."
                className="focus:border-primary h-11 w-full min-w-0 rounded-2xl border border-[#E8DCEA] bg-white pr-9 pl-9 text-[12px] text-[#29232D] outline-none placeholder:text-[#A69BA9] sm:h-12 sm:pl-11 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="text-primary absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full hover:bg-[#F6E5F7]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <CustomSelect
              id="coa-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="Filter category"
              className="w-full sm:w-[190px] sm:shrink-0 lg:ml-auto"
              options={[
                { value: "all", label: "All categories" },
                ...categories.map((name) => ({
                  value: name,
                  label: name,
                })),
              ]}
            />
          </div>
          {filtered.length ? (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
              {Array.from(
                new Map(
                  filtered.map((item) => [item.product.slug, item.product])
                ).values()
              ).map((product) => (
                <CoACard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <FileSearch size={33} className="text-primary/30" />
              <h2 className="font-heading text-primary mt-4 text-xl font-bold">
                No matching records
              </h2>
              <p className="mt-2 text-sm text-[#817586]">
                Try another compound, strength, or filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                  setCategory("all");
                }}
                className="btn-primary mt-5"
              >
                Clear Filters
              </button>
            </div>
          )}
          <p className="mt-10 flex items-start gap-2 rounded-2xl border border-primary/10 bg-primary/5 p-4 text-xs leading-relaxed text-muted sm:p-5">
            <FileCheck2
              size={18}
              strokeWidth={1.7}
              className="mt-0.5 shrink-0 text-primary-dark"
            />
            Sample laboratory values are for demonstration purposes only. Refer
            to actual batch-specific certificates for analytical results. All
            products are intended for research use only.
          </p>
        </div>
      </section>
    </main>
  );
}

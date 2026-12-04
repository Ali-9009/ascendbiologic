import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

interface LegalPageProps {
  title: string;
  sections: LegalSection[];
  lastUpdated?: string;
}

export default function LegalPage({
  title,
  sections,
  lastUpdated,
}: LegalPageProps) {
  return (
    <main className="min-h-screen">
      {/* Page Hero */}
      <header className="hero-glass relative isolate overflow-hidden border-b border-primary/10 px-5 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="section-heading mt-4 text-dark">{title}</h1>
          {lastUpdated && (
            <p className="mt-3 text-[13px] font-medium text-muted sm:text-[15px]">
              Last updated:{" "}
              <time className="font-semibold text-primary-dark">
                {lastUpdated}
              </time>
            </p>
          )}
          <p className="mt-3 text-[15px] text-muted sm:text-[17px]">
            Clear information. Transparent policies.
          </p>
        </div>
      </header>

      {/* Policy Content */}
      <article className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12 lg:py-16">
        <div className="divide-y divide-primary/10">
          {sections.map((section, index) => (
            <section
              key={index}
              aria-labelledby={`policy-heading-${index}`}
              className="py-7 first:pt-0 sm:py-9"
            >
              <h2
                id={`policy-heading-${index}`}
                className="font-heading text-xl leading-tight font-semibold tracking-tight text-dark sm:text-2xl"
              >
                {section.title}
              </h2>

              <div className="mt-4 space-y-4">
                {section.paragraphs?.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-[15px] leading-[1.9] wrap-break-word text-muted sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {(section.items?.length ?? 0) > 0 && (
                  <ul className="space-y-2.5 pl-1">
                    {section.items?.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-7 text-muted sm:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[11px] size-1.5 shrink-0 rounded-full bg-primary"
                        />

                        <span className="min-w-0 wrap-break-word">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Support */}
        <section className="hero-glass relative isolate mt-5 overflow-hidden rounded-2xl border border-primary/15 p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-xl font-semibold tracking-tight text-dark">
                Have a Question?
              </h2>

              <p className="mt-1.5 text-[15px] text-muted">
                Our team is here to help.
              </p>
            </div>

            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Contact Us
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}

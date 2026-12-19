"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import type { NationsphereLegalPageData, SectionProps } from "@/data";

export default function LegalPage({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereLegalPageData>) {
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({});
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!data) return null;

  const toggleSection = (index: number) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: prev[index] === false ? true : false,
    }));
  };

  return (
    <section className={`relative w-full bg-white ${className}`}>
      <div
        className={`mx-auto max-w-[1300px] px-4 py-8 sm:px-6 md:py-12 lg:px-8 ${contentClassName}`}
      >
        <ScrollReveal direction="up" className="max-w-2xl">
          {data.badge && (
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
              <span className="h-[2px] w-7 bg-[#F26A1B] transition-all duration-300" />
              {data.badge}
            </span>
          )}
          <h1 className="mt-1 text-3xl font-bold leading-[1.15] tracking-tight text-[#0B1F3D] sm:text-4xl lg:text-[42px]">
            {data.title}
          </h1>
          <p className="mt-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F4F7FA] px-3.5 py-1 text-xs font-semibold text-slate-600 transition-colors duration-200 hover:border-[#F26A1B]/50 hover:text-[#0B1F3D]">
            Last updated: {data.lastUpdated}
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {data.intro}
          </p>
        </ScrollReveal>

        <div className="mt-10 space-y-4 border-t border-slate-200 pt-10">
          {data.sections.map((section, index) => {
            const isOpen = openSections[index] !== false;
            const isHovered = activeIndex === index;

            return (
              <ScrollReveal
                key={section.heading}
                direction="up"
                delay={Math.min(index * 80, 400)}
              >
                <article
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={`group rounded-2xl border p-5 transition-all duration-300 ease-out sm:p-6 ${
                    isHovered
                      ? "-translate-y-0.5 border-l-4 border-y-[#F26A1B]/45 border-r-[#F26A1B]/45 border-l-[#F26A1B] bg-gradient-to-r from-[#FFF7F2] to-white shadow-[0_14px_32px_rgba(11,31,61,0.08)]"
                      : "border-slate-200/80 bg-white hover:border-[#F26A1B]/40"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-all duration-300 ${
                          isHovered
                            ? "scale-105 bg-[#F26A1B] text-white shadow-[0_6px_16px_rgba(242,106,27,0.3)]"
                            : "bg-[#0B1F3D] text-white group-hover:bg-[#F26A1B]"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <h2 className="text-lg font-bold tracking-tight text-[#0B1F3D] transition-colors duration-200 group-hover:text-[#F26A1B] sm:text-xl">
                        {section.heading}
                      </h2>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#0B1F3D] transition-all duration-300 group-hover:bg-[#F26A1B] group-hover:text-white ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3.5 pl-11 text-sm leading-7 text-slate-600 transition-colors duration-200 group-hover:text-[#0B1F3D]/85 sm:pl-12 sm:text-[15px]">
                        {section.body}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
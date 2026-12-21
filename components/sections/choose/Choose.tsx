
"use client";

import type { ComponentType } from "react";
import {
  Clock,
  FileCheck2,
  Globe2,
  Headphones,
  Scale,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereWhyChooseUsData, SectionProps } from "@/data";

const iconMap: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  "shield-check": ShieldCheck,
  scale: Scale,
  clock: Clock,
  headphones: Headphones,
  "user-check": UserCheck,
  "file-check": FileCheck2,
  globe: Globe2,
};

type Highlight = {
  id: string;
  iconName: string;
  title: string;
  desc: string;
};

export default function WhyChooseUs({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereWhyChooseUsData>) {
  const content = (data ?? site.whyChooseUs) as NationsphereWhyChooseUsData & {
    highlights?: Highlight[];
  };

  const highlights = content.highlights ?? [];

  return (
    <section
      className={`relative overflow-hidden bg-[#F7FAFC] py-8 md:py-12 ${className}`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        {/* Top Heading Section */}
        <ScrollReveal direction="up" className="max-w-3xl">
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
            <span className="h-[2px] w-7 bg-[#F26A1B]" />
            {content.badge}
          </span>

          <h2 className="mt-3 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F2747] sm:text-[40px]">
            {content.titlePrefix ? (
              <>
                {content.titlePrefix}{" "}
                <span className="text-[#F26A1B]">
                  {content.highlightedTitle}
                </span>
              </>
            ) : (
              content.title
            )}
          </h2>

          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
            {content.description}
          </p>
        </ScrollReveal>

        {/* Bottom Content: Features + Highlights */}
        <div className="mt-8 grid items-stretch gap-8 md:mt-10 md:grid-cols-[1fr_420px] lg:gap-12">
          {/* Left: Features List */}
          <div className="min-w-0">
            <ul className="divide-y divide-slate-200/80 border-b border-t border-slate-200/80">
              {content.features.map((item, idx) => {
                const Icon = iconMap[item.iconName] ?? ShieldCheck;

                return (
                  <li key={item.id}>
                    <ScrollReveal
                      direction="up"
                      delay={Math.min(idx * 90, 450)}
                    >
                      <div className="group relative flex flex-col gap-3 py-5 transition-all duration-300 ease-out hover:translate-x-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-4">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-white opacity-0 shadow-[0_12px_32px_rgba(15,39,71,0.08)] transition-opacity duration-300 group-hover:opacity-100"
                        />

                        <div className="flex min-w-0 items-start gap-4 sm:items-center">
                          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F26A1B] text-white shadow-[0_10px_24px_rgba(242,106,27,0.35)] transition-all duration-500 ease-out group-hover:rotate-[360deg] group-hover:bg-[#F26A1B]/10 group-hover:text-[#F26A1B] group-hover:shadow-none sm:h-16 sm:w-16">
                            <Icon
                              className="h-7 w-7 sm:h-8 sm:w-8"
                              strokeWidth={1.8}
                            />
                          </span>

                          <div className="min-w-0">
                            <h3 className="text-base font-bold text-[#F26A1B] sm:text-lg">
                              {item.title}
                            </h3>
                            <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                              {item.desc}
                            </p>
                          </div>
                        </div>

                        <span className="w-fit shrink-0 rounded-full bg-[#F26A1B]/12 px-3.5 py-1 text-xs font-bold text-[#F26A1B] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0B1F3D] group-hover:text-white">
                          {item.tag}
                        </span>
                      </div>
                    </ScrollReveal>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Blue Highlights Cards */}
          <ScrollReveal direction="right" className="flex min-w-0">
            <aside className="flex w-full flex-col justify-center rounded-[2rem] bg-[#0B1F3D]  p-5 text-white shadow-[0_24px_60px_rgba(11,31,61,0.22)] ">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {highlights.map((item, idx) => {
                  const Icon = iconMap[item.iconName] ?? ShieldCheck;

                  return (
                    <ScrollReveal
                      key={item.id}
                      direction="up"
                      delay={Math.min(idx * 90, 360)}
                    >
                      <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F26A1B]/60 hover:bg-white/[0.09] hover:shadow-[0_16px_36px_rgba(0,0,0,0.18)]">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F26A1B] text-white shadow-[0_10px_24px_rgba(242,106,27,0.35)] transition-all duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-white group-hover:text-[#F26A1B]">
                          <Icon
                            className="h-7 w-7"
                            strokeWidth={1.8}
                          />
                        </span>

                        <h3 className="mt-4 text-base font-bold leading-snug text-white sm:text-[17px]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-white/72 transition-colors duration-300 group-hover:text-white/90">
                          {item.desc}
                        </p>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

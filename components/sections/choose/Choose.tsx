"use client";

import type { ComponentType } from "react";
import { Clock, Headphones, Scale, ShieldCheck } from "lucide-react";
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
};

export default function WhyChooseUs({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereWhyChooseUsData>) {
  const content = data ?? site.whyChooseUs;

  return (
    <section
      className={`relative overflow-hidden bg-[#F7FAFC] py-8 md:py-12 ${className}`}
    >
      <div
        className={`mx-auto grid max-w-7xl items-stretch gap-8 px-4 sm:px-6 md:grid-cols-[360px_1fr] lg:gap-12 lg:px-8 ${contentClassName}`}
      >
        {/* Left: Dark Navy Stats Card */}
        <ScrollReveal
          direction="left"
          className="order-2 flex md:order-1"
        >
          <aside className="flex w-full flex-col justify-between rounded-[2rem] bg-[#0B1F3D] px-7 py-9 text-white shadow-[0_24px_60px_rgba(11,31,61,0.22)] sm:px-9 sm:py-11">
            <div className="divide-y divide-white/10">
              {content.stats.map((stat, idx) => (
                <ScrollReveal
                  key={stat.id}
                  direction="up"
                  delay={Math.min(idx * 90, 450)}
                >
                  <div className="group py-5 my-4  transition-transform duration-300 first:pt-0 last:pb-0 hover:translate-x-1.5">
                    <p className="text-4xl font-bold tracking-tight text-[#F26A1B] transition-transform duration-300 group-hover:scale-[1.03] sm:text-[42px]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-white/75 transition-colors duration-300 group-hover:text-white">
                      {stat.label}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </aside>
        </ScrollReveal>

        {/* Right: Heading + Feature Rows */}
        <ScrollReveal
          direction="right"
          delay={100}
          className="order-1 flex min-w-0 flex-col justify-center md:order-2"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
              <span className="h-[2px] w-7 bg-[#F26A1B]" />
              {content.badge}
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-[#0F2747] sm:text-4xl lg:text-[44px]">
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

            <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
              {content.description}
            </p>
          </div>

          <ul className="mt-8 divide-y divide-slate-200/80 border-b border-t border-slate-200/80">
            {content.features.map((item, idx) => {
              const Icon = iconMap[item.iconName] ?? ShieldCheck;
              return (
                <li key={item.id}>
                  <ScrollReveal
                    direction="up"
                    delay={Math.min(idx * 90, 450)}
                  >
                    <div className="group relative flex flex-col gap-3 py-5 transition-all duration-300 ease-out hover:translate-x-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-4">
                      {/* Hover highlight card */}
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
        </ScrollReveal>
      </div>
    </section>
  );
}
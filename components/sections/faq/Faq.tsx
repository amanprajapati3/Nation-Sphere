"use client";

import { useState, type ComponentType } from "react";
import {
  Calendar,
  Headphones,
  Mail,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereFaqData, SectionProps } from "@/data";

const quickActionIconMap: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  headphones: Headphones,
  "message-circle": MessageCircle,
  mail: Mail,
  calendar: Calendar,
};

export default function Faq({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereFaqData>) {
  const content = data ?? site.faq;
  const quickActions = content.quickActions ?? [];
  const items = content.items ?? [];

  // First Q&A open by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      className={`relative overflow-hidden bg-[#F4F7FA] py-8 md:py-12 ${className}`}
    >
      <div
        className={`relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        <div className="grid items-start gap-8 md:grid-cols-12 lg:gap-10">
          {/* Left Panel: Navy Card + Slanted Orange Accent + 4 Quick Action Items */}
          <ScrollReveal direction="left" className="md:col-span-5">
            <div className="group/panel relative overflow-hidden rounded-3xl bg-[#0B1F3D] p-7 text-white shadow-[0_22px_54px_rgba(11,31,61,0.22)] transition-all duration-300 hover:shadow-[0_28px_64px_rgba(11,31,61,0.3)] sm:p-8">
              {/* Matching Orange Slanted Geometric Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-12 h-56 w-44 rotate-[18deg] bg-[#F26A1B] transition-transform duration-500 ease-out group-hover/panel:translate-x-1 group-hover/panel:-translate-y-1"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B1F3D] via-[#0B1F3D]/95 to-[#0B1F3D]/70"
              />

              {/* Heading */}
              <div className="relative z-10">
                {content.badge && (
                  <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
                    <span className="h-[2px] w-7 bg-[#F26A1B]" />
                    {content.badge}
                  </span>
                )}
                <h2 className="mt-1 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[40px]">
                  {content.title}
                </h2>
              </div>

              {/* 4 Quick Action Cards with Large Icons & Hover States */}
              <div className="relative z-10 mt-7 space-y-3.5">
                {quickActions.map((action, idx) => {
                  const Icon =
                    quickActionIconMap[action.icon ?? "headphones"] ?? Headphones;

                  const cardBody = (
                    <div className="group/card flex items-center gap-4 rounded-2xl border border-white/80 bg-white px-4 py-3.5 text-[#0B1F3D] shadow-[0_10px_26px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#F26A1B] hover:bg-[#FFF7F2] hover:shadow-[0_18px_36px_rgba(242,106,27,0.24)]">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3D] text-white shadow-sm transition-all duration-300 group-hover/card:scale-110 group-hover/card:bg-[#F26A1B] group-hover/card:shadow-[0_8px_18px_rgba(242,106,27,0.38)] lg:h-14 lg:w-14">
                        <Icon className="h-6 w-6 lg:h-8 lg:w-8" strokeWidth={2.1} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#0B1F3D] transition-colors duration-200 group-hover/card:text-[#F26A1B] lg:text-base">
                          {action.label}
                        </p>
                        <p className="truncate text-xs font-medium text-slate-600">
                          {action.value}
                        </p>
                      </div>
                    </div>
                  );

                  return (
                    <ScrollReveal
                      key={action.label}
                      direction="up"
                      delay={Math.min(idx * 80, 320)}
                    >
                      {action.href ? (
                        <a
                          href={action.href}
                          className="block focus:outline-none"
                        >
                          {cardBody}
                        </a>
                      ) : (
                        <div>{cardBody}</div>
                      )}
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Panel: Accordion Q&As with Smooth Expand + Active Highlight */}
          <ScrollReveal
            direction="right"
            delay={100}
            className="space-y-4 md:col-span-7"
          >
            {items.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <ScrollReveal
                  key={item.question}
                  direction="up"
                  delay={Math.min(index * 80, 400)}
                >
                  <div
                    className={`group overflow-hidden rounded-2xl border transition-all duration-300 ease-out ${
                      isOpen
                        ? "border-l-4 border-y-[#F26A1B]/40 border-r-[#F26A1B]/40 border-l-[#F26A1B] bg-gradient-to-r from-[#FFF5EE] via-[#FFF9F5] to-white shadow-[0_18px_40px_rgba(242,106,27,0.14)]"
                        : "border-slate-200/85 bg-white shadow-[0_8px_24px_rgba(11,31,61,0.04)] hover:-translate-y-0.5 hover:border-[#F26A1B]/60 hover:bg-[#FFF9F5] hover:shadow-[0_16px_34px_rgba(11,31,61,0.09)]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span
                        className={`text-base font-bold transition-colors duration-200 sm:text-[17px] lg:text-lg ${
                          isOpen
                            ? "text-[#0B1F3D]"
                            : "text-[#0B1F3D] group-hover:text-[#F26A1B]"
                        }`}
                      >
                        {item.question}
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "scale-105 bg-[#F26A1B] text-white shadow-[0_6px_16px_rgba(242,106,27,0.35)]"
                            : "bg-slate-100 text-[#0B1F3D] group-hover:scale-105 group-hover:bg-[#F26A1B] group-hover:text-white"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={2.5} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={2.5} />
                        )}
                      </span>
                    </button>

                    {/* Smooth CSS Grid Accordion Transition */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 pr-12 text-base leading-relaxed text-slate-900 sm:px-6 sm:pb-6">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
"use client";

import Image from "next/image";
import { Clock, FileCheck, Globe, ShieldCheck } from "lucide-react";
import type { ComponentType } from "react";
import ScrollReveal from "../common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereStatusTrackerData, SectionProps } from "@/data";

const iconMap: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  globe: Globe,
  shield: ShieldCheck,
  clock: Clock,
  "file-check": FileCheck,
};

export default function StatusTracker({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereStatusTrackerData>) {
  const content = data ?? site.statusTracker;

  return (
    <section
      className={`relative overflow-hidden bg-white py-8 md:py-12 ${className}`}
    >
      <div
        className={`mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12 lg:px-8 ${contentClassName}`}
      >
        {/* Left: Heading + 2x2 Feature Grid */}
        <ScrollReveal direction="left" className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#F26A1B]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26A1B] sm:text-xs">
              {content.badge}
            </span>
          </div>

          <h2 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-[#0F2747] sm:text-4xl lg:text-[42px]">
            {content.titlePrefix}{" "}
            <span className="text-[#F26A1B]">{content.highlightedTitle}</span>
          </h2>

          <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {content.description}
          </p>

          {/* 2x2 Items with Large Icons & High-Impact Hover */}
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {content.features.map((item, idx) => {
              const Icon = iconMap[item.iconName] ?? Globe;
              return (
                <li key={item.id}>
                  <ScrollReveal
                    direction="up"
                    delay={Math.min(idx * 90, 450)}
                    className="h-full"
                  >
                    <div className="group relative flex h-full cursor-default items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_rgba(15,39,71,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#F26A1B]/50 hover:bg-[#0F2747] hover:shadow-[0_20px_42px_rgba(15,39,71,0.22)]">
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#F26A1B] to-[#ff9b5e] transition-all duration-300 ease-out group-hover:w-full"
                      />

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F26A1B]/10 text-[#F26A1B] transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#F26A1B] group-hover:text-white group-hover:shadow-[0_0_22px_rgba(242,106,27,0.5)]">
                        <Icon
                          className="h-8 w-8 transition-transform duration-300 group-hover:scale-105"
                          strokeWidth={1.7}
                        />
                      </div>

                      <div className="min-w-0 leading-tight transition-transform duration-300 group-hover:translate-x-1">
                        <p className="text-[15.5px] font-bold text-[#0F2747] transition-colors duration-300 group-hover:text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[13px] font-medium text-slate-500 transition-colors duration-300 group-hover:text-white/80">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>

        {/* Right: Simple Tracker Image */}
        <ScrollReveal
          direction="right"
          delay={120}
          className="relative mx-auto w-full max-w-[680px] lg:max-w-none"
        >
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={content.mapImage}
              alt={content.mapImageAlt}
              fill
              sizes="(min-width:1024px) 55vw, 100vw"
              className="object-contain"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
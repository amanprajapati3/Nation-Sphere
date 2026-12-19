"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  CalendarCheck,
  ClipboardCheck,
  Clock,
  FileCheck,
  FileSearch,
  Headphones,
  Send,
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereProcessData, SectionProps } from "@/data";

const iconMap: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  "clipboard-check": ClipboardCheck,
  "file-search": FileSearch,
  "file-check": FileCheck,
  "calendar-check": CalendarCheck,
  headphones: Headphones,
  send: Send,
};

interface WaveDot {
  x: number;
  y: number;
}

function VerticalDottedWave({
  direction,
  amplitude = 14,
  wavelength = 76,
  spacing = 8,
  className = "",
}: {
  direction: "left" | "right";
  amplitude?: number;
  wavelength?: number;
  spacing?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<WaveDot[]>([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const buildDots = () => {
      const height = el.clientHeight;
      if (height <= 0) return;

      const sign = direction === "left" ? -1 : 1;
      const centerX = amplitude + 4;
      const nextDots: WaveDot[] = [];

      const samples = Math.max(40, Math.ceil(height / 2));
      let lastX = centerX;
      let lastY = 0;

      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const y = t * height;
        const wave = Math.sin(t * Math.PI);
        const x = centerX + sign * amplitude * wave;

        if (i === 0 || Math.hypot(x - lastX, y - lastY) >= spacing) {
          nextDots.push({ x, y });
          lastX = x;
          lastY = y;
        }
      }

      void wavelength;
      setDots(nextDots);
    };

    buildDots();

    const observer = new ResizeObserver(buildDots);
    observer.observe(el);
    return () => observer.disconnect();
  }, [amplitude, direction, spacing, wavelength]);

  const width = amplitude * 2 + 8;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none h-full ${className}`}
      style={{ width }}
    >
      <svg
        className="h-full w-full overflow-visible"
        viewBox={`0 0 ${width} ${Math.max(1, containerRef.current?.clientHeight ?? 1)}`}
      >
        {dots.map((dot, idx) => (
          <circle
            key={idx}
            cx={dot.x}
            cy={dot.y}
            r={1.65}
            fill="#64748B"
            fillOpacity={0.72}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Process({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereProcessData>) {
  const content = data ?? site.process;
  const steps = content.steps ?? [];

  return (
    <section
      className={`relative overflow-hidden bg-white py-8 md:py-12 ${className}`}
    >
      <style jsx>{`
        @keyframes processFlowDash {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -28;
          }
        }
        .process-flow-line {
          animation: processFlowDash 1.3s linear infinite;
        }
      `}</style>

      <div
        className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        <ScrollReveal direction="up" className="mx-auto max-w-2xl text-center">
          {content.badge && (
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
              <span className="h-[2px] w-7 bg-[#F26A1B]" />
              {content.badge}
            </span>
          )}

          <h2 className="mt-1 text-3xl font-bold leading-[1.15] tracking-tight text-[#0B1F3D] sm:text-4xl lg:text-[44px]">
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

          {content.subtitle && (
            <p className="mt-1 text-base leading-relaxed text-slate-500">
              {content.subtitle}
            </p>
          )}
        </ScrollReveal>

        <div className="relative mt-14 md:mt-16">
          {steps.map((step, index) => {
            const Icon =
              iconMap[step.icon ?? "clipboard-check"] ?? ClipboardCheck;
            const isLeft = index % 2 === 0;
            const stepNum = step.stepNumber ?? index + 1;
            const isLast = index === steps.length - 1;
            const waveDirection: "left" | "right" = isLeft ? "left" : "right";
            const staggerDelay = Math.min(index * 90, 450);

            const card = (
              <article className="flex items-start gap-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_12px_30px_rgba(11,31,61,0.06)] transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:border-[#F26A1B] group-hover:shadow-[0_28px_64px_rgba(242,106,27,0.18)] sm:p-7">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3D] text-white shadow-md ring-4 ring-[#0B1F3D]/5 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F26A1B] group-hover:shadow-[0_12px_28px_rgba(242,106,27,0.35)] group-hover:ring-[#F26A1B]/15">
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-extrabold text-[#0B1F3D] sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {step.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F26A1B]/10 px-3 py-1 text-xs font-bold text-[#F26A1B] transition-colors duration-300 group-hover:bg-[#F26A1B] group-hover:text-white">
                    <Clock className="h-3.5 w-3.5" strokeWidth={2.2} />
                    <span>{step.timeline}</span>
                  </div>
                </div>
              </article>
            );

            return (
              <div
                key={`${stepNum}-${step.title}`}
                className={`group relative grid items-center md:grid-cols-[1fr_96px_1fr] md:gap-0 ${
                  isLast ? "" : "pb-20 md:pb-12"
                }`}
              >
                {/* >= md: Left card slot */}
                <div
                  className={`hidden self-center md:block md:pr-8 ${
                    isLeft ? "" : "md:invisible"
                  }`}
                >
                  {isLeft && (
                    <ScrollReveal direction="left" delay={staggerDelay}>
                      {card}
                    </ScrollReveal>
                  )}
                </div>

                {/* >= md: Center numbered orange badge + wavy dotted connector */}
                <div className="hidden items-center justify-center md:flex md:self-stretch">
                  <div className="relative flex h-full w-full items-center justify-center">
                    {!isLast && (
                      <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-[calc(100%+3rem)] -translate-x-1/2 justify-center">
                        <VerticalDottedWave
                          direction={waveDirection}
                          amplitude={16}
                          spacing={8}
                        />
                      </div>
                    )}
                    <ScrollReveal direction="up" delay={staggerDelay}>
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#F26A1B] text-base font-extrabold text-white shadow-[0_10px_26px_rgba(242,106,27,0.4)] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_16px_36px_rgba(242,106,27,0.55)]">
                        {stepNum}
                      </div>
                    </ScrollReveal>
                  </div>
                </div>

                {/* >= md: Right card slot */}
                <div
                  className={
                    isLeft
                      ? "hidden md:hidden"
                      : "hidden self-center md:block md:pl-8"
                  }
                >
                  {!isLeft && (
                    <ScrollReveal direction="right" delay={staggerDelay}>
                      {card}
                    </ScrollReveal>
                  )}
                </div>

                {/* < md: Card with bottom-center numbering badge pointing to next card's top-center */}
                <div className="relative md:hidden">
                  <ScrollReveal direction="up" delay={staggerDelay}>
                    {card}
                  </ScrollReveal>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-full flex flex-col items-center"
                    >
                      <div className="relative flex h-14 w-12 flex-col items-center justify-between py-0.5">
                        <svg
                          className="h-full w-3 overflow-visible"
                          viewBox="0 0 12 56"
                          preserveAspectRatio="none"
                        >
                          <line
                            x1="6"
                            y1="0"
                            x2="6"
                            y2="48"
                            stroke="#F26A1B"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="1 6"
                            className="process-flow-line"
                          />
                        </svg>
                        <svg
                          className="-mt-1 h-2.5 w-3.5 text-[#F26A1B]"
                          viewBox="0 0 14 10"
                          fill="currentColor"
                        >
                          <path d="M7 10L0.5 0.5H13.5L7 10Z" />
                        </svg>
                      </div>

                      <div className="z-10 -mt-1 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#F26A1B] text-base font-extrabold text-white shadow-[0_10px_24px_rgba(242,106,27,0.42)]">
                        {stepNum}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
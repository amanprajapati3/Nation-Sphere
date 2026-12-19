"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereAboutData, SectionProps } from "@/data";

function Counter({ target, suffix }: { target: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const end = parseFloat(target);
  const decimals = target.includes(".") ? target.split(".")[1].length : 0;
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const startTime = performance.now();
        const duration = 1600;

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(end * eased);

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setValue(end);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals)}
      <span>{suffix}</span>
    </span>
  );
}

type AboutProps = SectionProps<NationsphereAboutData> & {
  showButton?: boolean;
};

export default function About({
  data,
  className = "",
  contentClassName = "",
  showButton = true,
}: AboutProps) {
  const content = data ?? site.about;
  const clipId = useId().replace(/:/g, "");

  return (
    <section
      className={`relative overflow-x-clip bg-white py-8 md:py-12 ${className}`}
    >
      <div
        className={`mx-auto grid max-w-[1300px] gap-5 px-4 sm:px-6 lg:grid-cols-[1.04fr_1fr] lg:px-8 ${contentClassName}`}
      >
        {/* Left: Full-height slanted & curved image + full-height orange edge */}
        <ScrollReveal
          direction="left"
          className="group relative order-2 mx-auto max-h-[70%] w-full max-w-[560px] lg:order-1 lg:mx-0 lg:max-w-none"
        >
          <div className="relative aspect-[560/490] w-full drop-shadow-[0_18px_40px_rgba(15,39,71,0.16)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 560 430"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                {/* Photo shape: rounded left corners, slightly curved top-right, full-height slant on right */}
                <clipPath id={`${clipId}-photo`}>
                  <path d="M 18 0 H 474 Q 492 0 497 16 L 540 412 Q 543 430 524 430 H 18 Q 0 430 0 412 V 18 Q 0 0 18 0 Z" />
                </clipPath>
              </defs>

              {/* Clipped photo */}
              <foreignObject
                x="0"
                y="0"
                width="560"
                height="430"
                clipPath={`url(#${clipId}-photo)`}
              >
                <div className="relative h-full w-full bg-[#0F2747]/5">
                  <Image
                    src={content.image}
                    alt={content.imageAlt}
                    fill
                    sizes="(min-width:1024px) 48vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </foreignObject>

              {/* Full-height slanted orange ribbon hugging the entire right edge */}
              <path
                d="M 482 0 L 502 0 L 543 301 L 517 301 Z"
                fill="#F26A1B"
                className="transition-transform duration-500 ease-out group-hover:translate-x-1"
              />
            </svg>
          </div>
        </ScrollReveal>

        {/* Right: Content */}
        <ScrollReveal
          direction="right"
          delay={100}
          className="order-1 min-w-0 lg:order-2 lg:mt-8"
        >
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-6 bg-[#F26A1B]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-500 sm:text-xs">
              {content.badge}
            </span>
          </div>

          <h2 className="mt-1 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F2747] sm:text-[42px] lg:text-[48px]">
            {content.titlePrefix}{" "}
            <span className="text-[#F26A1B]">{content.highlightedTitle}</span>
          </h2>

          <p className="mt-1 max-w-[540px] text-[15px] leading-[1.68] text-slate-600 sm:mt-2 sm:text-[16.5px]">
            {content.desc}
          </p>

          {/* Stats row matching the reference */}
          <ul className="mt-5 grid grid-cols-3 items-center divide-x divide-slate-200 pt-1 sm:mt-6">
            {content.stats.map((stat, index) => (
              <li
                key={stat.id}
                className={`flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-0.5 ${
                  index === 0
                    ? "pr-3 sm:pr-6"
                    : index === content.stats.length - 1
                      ? "pl-3 sm:pl-6"
                      : "px-3 sm:px-6"
                }`}
              >
                <ScrollReveal direction="up" delay={index * 100}>
                  <p className="text-[28px] font-bold leading-none tracking-tight text-[#F26A1B] sm:text-[38px] lg:text-[48px]">
                    <Counter target={stat.number} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-[12px] font-medium leading-snug text-slate-600 sm:text-[14px] lg:text-[16px]">
                    {stat.label}
                  </p>
                </ScrollReveal>
              </li>
            ))}
          </ul>

          {showButton && content.button ? (
            <Link
              href={content.button.href}
              className="mt-8 inline-flex items-center rounded-md bg-[#F26A1B] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#d95d14] sm:mt-9"
            >
              {content.button.label}
            </Link>
          ) : null}
        </ScrollReveal>
      </div>
    </section>
  );
}
"use client";

import Image from "next/image";
import ScrollReveal from "../common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereDestinationsData, SectionProps } from "@/data";

export default function Destinations({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereDestinationsData>) {
  const content = data ?? site.destinations;
  const items = content.items;

  return (
    <section
      className={`relative overflow-hidden bg-[#ffffff] py-8 md:py-12 ${className}`}
    >
      <style jsx>{`
        @keyframes destinationsMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-destinations-marquee {
          animation: destinationsMarquee 28s linear infinite;
        }
        .marquee-wrapper:hover .animate-destinations-marquee {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-destinations-marquee {
            animation: none;
          }
        }
      `}</style>

      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#F26A1B]/10 blur-3xl" />

      <div
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        <ScrollReveal direction="up" className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
            <span className="h-[2px] w-8 bg-[#F26A1B]" />
            {content.badge}
          </span>
          <h2 className="mt-1 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F2747] sm:text-[40px]">
            {content.titlePrefix}{" "}
            <span className="text-[#F26A1B]">{content.highlightedTitle}</span>
          </h2>
          <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {content.description}
          </p>
        </ScrollReveal>

        {/* Infinite Horizontal Scroll Wrapper */}
        <ScrollReveal direction="up" delay={120}>
          <div className="marquee-wrapper relative mt-12 overflow-x-clip py-4">
            {/* Left & right soft edge fade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#ffffff] to-transparent sm:w-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F4F7FB] to-transparent sm:w-20"
            />

            {/* Duplicated track for seamless infinite loop */}
            <div className="animate-destinations-marquee flex w-max">
              {[0, 1].map((dupIndex) => (
                <ul
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-start gap-8 pr-8 sm:gap-12 sm:pr-12"
                >
                  {items.map((item) => (
                    <li
                      key={`${dupIndex}-${item.id}`}
                      className="group flex w-28 shrink-0 cursor-pointer flex-col items-center text-center sm:w-32"
                    >
                      <span className="relative block h-24 w-24 overflow-hidden rounded-full bg-white shadow-[0_10px_28px_rgba(15,39,71,0.15)] ring-4 ring-white transition-all duration-500 ease-out group-hover:-translate-y-3 group-hover:scale-110 group-hover:rotate-[8deg] group-hover:shadow-[0_22px_44px_rgba(242,106,27,0.35)] group-hover:ring-[#F26A1B] sm:h-28 sm:w-28">
                        <Image
                          src={`https://flagcdn.com/w160/${item.flag}.png`}
                          alt={`${item.name} flag`}
                          fill
                          sizes="(min-width: 640px) 112px, 96px"
                          className="object-cover transition-transform duration-700 group-hover:scale-125"
                        />
                        <span className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/50 transition-all duration-700 group-hover:left-[150%]" />
                      </span>
                      <span className="mt-4 text-base font-bold text-[#0F2747] transition-colors duration-300 group-hover:text-[#F26A1B]">
                        {item.name}
                      </span>
                      <span className="mt-1.5 h-[3px] w-0 rounded-full bg-[#F26A1B] transition-all duration-500 group-hover:w-10" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
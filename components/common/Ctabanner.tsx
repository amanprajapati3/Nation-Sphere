import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { site } from "@/data";
import type { NationsphereCtaBannerData, SectionProps } from "@/data";

export default function CtaBanner({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereCtaBannerData>) {
  const content = data ?? site.ctaBanner;

  return (
    <section
      className={`group relative isolate overflow-hidden bg-[#122f5a] ${className}`}
    >
      <div className="relative grid min-h-[420px] lg:min-h-[480px] lg:grid-cols-[44%_56%]">
        {/* Left: Full-bleed photo with continuous-angle slanted zig-zag orange divider */}
        <ScrollReveal
          direction="left"
          className="relative min-h-[260px] overflow-hidden sm:min-h-[320px] lg:min-h-full"
        >
          <Image
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width:1024px) 48vw, 100vw"
            className="object-cover object-center transition-transform duration-[2000ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#122f5a] via-transparent to-transparent lg:hidden" />

          {/* Orange ribbon + navy right panel sharing the exact same diagonal slope */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 480"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 -right-1 hidden h-full w-44 transition-transform duration-500 ease-out group-hover:translate-x-1 lg:block"
          >
            {/* Navy right-side panel matching the exact same slope above & below the tooth */}
            <polygon
              points="214,0 260,0 260,480 124,480 164,342 118,358"
              fill="#122f5a"
            />
            {/* Continuous-angle orange ribbon with sharp zig-zag kick near bottom */}
            <polygon
              points="182,0 214,0 146,356 172,346 124,480 80,480 126,366 94,376"
              fill="#F26A1B"
            />
          </svg>
        </ScrollReveal>

        {/* Right: Solid deep-navy content panel */}
        <ScrollReveal
          direction="right"
          delay={100}
          className={`relative flex items-center bg-[#122f5a] px-4 py-12 sm:px-6 sm:py-16 lg:py-20 lg:pl-14 lg:pr-12 ${contentClassName}`}
        >
          <div className="mx-auto w-full max-w-2xl lg:mx-0">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
              <span className="h-[2px] w-7 bg-[#F26A1B]" />
              {content.badge}
            </span>

            <h2 className="mt-1 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[48px]">
              {content.titlePrefix}{" "}
              <span className="text-[#F26A1B]">{content.highlightedTitle}</span>
            </h2>

            <p className="mt-1 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {content.description}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              {content.buttons.map((button) => {
                const primary = button.variant === "primary";
                return (
                  <Link
                    key={button.label}
                    href={button.href}
                    className={`group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 sm:text-base ${
                      primary
                        ? "bg-[#F26A1B] text-white shadow-[0_10px_28px_rgba(242,106,27,0.45)] hover:bg-[#d95a10] hover:shadow-[0_18px_36px_rgba(242,106,27,0.55)]"
                        : "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#122f5a]"
                    }`}
                  >
                    {!primary && (
                      <Mail className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/btn:scale-110" />
                    )}
                    <span className="relative z-10">{button.label}</span>
                    {primary && (
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    )}
                    <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 transition-all duration-700 group-hover/btn:left-[130%]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
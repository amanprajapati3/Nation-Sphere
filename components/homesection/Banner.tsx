import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Globe,
  Headphones,
  ShieldCheck,
} from "lucide-react";
import { LuCircleCheckBig } from "react-icons/lu";

import type { ComponentType } from "react";
import ScrollReveal from "../common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereBannerData, SectionProps } from "@/data";

const iconMap: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  globe: Globe,
  shield: ShieldCheck,
  "file-text": FileText,
  headphones: Headphones,
  "arrow-right": ArrowRight,
  check: LuCircleCheckBig,
};

type BannerFeature = {
  iconName: string;
  title: string;
  subtitle: string;
};

export default function Banner({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereBannerData>) {
  const slide = (data ?? site.banner)[0] as (typeof site.banner)[0] & {
    features?: BannerFeature[];
  };

  const features: BannerFeature[] = slide.features ?? [];

  return (
    <section
      className={`relative isolate flex min-h-[600px] flex-col justify-between overflow-hidden bg-[#0B1F3D] lg:min-h-[600px] ${className}`}
    >
      {/* Background photo */}
      <Image
        src={slide.heroImage}
        alt={slide.heroImageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[72%_center]"
      />

      {/* Overlays: dark on mobile, smooth left-to-right navy fade on desktop */}
      <div className="absolute inset-0 -z-10 bg-[#0B1F3D]/80 lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#0B1F3D] via-[#0B1F3D]/85 to-transparent lg:block lg:w-[75%]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#0B1F3D]/95 via-[#0B1F3D]/50 to-transparent" />

      {/* Main Content */}
      <div
        className={`mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-10 pt-16 sm:px-6 sm:pt-10 lg:px-8 lg:pb-12 ${contentClassName}`}
      >
        <div className="max-w-xl lg:max-w-[540px]">
          {/* Eyebrow with orange dash matching design */}
          <ScrollReveal direction="left" delay={0}>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#F26A1B]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 sm:text-xs">
                {slide.badge.label}
              </span>
            </div>
          </ScrollReveal>

          {/* Headline */}
          <ScrollReveal direction="left" delay={100}>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              <span className="block">{slide.title}</span>
              <span className="block text-[#F26A1B]">
                {slide.highlightedTitle}
              </span>
              <span className="mt-1 block text-3xl font-bold sm:text-4xl lg:text-[42px]">
                {slide.titleEnd}
              </span>
            </h1>
          </ScrollReveal>

          {/* Description */}
          <ScrollReveal direction="left" delay={200}>
            <p className="mt-5 max-w-[460px] text-[15px] leading-relaxed text-white/85 sm:text-base">
              {slide.desc}
            </p>
          </ScrollReveal>

          {/* Pill Buttons */}
          <ScrollReveal direction="up" delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {slide.buttons.map((button) => {
                const iconName = (button as { icon?: string }).icon;
                const Icon = iconName ? iconMap[iconName] : undefined;
                const primary = button.variant === "primary";
                return (
                  <Link
                    key={button.label}
                    href={button.href}
                    className={`group inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-5 text-sm font-semibold transition-all duration-300 sm:text-[15px] lg:text-base ${
                      primary
                        ? "bg-[#F26A1B] text-white shadow-[0_10px_28px_rgba(242,106,27,0.38)] hover:-translate-y-0.5 hover:bg-[#d95a10]"
                        : "border border-white/50 bg-[#0B1F3D]/40 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#0B1F3D]"
                    }`}
                  >
                    {!primary && Icon && (
                      <Icon className="h-6 w-6 shrink-0 stroke-[2.2]" />
                    )}
                    <span>{button.label}</span>
                    {primary && Icon && (
                      <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    )}
                  </Link>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>


    </section>
  );
}
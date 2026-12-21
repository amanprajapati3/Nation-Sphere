"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Home,
} from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereServicesData, SectionProps } from "@/data";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  "graduation-cap": GraduationCap,
  briefcase: Briefcase,
  "book-open": BookOpen,
  home: Home,
  building: Building2,
  "file-text": FileText,
};

export default function Services({
  data,
  className = "",
  contentClassName = "",
  variant,
}: SectionProps<NationsphereServicesData>) {
  const isPage = variant === "page";
  const content = data ?? site.services;
  const services = content.services;

  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [perPage, setPerPage] = useState(3);

  useEffect(() => {
    if (isPage) return;
    const updatePerPage = () => {
      if (window.innerWidth >= 1024) {
        setPerPage(3);
      } else if (window.innerWidth >= 640) {
        setPerPage(2);
      } else {
        setPerPage(1);
      }
    };

    updatePerPage();
    window.addEventListener("resize", updatePerPage);
    return () => window.removeEventListener("resize", updatePerPage);
  }, [isPage]);

  const maxIndex = Math.max(0, services.length - perPage);
  const totalPages = maxIndex + 1;

  useEffect(() => {
    if (isPage) return;
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex, isPage]);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(index, maxIndex));
    setActiveIndex(clamped);

    const track = trackRef.current;
    if (!track) return;

    const targetItem = track.children[clamped] as HTMLElement | undefined;
    if (!targetItem) return;

    track.scrollTo({
      left: targetItem.offsetLeft,
      behavior: "smooth",
    });
  };

  const handlePrev = () => {
    scrollToIndex(activeIndex <= 0 ? maxIndex : activeIndex - 1);
  };

  const handleNext = () => {
    scrollToIndex(activeIndex >= maxIndex ? 0 : activeIndex + 1);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const items = Array.from(track.children) as HTMLElement[];
    if (items.length === 0) return;

    const currentScrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let smallestDiff = Infinity;

    for (let i = 0; i <= maxIndex; i++) {
      const item = items[i];
      if (!item) continue;
      const diff = Math.abs(item.offsetLeft - currentScrollLeft);
      if (diff < smallestDiff) {
        smallestDiff = diff;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  };

  const updateActiveDot = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let smallestDiff = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < smallestDiff) {
        smallestDiff = diff;
        closest = idx;
      }
    });

    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    if (!isPage) return;
    const frame = requestAnimationFrame(updateActiveDot);
    return () => cancelAnimationFrame(frame);
  }, [isPage, updateActiveDot]);

  const scrollToCard = (cardIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[cardIndex] as HTMLElement | undefined;
    if (!card) return;

    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
    setActiveIndex(cardIndex);
  };

  if (isPage) {
    return (
      <section className={`relative overflow-hidden bg-[#F7FAFC] py-8 md:py-12 ${className}`}>
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F26A1B]/10 blur-3xl" />

        <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}>
          <ScrollReveal direction="up" className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
              <span className="h-[2px] w-8 bg-[#F26A1B]" />
              {content.badge}
            </span>
            <h2 className="mt-1 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F2747] sm:text-[40px]">
              {content.titlePrefix}{" "}
              <span className="text-[#F26A1B]">{content.highlightedTitle}</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {content.description}
            </p>
          </ScrollReveal>

          <ul
            ref={trackRef}
            onScroll={updateActiveDot}
            className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 lg:gap-8 [&::-webkit-scrollbar]:hidden"
          >
            {services.map((service, idx) => {
              const Icon = iconMap[service.iconName] ?? FileText;
              return (
                <li
                  key={service.id}
                  className="w-[82vw] max-w-[360px] shrink-0 snap-center sm:w-auto sm:max-w-none"
                >
                  <ScrollReveal
                    direction="up"
                    delay={Math.min(idx * 90, 450)}
                    className="h-full"
                  >
                    <Link
                      href={service.href}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,39,71,0.08)] ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,39,71,0.20)] hover:ring-[#F26A1B]/40"
                    >
                      <div className="relative h-48 overflow-hidden sm:h-52">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[0.6deg]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3D]/70 via-[#0B1F3D]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex gap-3">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F26A1B] text-white shadow-[0_10px_24px_rgba(242,106,27,0.45)] transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#F26A1B]/10 group-hover:text-[#F26A1B] group-hover:shadow-none sm:h-14 sm:w-14">
                            <Icon className="h-6 w-6 sm:h-9 sm:w-9" />
                          </span>
                          <div>
                            <h3 className="text-lg font-bold leading-snug text-[#070707] transition-colors duration-300 group-hover:text-[#F26A1B] md:text-xl">
                              {service.title}
                            </h3>
                            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-900 md:text-base">
                              {service.desc}
                            </p>
                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F26A1B]">
                              {service.label}
                              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#F26A1B] to-[#FFB27F] transition-all duration-500 group-hover:w-full" />
                    </Link>
                  </ScrollReveal>
                </li>
              );
            })}
          </ul>

          {services.length > 1 && (
            <div
              className="mt-8 flex items-center justify-center gap-2.5 sm:hidden"
              role="tablist"
              aria-label="Services pagination"
            >
              {services.map((service, dotIndex) => {
                const isActive = dotIndex === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to service ${dotIndex + 1}`}
                    onClick={() => scrollToCard(dotIndex)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-[#F26A1B]"
                        : "w-2.5 bg-slate-300 hover:bg-[#F26A1B]/50"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      className={`relative overflow-hidden bg-[#F4F7FB] py-8 md:py-12 ${className}`}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F26A1B]/10 blur-3xl" />

      <div
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <ScrollReveal direction="left" className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e96112]">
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

          {services.length > perPage && (
            <ScrollReveal direction="right" delay={100} className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous services"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F2747] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F26A1B] hover:bg-[#F26A1B] hover:text-white hover:shadow-[0_10px_24px_rgba(242,106,27,0.3)]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next services"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F2747] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F26A1B] hover:bg-[#F26A1B] hover:text-white hover:shadow-[0_10px_24px_rgba(242,106,27,0.3)]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </ScrollReveal>
          )}
        </div>

        <ul
          ref={trackRef}
          onScroll={handleScroll}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] lg:gap-8 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service, idx) => {
            const Icon = iconMap[service.iconName] ?? FileText;
            return (
              <li
                key={service.id}
                className="w-full shrink-0 snap-start sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-4rem)/3)]"
              >
                <ScrollReveal
                  direction="up"
                  delay={Math.min(idx * 90, 450)}
                  className="h-full"
                >
                  <Link
                    href={service.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,39,71,0.08)] ring-1 ring-slate-100 transition-all duration-500 hover:shadow-[0_28px_60px_rgba(15,39,71,0.20)] hover:ring-[#F26A1B]/40"
                  >
                    <div className="relative h-48 overflow-hidden sm:h-52">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[0.6deg]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3D]/70 via-[#0B1F3D]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
                    </div>

                    <div className="flex flex-1 flex-col p-3 md:px-5 md:py-4">
                      <div className="flex gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F26A1B] text-white shadow-[0_10px_24px_rgba(242,106,27,0.45)] transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#F26A1B]/10 group-hover:text-[#F26A1B] group-hover:shadow-none sm:h-14 sm:w-14">
                          <Icon className="h-6 w-6 sm:h-9 sm:w-9" />
                        </span>
                        <div className="mt-2">
                          <h3 className="text-lg font-bold leading-snug text-[#070707] transition-colors duration-300 group-hover:text-[#F26A1B] md:text-xl">
                            {service.title}
                          </h3>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-900 md:text-base">
                            {service.desc}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F26A1B]">
                            {service.label}
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#F26A1B] to-[#FFB27F] transition-all duration-500 group-hover:w-full" />
                  </Link>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>

        {totalPages > 1 && (
          <div
            className="mt-6 flex items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Services slider pagination"
          >
            {Array.from({ length: totalPages }).map((_, dotIndex) => {
              const isActive = dotIndex === activeIndex;
              return (
                <button
                  key={dotIndex}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  onClick={() => scrollToIndex(dotIndex)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-[#F26A1B]"
                      : "w-2.5 bg-slate-300 hover:bg-[#F26A1B]/50"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
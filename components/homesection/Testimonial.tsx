"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereTestimonialData, SectionProps } from "@/data";

type TestimonialProps = SectionProps<NationsphereTestimonialData> & {
  limit?: number;
};

export default function Testimonial({
  data,
  className = "",
  contentClassName = "",
  variant,
  limit = 3,
}: TestimonialProps) {
  const isPage = variant === "page";
  const content = data ?? site.testimonial;
  const items = isPage
    ? content.testimonialItems
    : content.testimonialItems.slice(0, limit);

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const go = useCallback(
    (dir: 1 | -1) => {
      setVisible(false);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setIndex((i) => (i + dir + items.length) % items.length);
        setVisible(true);
      }, 280);
    },
    [items.length]
  );

  useEffect(() => {
    if (isPage || items.length < 2 || paused) return;
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [go, items.length, paused, isPage]);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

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

  const current = items[index];

  if (isPage) {
    return (
      <section className={`relative overflow-hidden bg-[#F7FAFC] py-8 md:py-12 ${className}`}>
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#F26A1B]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#122F5A]/10 blur-3xl" />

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

          <div
            ref={trackRef}
            onScroll={updateActiveDot}
            className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 lg:gap-8 [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                direction="up"
                delay={Math.min(idx * 90, 450)}
                className="w-[82vw] max-w-[360px] shrink-0 snap-center sm:w-auto sm:max-w-none"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_10px_36px_rgba(15,39,71,0.08)] transition-all duration-500 hover:-translate-y-2 hover:border-[#F26A1B]/40 hover:shadow-[0_28px_60px_rgba(15,39,71,0.18)] sm:p-7">
                  <span className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#F26A1B]/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                  <Quote className="h-9 w-9 text-[#F26A1B]" />
                  <p className="mt-4 min-h-[140px] text-[15px] leading-7 text-slate-600">
                    {item.quote}
                  </p>
                  <div className="mt-6 h-px w-full bg-slate-100 transition-colors duration-500 group-hover:bg-[#F26A1B]/40" />
                  <div className="mt-5 flex items-center gap-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#F26A1B]/60 transition-all duration-500 group-hover:ring-[#122F5A]">
                      <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#122F5A] sm:text-base">{item.name}</p>
                      <p className="truncate text-xs text-slate-500 sm:text-sm">{item.role}</p>
                    </div>
                    <div className="ml-auto flex shrink-0 gap-0.5" aria-label={`${item.rating} out of 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < item.rating ? "fill-[#FFB020] text-[#FFB020]" : "text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#F26A1B] to-[#122F5A] transition-all duration-500 group-hover:w-full" />
                </article>
              </ScrollReveal>
            ))}
          </div>

          {items.length > 1 && (
            <div
              className="mt-8 flex items-center justify-center gap-2.5 sm:hidden"
              role="tablist"
              aria-label="Testimonials pagination"
            >
              {items.map((item, dotIndex) => {
                const isActive = dotIndex === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to testimonial ${dotIndex + 1}`}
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
    <section className={`relative overflow-hidden bg-[#0B1F3D] py-8 text-white md:py-12 ${className}`}>
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#F26A1B]/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}>
        <ScrollReveal direction="up" className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
            <span className="h-[2px] w-8 bg-[#F26A1B]" />
            {content.badge}
          </span>
          <h2 className="mt-1 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[40px]">
            {content.titlePrefix}{" "}
            <span className="text-[#F26A1B]">{content.highlightedTitle}</span>
          </h2>
        </ScrollReveal>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-[0_30px_70px_rgba(0,0,0,0.35)] backdrop-blur-sm lg:grid-cols-[0.8fr_1.2fr]"
        >
          <ScrollReveal direction="left" className="group relative h-72 overflow-hidden sm:h-96 lg:h-auto lg:min-h-[420px]">
            <Image
              key={current.id}
              src={current.image}
              alt={current.name}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className={`object-cover transition-all duration-700 group-hover:scale-110 ${
                visible ? "opacity-100" : "opacity-0"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3D]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B1F3D]/40" />
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="relative flex flex-col justify-between p-6 sm:p-10 lg:p-12">
            <Quote className="h-12 w-12 text-[#F26A1B]/80 transition-transform duration-500 hover:rotate-12 hover:scale-110" />

            <div
              className={`mt-4 transition-all duration-300 ${
                visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <p className="min-h-[150px] text-lg font-medium leading-relaxed text-white sm:text-2xl">
                {current.quote}
              </p>

              <div className="mt-8 flex items-center gap-4">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#F26A1B]">
                  <Image src={current.image} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <div>
                  <p className="text-base font-bold">{current.name}</p>
                  <p className="text-sm text-white/60">{current.role}</p>
                  <div className="mt-1 flex gap-0.5" aria-label={`${current.rating} out of 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 transition-transform duration-300 hover:scale-125 ${
                          i < current.rating ? "fill-[#FFB020] text-[#FFB020]" : "text-white/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {items.length > 1 &&
                  items.map((item, dotIndex) => (
                    <span
                      key={item.id}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        dotIndex === index ? "w-8 bg-[#F26A1B]" : "w-3 bg-white/25"
                      }`}
                    />
                  ))}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 hover:-translate-x-1 hover:border-[#F26A1B] hover:bg-[#F26A1B] active:scale-90"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 hover:translate-x-1 hover:border-[#F26A1B] hover:bg-[#F26A1B] active:scale-90"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
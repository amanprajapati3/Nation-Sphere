"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "../common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereBlogData, SectionProps } from "@/data";

type BlogProps = SectionProps<NationsphereBlogData> & {
  limit?: number;
};

export default function Blog({
  data,
  className = "",
  contentClassName = "",
  variant,
  limit = 3,
}: BlogProps) {
  const isPage = variant === "page";
  const content = data ?? site.blog;
  const blogs = isPage ? content.blogs : content.blogs.slice(0, limit);

  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
      <section className={`relative overflow-hidden bg-white py-8 md:py-12 ${className}`}>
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
            {blogs.map((blog, idx) => (
              <li
                key={blog.id}
                className="w-[82vw] max-w-[360px] shrink-0 snap-center sm:w-auto sm:max-w-none"
              >
                <ScrollReveal
                  direction="up"
                  delay={Math.min(idx * 90, 450)}
                  className="h-full"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,39,71,0.09)] ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,39,71,0.20)] hover:ring-[#F26A1B]/40">
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={blog.image}
                        alt={blog.imageAlt}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[0.8deg]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3D]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span className="absolute left-4 top-4 rounded-full bg-[#F26A1B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
                        {blog.category}
                      </span>
                      <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {blog.date}
                      </span>
                      <h3 className="mt-2 text-lg font-bold leading-snug text-[#0F2747] transition-colors duration-300 group-hover:text-[#F26A1B]">
                        <Link href={blog.href} className="after:absolute after:inset-0">
                          {blog.title}
                        </Link>
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{blog.desc}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F26A1B]">
                        {blog.buttonLabel}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                      </span>
                    </div>

                    <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#F26A1B] to-[#FFB27F] transition-all duration-500 group-hover:w-full" />
                  </article>
                </ScrollReveal>
              </li>
            ))}
          </ul>

          {blogs.length > 1 && (
            <div
              className="mt-8 flex items-center justify-center gap-2.5 sm:hidden"
              role="tablist"
              aria-label="Blog pagination"
            >
              {blogs.map((blog, dotIndex) => {
                const isActive = dotIndex === activeIndex;
                return (
                  <button
                    key={blog.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to blog post ${dotIndex + 1}`}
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
    <section className={`relative overflow-hidden bg-white py-8 md:py-12 ${className}`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <ScrollReveal direction="left" className="max-w-3xl">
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

          <ScrollReveal direction="right" delay={100} className="self-start md:self-auto">
            <Link
              href={content.moreButton.href}
              className="group relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(242,106,27,0.35)]"
            >
              <span className="absolute inset-0 bg-[#F26A1B] transition-transform duration-500" />
              <span className="relative z-10">{content.moreButton.label}</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </ScrollReveal>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {blogs.map((blog, idx) => (
            <li key={blog.id}>
              <ScrollReveal
                direction="up"
                delay={Math.min(idx * 90, 450)}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,39,71,0.09)] ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(15,39,71,0.20)] hover:ring-[#F26A1B]/40">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={blog.image}
                      alt={blog.imageAlt}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-[0.8deg]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3D]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute left-4 top-4 -translate-y-2 rounded-full bg-[#F26A1B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {blog.category}
                    </span>
                    <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-bold leading-snug text-[#0F2747] transition-colors duration-300 group-hover:text-[#F26A1B]">
                      <Link href={blog.href} className="after:absolute after:inset-0">
                        {blog.title}
                      </Link>
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{blog.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#F26A1B]">
                      {blog.buttonLabel}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                    </span>
                  </div>

                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#F26A1B] to-[#FFB27F] transition-all duration-500 group-hover:w-full" />
                </article>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
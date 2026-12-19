"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereTeamData, SectionProps } from "@/data";

const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-[18px] w-[18px]",
};

const socialIcons: Record<string, ReactNode> = {
  facebook: (
    <svg {...svgProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  instagram: (
    <svg {...svgProps}>
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  linkedin: (
    <svg {...svgProps}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
    </svg>
  ),
  youtube: (
    <svg {...svgProps}>
      <rect width="20" height="14" x="2" y="5" rx="4" />
      <path d="m10 9 5 3-5 3z" />
    </svg>
  ),
};

type TeamProps = SectionProps<NationsphereTeamData> & {
  limit?: number;
  showDots?: boolean;
};

export default function Team({
  data,
  className = "",
  contentClassName = "",
  limit,
  showDots = true,
}: TeamProps) {
  const content = data ?? site.team;
  const members =
    typeof limit === "number" ? content.members.slice(0, limit) : content.members;
  const headerLabel = content.headerLabel ?? "CONSULAR TEAM";
  const detailsLabel = content.detailsLabel ?? "Team Details";

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const updateActiveDot = useCallback(() => {
    const el = trackRef.current;
    if (!el || members.length === 0) return;

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const styles = window.getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || "16") || 16;
    const step = firstCard.offsetWidth + gap;
    if (step <= 0) return;

    const index = Math.min(
      members.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    );
    setActiveIndex(index);
  }, [members.length]);

  useEffect(() => {
    const frame = requestAnimationFrame(updateActiveDot);
    window.addEventListener("resize", updateActiveDot);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateActiveDot);
    };
  }, [updateActiveDot]);

  const scrollToCard = (index: number) => {
    const el = trackRef.current;
    if (!el) return;

    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;

    el.scrollTo({
      left: card.offsetLeft - el.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  const currentIndex = Math.min(
    activeIndex,
    Math.max(0, members.length - 1)
  );

  return (
    <section
      className={`relative overflow-hidden bg-white py-8 md:py-12 ${className}`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        <ScrollReveal direction="up" className="mb-7">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
              <span className="h-[2px] w-8 bg-[#F26A1B]" />
              {content.badge}
            </span>
            <h2 className="mt-1 text-3xl font-bold leading-tight tracking-tight text-[#0F2747] sm:text-4xl lg:text-5xl">
              {content.titlePrefix}{" "}
              <span className="text-[#F26A1B]">
                {content.highlightedTitle}
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {content.description}
            </p>
          </div>
        </ScrollReveal>

        <div
          ref={trackRef}
          onScroll={updateActiveDot}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12 lg:overflow-visible lg:pb-0"
        >
          {members.map((member, index) => {
            const showFallback = !member.image || failedImages[member.slug];

            return (
              <ScrollReveal
                key={member.slug}
                direction="up"
                delay={Math.min(index * 80, 320)}
                className="h-full w-[76vw] max-w-[300px] shrink-0 snap-center lg:w-auto lg:max-w-none"
              >
                <article className="group relative flex h-full flex-col pt-3">
                  <div
                    aria-hidden="true"
                    className="mx-auto -mb-2.5 h-8 w-5 rounded-t-sm bg-gradient-to-b from-[#F26A1B] to-[#d9580e] shadow-xs transition-transform duration-300 group-hover:-translate-y-1"
                  />

                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_34px_rgba(15,39,71,0.10)] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-[#F26A1B]/60 group-hover:shadow-[0_24px_48px_rgba(15,39,71,0.16)]">
                    <div className="relative flex flex-col items-center bg-[#122f5a] px-4 pb-3.5 pt-3">
                      <span
                        aria-hidden="true"
                        className="mb-2 h-1.5 w-10 rounded-full bg-white shadow-inner"
                      />
                      <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-200">
                        {headerLabel}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col items-center px-5 pb-5 pt-5 text-center">
                      <div className="relative h-36 w-32 overflow-hidden rounded-xl border-2 border-[#F26A1B] bg-[#2D528C] shadow-xs">
                        {!showFallback ? (
                          <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            sizes="(min-width: 1024px) 220px, 240px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [member.slug]: true,
                              }))
                            }
                          />
                        ) : (
                          <div className="flex h-full w-full items-end justify-center bg-[#2D528C] pt-4 text-[#8FA8CF]">
                            <User className="h-24 w-24" strokeWidth={1.6} />
                          </div>
                        )}
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#0F2747] transition-colors duration-200 group-hover:text-[#F26A1B]">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#F26A1B]">
                        {member.role}
                      </p>

                      <div
                        aria-label={`${member.name} social links`}
                        className="mt-4 flex items-center justify-center gap-2 border-t border-slate-100 pt-4"
                      >
                        {member.socials.map((social) => (
                          <Link
                            key={social.platform}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${member.name} on ${social.platform}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#0F2747] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F26A1B] hover:bg-[#F26A1B] hover:text-white"
                          >
                            {socialIcons[social.platform] ??
                              social.platform[0].toUpperCase()}
                          </Link>
                        ))}
                      </div>

                      <Link
                        href={`/team/${member.slug}`}
                        className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#F26A1B] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(242,106,27,0.3)] transition-all duration-300 hover:bg-[#d95a10] hover:shadow-[0_16px_30px_rgba(242,106,27,0.4)]"
                      >
                        {detailsLabel}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>

                    <div className="h-2.5 w-full bg-[#F26A1B]" />
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {showDots && members.length > 1 && (
          <div
            className="mt-5 flex items-center justify-center gap-2 lg:hidden"
            role="tablist"
            aria-label="Team cards navigation"
          >
            {members.map((member, index) => (
              <button
                key={member.slug}
                type="button"
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`View ${member.name}`}
                onClick={() => scrollToCard(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-7 bg-[#F26A1B]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
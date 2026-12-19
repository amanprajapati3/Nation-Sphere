"use client";

import Image from "next/image";
import { Check, Eye, Quote, ShieldCheck, Target } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereMissionVisionData, SectionProps } from "@/data";

export default function MissionVision({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereMissionVisionData>) {
  const content = data ?? site.missionVision;
  const mission = content.mission;
  const vision = content.vision;

  const visionImage =
    vision.image ?? content.breadcrumb?.image ?? "/img3.webp";
  const visionImageAlt =
    vision.imageAlt ?? content.breadcrumb?.imageAlt ?? vision.title;

  return (
    <section
      className={`relative overflow-hidden bg-[#F4F7FA] py-8 md:py-12 ${className}`}
    >
      <div
        className={`mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 ${contentClassName}`}
      >
        {/* Mission Card */}
        <ScrollReveal direction="left" className="flex">
          <article className="group flex w-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_14px_38px_rgba(11,31,61,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#F26A1B]/50 hover:shadow-[0_24px_56px_rgba(11,31,61,0.12)] sm:p-9 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex flex-col">
                  <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200/80 bg-[#F4F7FA] py-1.5 pl-1.5 pr-3 text-xs font-bold text-[#0B1F3D] transition-colors duration-300 group-hover:border-[#F26A1B]/40">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F26A1B] text-white shadow-[0_6px_16px_rgba(242,106,27,0.35)]">
                      <Target className="h-5 w-5" strokeWidth={2} />
                    </span>
                    {mission.badge}
                  </span>
                  <span className="mt-1 h-[2.5px] w-12 rounded-full bg-[#F26A1B] transition-all duration-300 group-hover:w-full" />
                </div>

                {mission.subtitle && (
                  <span className="text-xs font-medium text-slate-500">
                    {mission.subtitle}
                  </span>
                )}
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-[#0B1F3D] sm:text-4xl lg:text-[42px]">
                {mission.titlePrefix ? (
                  <>
                    {mission.titlePrefix}{" "}
                    <span className="text-[#F26A1B]">
                      {mission.highlightedTitle}
                    </span>
                  </>
                ) : (
                  mission.title
                )}
              </h2>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {mission.description}
              </p>

              <ul className="mt-6 space-y-3">
                {mission.points.map((point, idx) => (
                  <li key={point}>
                    <ScrollReveal
                      direction="up"
                      delay={Math.min(idx * 70, 350)}
                    >
                      <div className="group/item flex items-center gap-3 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-[#0B1F3D] transition-all duration-300 hover:translate-x-1.5 hover:bg-[#F4F7FA] sm:text-[15px]">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F26A1B] text-white shadow-[0_8px_20px_rgba(242,106,27,0.3)] transition-all duration-300 group-hover/item:rotate-[360deg] group-hover/item:bg-[#F26A1B]/10 group-hover/item:text-[#F26A1B] group-hover/item:shadow-none">
                          <Check className="h-5 w-5" strokeWidth={2.5} />
                        </span>
                        <span>{point}</span>
                      </div>
                    </ScrollReveal>
                  </li>
                ))}
              </ul>

              {/* Extended Commitments */}
              {mission.commitments && mission.commitments.length > 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {mission.commitments.map((item, idx) => (
                    <ScrollReveal
                      key={item.label}
                      direction="up"
                      delay={Math.min(idx * 80, 320)}
                    >
                      <div className="h-full rounded-2xl border border-slate-200/80 bg-[#F4F7FA]/80 p-4 transition-all duration-300 hover:border-[#F26A1B]/40 hover:bg-white">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3D]">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F26A1B] text-white">
                            <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                          </span>
                          <span>{item.label}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                          {item.detail}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </div>

            {/* Extended Quote Footer */}
            {mission.quote && (
              <ScrollReveal direction="up" delay={140}>
                <div className="mt-7 flex items-start gap-3 rounded-2xl border-l-4 border-[#F26A1B] bg-[#0B1F3D]/[0.03] px-4 py-3.5">
                  <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#F26A1B]" />
                  <p className="text-xs font-medium italic leading-relaxed text-[#0B1F3D] sm:text-sm">
                    {mission.quote}
                  </p>
                </div>
              </ScrollReveal>
            )}
          </article>
        </ScrollReveal>

        {/* Vision Card */}
        <ScrollReveal direction="right" delay={100} className="flex">
          <article className="group flex w-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-[0_14px_38px_rgba(11,31,61,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#F26A1B]/50 hover:shadow-[0_24px_56px_rgba(11,31,61,0.12)] sm:p-9 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex flex-col">
                  <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200/80 bg-[#F4F7FA] py-1.5 pl-1.5 pr-3 text-xs font-bold text-[#0B1F3D] transition-colors duration-300 group-hover:border-[#F26A1B]/40">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F26A1B] text-white shadow-[0_6px_16px_rgba(242,106,27,0.35)]">
                      <Eye className="h-5 w-5" strokeWidth={2} />
                    </span>
                    {vision.badge}
                  </span>
                  <span className="mt-1 h-[2.5px] w-12 rounded-full bg-[#F26A1B] transition-all duration-300 group-hover:w-full" />
                </div>

                {vision.subtitle && (
                  <span className="text-xs font-medium text-slate-500">
                    {vision.subtitle}
                  </span>
                )}
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-[#0B1F3D] sm:text-4xl lg:text-[42px]">
                {vision.titlePrefix ? (
                  <>
                    {vision.titlePrefix}{" "}
                    <span className="text-[#F26A1B]">
                      {vision.highlightedTitle}
                    </span>
                  </>
                ) : (
                  vision.title
                )}
              </h2>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {vision.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {vision.pillars.map((pillar, idx) => (
                  <ScrollReveal
                    key={pillar}
                    direction="up"
                    delay={Math.min(idx * 60, 300)}
                  >
                    <span className="inline-block cursor-default rounded-full border border-slate-200 bg-[#F4F7FA] px-4 py-1.5 text-xs font-semibold text-[#0B1F3D] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F26A1B] hover:bg-[#F26A1B] hover:text-white hover:shadow-[0_8px_20px_rgba(242,106,27,0.3)] sm:text-sm">
                      {pillar}
                    </span>
                  </ScrollReveal>
                ))}
              </div>

              {/* Extended Vision Milestones */}
              {vision.milestones && vision.milestones.length > 0 && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {vision.milestones.map((item, idx) => (
                    <ScrollReveal
                      key={item.label}
                      direction="up"
                      delay={Math.min(idx * 80, 240)}
                    >
                      <div className="rounded-2xl border border-slate-200/80 bg-[#0B1F3D] px-3 py-3 text-center text-white transition-transform duration-300 hover:-translate-y-0.5">
                        <p className="text-lg font-extrabold text-[#F26A1B] sm:text-xl">
                          {item.metric}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-200 sm:text-xs">
                          {item.label}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </div>

            {/* Framed terminal / mobility photo + caption */}
            <ScrollReveal direction="up" delay={140} className="mt-6">
              <div>
                <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0B1F3D] sm:h-48">
                  <Image
                    src={visionImage}
                    alt={visionImageAlt}
                    fill
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3D]/35 via-transparent to-transparent"
                  />
                </div>
                {vision.imageCaption && (
                  <p className="mt-2.5 text-xs text-slate-500">
                    {vision.imageCaption}
                  </p>
                )}
              </div>
            </ScrollReveal>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
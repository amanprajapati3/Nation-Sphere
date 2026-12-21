"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { site } from "@/data";

export default function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-96 bg-[#F7F9FC]" />}>
      <TeamDetailContent params={params} />
    </Suspense>
  );
}

function AnimatedValue({
  value,
  active,
  className,
}: {
  value: string;
  active: boolean;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!active) return;
    const match = value.match(/^([\d,]+)(.*)$/);
    if (!match) return;

    const target = Number(match[1].replace(/,/g, ""));
    const suffix = match[2];
    const startedAt = performance.now();
    const duration = 1000;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const current = Math.round(target * (1 - (1 - progress) ** 3));
      setDisplayValue(`${new Intl.NumberFormat("en").format(current)}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return <span className={className}>{displayValue}</span>;
}

function TeamDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const member = site.team.members.find((item) => item.slug === slug);
  const profile = site.team.teamDetails.find((item) => item.slug === slug);
  if (!member || !profile) notFound();

  const metricsRef = useRef<HTMLElement>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);
  const expertiseRef = useRef<HTMLElement>(null);
  const [expertiseVisible, setExpertiseVisible] = useState(false);

  useEffect(() => {
    const element = metricsRef.current;
    if (!element || metricsVisible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [metricsVisible]);

  useEffect(() => {
    const element = expertiseRef.current;
    if (!element || expertiseVisible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setExpertiseVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [expertiseVisible]);

  return (
    <>
      <BreadcrumbBanner
        current={site.team.breadcrumb.current}
        title={site.team.detailLabels?.detailTitle || "Team Detail"}
        details={profile.breadcrumbLabel}
        image={site.team.breadcrumb.image}
        imageAlt={site.team.breadcrumb.imageAlt}
        homeLabel={site.team.breadcrumb.homeLabel}
        homeHref={site.team.breadcrumb.homeHref}
      />
      <section className="bg-[#F7F9FC] py-8 sm:py-12">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10 lg:px-8">
        <aside className="space-y-4 lg:sticky lg:top-28">
          <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_38px_rgba(15,39,71,0.1)]">
            <div className="relative h-[320px] overflow-hidden bg-[#2D528C] sm:h-[380px]">
              <Image
                src={member.image}
                alt={member.name}
                fill
                priority
                sizes="(min-width:1024px) 300px, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1F3D]/70 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 h-2 bg-[#F26A1B]" />
            </div>
            <div className="space-y-3 p-5">
              <a
                href={profile.phoneHref}
                className="group/row flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-[#0F2747] transition-colors hover:bg-[#F26A1B]/10 hover:text-[#F26A1B]"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#F26A1B] transition-transform group-hover/row:rotate-[-10deg]" />
                <span>{profile.phone}</span>
              </a>
              <a
                href={`mailto:${member.email}`}
                className="group/row flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-[#0F2747] transition-colors hover:bg-[#F26A1B]/10 hover:text-[#F26A1B]"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#F26A1B] transition-transform group-hover/row:scale-110" />
                <span className="break-all">{member.email}</span>
              </a>
              <div className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-[#0F2747]">
                <MapPin className="h-5 w-5 shrink-0 text-[#F26A1B]" />
                <span>{profile.office}</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-[#0F2747]">
                <CalendarDays className="h-5 w-5 shrink-0 text-[#F26A1B]" />
                <span>{profile.hours}</span>
              </div>
            </div>
          </div>
          <Link
            href={site.team.detailLabels?.contactCtaHref || "/contact"}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#F26A1B] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(242,106,27,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#d95a10] hover:shadow-[0_16px_30px_rgba(242,106,27,0.35)]"
          >
            {site.team.detailLabels?.contactPrefix} {member.name.split(" ")[0]}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </aside>

        <div className="min-w-0 space-y-8">
          <header>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F26A1B]">
              {site.team.detailLabels?.eyebrow}
            </span>
            <h2 className="mt-2 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0B1F3D] sm:text-[40px]">
              {member.name}
            </h2>
            <p className="mt-2 text-base font-bold text-[#F26A1B] sm:text-lg">
              {member.role}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
              {member.bio}
            </p>
          </header>

          <section
            ref={metricsRef}
            aria-label={`${member.name} ${site.team.detailLabels?.metricsAriaLabel || "career statistics"}`}
            className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4 sm:p-5"
          >
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border-l-2 border-[#F26A1B] px-3 py-1 transition-transform duration-300 hover:translate-x-1"
              >
                <p className="text-xl font-bold text-[#0B1F3D] sm:text-2xl">
                  <AnimatedValue value={metric.value} active={metricsVisible} />
                </p>
                <p className="mt-1 text-xs text-slate-500">{metric.label}</p>
              </div>
            ))}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="flex items-center gap-3 text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F26A1B]/10 text-[#F26A1B]">
                <BriefcaseBusiness className="h-6 w-6" />
              </span>
              {site.team.detailLabels?.aboutPrefix} {member.name.split(" ")[0]}
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {profile.about}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              {member.bio} {profile.approach}
            </p>
          </section>

          <section
            ref={expertiseRef}
            aria-label={`${member.name} ${site.team.detailLabels?.expertiseAriaLabel || "expertise"}`}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h3 className="text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              {site.team.detailLabels?.expertiseTitle}
            </h3>
            <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {profile.expertise.map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold text-[#0F2747]">
                    <span>{item.label}</span>
                    <AnimatedValue
                      value={`${item.value}%`}
                      active={expertiseVisible}
                      className="text-[#F26A1B]"
                    />
                  </div>
                  <div
                    role="progressbar"
                    aria-label={item.label}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={expertiseVisible ? item.value : 0}
                    className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                  >
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-[#F26A1B] to-[#0B1F3D] transition-[width] duration-[1400ms] ease-out"
                      style={{ width: expertiseVisible ? `${item.value}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <h3 className="flex items-center gap-3 text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F26A1B]/10 text-[#F26A1B]">
                <GraduationCap className="h-6 w-6" />
              </span>
              {site.team.detailLabels?.educationTitle}
            </h3>
            <ol className="mt-6 space-y-0">
              {profile.education.map((item, index) => (
                <li key={`${item.title}-${item.year}`} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < profile.education.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[13px] top-7 h-[calc(100%-1rem)] w-px bg-[#F26A1B]/40"
                    />
                  )}
                  <span className="relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#F26A1B] bg-white text-[#F26A1B]">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F26A1B]" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-lg font-bold text-[#0B1F3D]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">{item.institution}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-400">
                      {item.year}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
      </section>
    </>
  );
}

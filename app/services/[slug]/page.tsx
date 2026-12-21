"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  FileCheck2,
  FileText,
  GraduationCap,
  Headphones,
  Home,
  MessagesSquare,
  ShieldCheck,
  Target,
  Wallet,
  Users,
  Globe2,
} from "lucide-react";
import { site } from "@/data";

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  "graduation-cap": GraduationCap,
  "briefcase-business": BriefcaseBusiness,
  "book-open": BookOpen,
  "building-2": Building2,
  "file-check": FileCheck2,
  "file-text": FileText,
  "badge-check": BadgeCheck,
  "calendar-check": CalendarCheck,
  "messages-square": MessagesSquare,
  "shield-check": ShieldCheck,
  wallet: Wallet,
  target: Target,
  "globe-2": Globe2,
  users: Users,
  home: Home,
  headset: Headphones,
};

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const element = ref.current;
    if (!element || visible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const match = value.replace(/,/g, "").match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = Number(match[1]);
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
  }, [value, visible]);

  return (
    <div
      ref={ref}
      className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-4 text-center transition-colors hover:bg-white/[0.11]"
    >
      <p className="text-xl font-bold text-[#FF8A43] sm:text-2xl">
        {displayValue}
      </p>
      <p className="mt-1 text-[11px] font-medium leading-snug text-white/75 sm:text-sm">
        {label}
      </p>
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-96 bg-[#F7F9FC]" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const service = site.services.services.find((item) => item.slug === slug);
  const details = site.services.servicesDetails.find((item) => item.slug === slug);
  if (!service || !details) notFound();

  return (
    <>
      <BreadcrumbBanner
        current={site.services.breadcrumb.current}
        title={site.services.detailLabels?.detailTitle || "Service Detail"}
        details={service.title}
        image={site.services.breadcrumb.image}
        imageAlt={site.services.breadcrumb.imageAlt}
        homeLabel={site.services.breadcrumb.homeLabel}
        homeHref={site.services.breadcrumb.homeHref}
      />
      <section className="bg-[#F7F9FC] py-8 sm:py-12">
      <div className="mx-auto grid max-w-7xl items-start gap-7 px-4 sm:px-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-9 lg:px-8">
        <aside className="space-y-4 order-2 lg:order-1 lg:sticky lg:top-28">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_36px_rgba(15,39,71,0.07)] sm:p-5">
            <h2 className="mb-3 text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              {site.services.detailLabels?.sidebarTitle}
            </h2>
            <nav aria-label="Immigration services">
              <ul className="space-y-1">
                {site.services.services.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      aria-current={item.slug === service.slug ? "page" : undefined}
                      className={`group flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-bold transition-all duration-300 sm:text-sm ${
                        item.slug === service.slug
                          ? "bg-[#0B1F3D] text-white shadow-[0_8px_18px_rgba(11,31,61,0.2)]"
                          : "text-[#0F2747] hover:translate-x-1 hover:bg-[#F26A1B]/10 hover:text-[#F26A1B]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="rounded-2xl bg-[#F26A1B] p-5 text-white shadow-[0_14px_30px_rgba(242,106,27,0.2)] sm:p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <FileText className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold sm:text-2xl">{site.services.detailLabels?.planCardTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-white/90">
              {site.services.detailLabels?.planCardDescription}
            </p>
            <Link
              href={site.services.detailLabels?.planCardCtaHref || "/assessment"}
              className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold text-[#0B1F3D] transition-all hover:-translate-y-0.5 hover:bg-[#0B1F3D] hover:text-white"
            >
              {details.downloadLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#0B1F3D] p-5 text-white shadow-[0_14px_30px_rgba(11,31,61,0.16)] sm:p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#FF8A43]">
              <Headphones className="h-6 w-6" />
            </span>
            <h2 className="mt-3 text-xl font-bold sm:text-2xl">{site.services.detailLabels?.advisorCardTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              {site.services.detailLabels?.advisorCardDescription}
            </p>
            <Link
              href={site.services.detailLabels?.advisorCardCtaHref || "/contact"}
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#FF8A43] transition-colors hover:text-white"
            >
              {site.services.detailLabels?.advisorCardCtaLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>

        <div className="min-w-0 order-1 lg:order-2 space-y-8">
          <header className="group relative isolate flex min-h-[220px] items-end overflow-hidden rounded-2xl bg-[#0B1F3D] p-6 shadow-[0_12px_34px_rgba(15,39,71,0.12)] sm:min-h-[280px] sm:p-9">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(min-width:1024px) 900px, 100vw"
              className="absolute inset-0 -z-20 object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F3D]/95 via-[#0B1F3D]/75 to-[#0B1F3D]/35" />
            <div className="pointer-events-none absolute -right-10 -top-20 -z-10 h-72 w-72 rounded-full border border-white/15 before:absolute before:inset-8 before:rounded-full before:border before:border-white/15 after:absolute after:inset-16 after:rounded-full after:border after:border-white/15" />
            <div className="max-w-2xl">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#FF8A43]">
                {site.services.detailLabels?.eyebrow}
              </span>
              <h2 className="mt-3 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl">
                {service.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
                {service.desc}
              </p>
            </div>
          </header>

          <section id="overview">
            <h2 className="text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              {site.services.detailLabels?.overviewTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              {details.overview}
            </p>
          </section>

          <section
            aria-label={`${service.title} ${site.services.detailLabels?.statsAriaLabel || "service statistics"}`}
            className="grid grid-cols-2 gap-3 rounded-2xl bg-[#0B1F3D] p-4 shadow-[0_14px_32px_rgba(11,31,61,0.18)] sm:grid-cols-4 sm:p-5"
          >
            {details.stats.map((stat) => (
              <AnimatedStat key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              {site.services.detailLabels?.includedTitle}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {details.included.map((item) => {
                const Icon = iconMap[item.icon] ?? FileCheck2;
                return (
                  <li
                    key={item.title}
                    className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F26A1B]/50 hover:shadow-[0_14px_28px_rgba(15,39,71,0.1)] sm:p-5"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F3D] text-white transition-all duration-300 group-hover:rotate-[-4deg] group-hover:bg-[#F26A1B]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#0B1F3D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-5 text-slate-600 sm:text-sm sm:leading-6">
                      {item.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              {site.services.detailLabels?.stepsTitle}
            </h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {details.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="group rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#F26A1B]/50 hover:shadow-lg sm:p-5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F26A1B] text-lg font-bold text-white shadow-[0_8px_18px_rgba(242,106,27,0.25)] transition-transform duration-300 group-hover:scale-110">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0B1F3D]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-5 text-slate-600 sm:text-sm sm:leading-6">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold text-[#0B1F3D] sm:text-2xl">
              {site.services.detailLabels?.requirementsTitle}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {details.requirements.map((requirement) => (
                <li
                  key={requirement}
                  className="flex items-start gap-3 rounded-lg bg-[#F7F9FC] p-3 text-sm leading-6 text-slate-600 transition-colors hover:bg-[#F26A1B]/[0.07]"
                >
                  <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#F26A1B] sm:h-7 sm:w-7" strokeWidth={2.2} />
                  {requirement}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-5 text-slate-500">
              {site.services.detailLabels?.requirementsNote}
            </p>
          </section>
        </div>
      </div>
      </section>
    </>
  );
}

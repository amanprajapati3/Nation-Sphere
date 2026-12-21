"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import { site } from "@/data";

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-96 bg-[#F7F9FC]" />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const blog = site.blog.blogs.find((item) => item.slug === slug);
  const article = site.blog.blogDetails.find((item) => item.slug === slug);
  if (!blog || !article) notFound();

  const recentBlogs = site.blog.blogs
    .filter((item) => item.slug !== blog.slug)
    .slice(0, 4);

  return (
    <>
      <BreadcrumbBanner
        current={site.blog.breadcrumb.current}
        title={site.blog.detailLabels?.detailTitle || "Blog Detail"}
        details={blog.title}
        image={site.blog.breadcrumb.image}
        imageAlt={site.blog.breadcrumb.imageAlt}
        homeLabel={site.blog.breadcrumb.homeLabel}
        homeHref={site.blog.breadcrumb.homeHref}
      />
      <section className="bg-[#F7F9FC] py-8 sm:py-12">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10 lg:px-8">
        <article className="min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_12px_42px_rgba(15,39,71,0.08)] ring-1 ring-slate-200/70">
          <div className="group relative isolate flex min-h-[220px] items-end overflow-hidden bg-[#0B1F3D] p-6 sm:min-h-[320px] sm:p-10">
            <Image
              src={blog.image}
              alt={blog.imageAlt}
              fill
              priority
              sizes="(min-width:1024px) 850px, 100vw"
              className="absolute inset-0 -z-20 object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F3D]/95 via-[#0B1F3D]/70 to-[#0B1F3D]/15" />
            <div className="pointer-events-none absolute -right-10 -top-20 -z-10 h-72 w-72 rounded-full border border-white/15 before:absolute before:inset-8 before:rounded-full before:border before:border-white/15 after:absolute after:inset-16 after:rounded-full after:border after:border-white/15" />
            <div className="relative max-w-2xl">
              <span className="inline-flex rounded-full bg-[#F26A1B] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                {blog.category}
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-4xl">
                {blog.title}
              </h2>
            </div>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-slate-100 pb-5 text-sm font-medium text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-[#F26A1B]" />
                {blog.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-5 w-5 text-[#F26A1B]" />
                {article.readTime || site.blog.detailLabels?.readTime}
              </span>
            </div>

            <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
              {article.intro}
            </p>

            <div className="mt-7 space-y-8">
              {article.sections.map((section) => (
                <section key={section.title}>
                  <h3 className="text-xl font-bold tracking-tight text-[#0B1F3D] sm:text-2xl">
                    {section.title}
                  </h3>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-3 text-[15px] leading-7 text-slate-600 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <blockquote className="mt-8 rounded-r-xl border-l-4 border-[#F26A1B] bg-[#F4F7FB] px-5 py-5 text-base font-semibold leading-7 text-[#0F2747] sm:px-7 sm:text-lg">
              “{article.quote}”
            </blockquote>

            <section className="mt-8">
              <h3 className="text-xl font-bold text-[#0B1F3D] sm:text-2xl">
                {site.blog.detailLabels?.keyTakeawaysTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {article.takeaways.map((takeaway) => (
                  <li
                    key={takeaway}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-600 sm:text-base"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F26A1B]" />
                    {takeaway}
                  </li>
                ))}
              </ul>
            </section>

            <Link
              href={site.blog.detailLabels?.advisorCtaHref || "/assessment"}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#F26A1B] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(242,106,27,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d95a10] hover:shadow-[0_15px_32px_rgba(242,106,27,0.35)]"
            >
              {site.blog.detailLabels?.advisorCtaLabel}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </article>

        <aside className="lg:sticky lg:top-28">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_36px_rgba(15,39,71,0.08)] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#0B1F3D] sm:text-xl">
                {site.blog.detailLabels?.recentArticlesTitle}
              </h2>
              <span className="h-1 w-10 rounded-full bg-[#F26A1B]" />
            </div>
            <ul className="mt-5 divide-y divide-slate-100">
              {recentBlogs.map((item) => (
                <li key={item.slug} className="py-4 first:pt-0 last:pb-0">
                  <Link
                    href={item.href}
                    className="group flex gap-3 rounded-xl transition-colors"
                  >
                    <span className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-[#0B1F3D]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="72px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F26A1B]">
                        {item.category}
                      </span>
                      <span className="mt-1 line-clamp-3 block text-sm font-bold leading-snug text-[#0F2747] transition-colors group-hover:text-[#F26A1B]">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs text-slate-400">
                        {item.date}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      </section>
    </>
  );
}

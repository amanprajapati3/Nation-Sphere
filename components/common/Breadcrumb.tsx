
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Landmark } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export interface BreadcrumbBannerProps {
  current: string;
  title: string;
  details?: string;
  image?: string;
  imageAlt?: string;
  homeLabel?: string;
  homeHref?: string;
  className?: string;
}

export default function BreadcrumbBanner({
  current,
  title,
  details,
  image,
  imageAlt,
  homeLabel = "Home",
  homeHref = "/",
  className = "",
}: BreadcrumbBannerProps) {
  const bannerImage = image || "/img5.webp";

  const trail = details
    ? [
        { label: homeLabel, href: homeHref },
        {
          label: current,
          href: `/${current.toLowerCase().replace(/\s+/g, "-")}`,
        },
        { label: details },
      ]
    : [
        { label: homeLabel, href: homeHref },
        { label: current },
      ];

  return (
    <section
      className={`relative isolate overflow-hidden bg-[#F4F7FC] ${className}`}
    >
      {/* Background Image */}
      <div className="absolute inset-0 sm:left-[38%]">
        <Image
          src={bannerImage}
          alt={imageAlt ?? title}
          fill
          priority
          sizes="(min-width: 640px) 62vw, 100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#F4F7FC] via-[#F4F7FC]/80 to-transparent sm:from-[#F4F7FC] sm:via-[#F4F7FC]/30 sm:to-transparent" />
      </div>

      {/* Soft Background Decoration */}
      <div className="pointer-events-none absolute -left-28 -top-40 h-[400px] w-[400px] rounded-full bg-[#DCE8F8]/60 blur-3xl" />

      <div className="relative grid min-h-[240px] sm:min-h-[320px] sm:grid-cols-[55%_45%] lg:min-h-[350px]">
        {/* Left Content */}
        <ScrollReveal
          direction="left"
          className="relative z-20 flex items-center px-5 py-12 sm:px-7 lg:px-12 lg:py-16"
        >
          <div className="w-full max-w-3xl">
            <div className="flex items-center gap-4">
              <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#D5DFEC] bg-white/70 text-[#163B70] shadow-sm sm:flex">
                <Landmark className="h-8 w-8" strokeWidth={1.4} />
              </div>

              <div className="min-w-0">
                <div className="mb-2 h-1 w-12 bg-[#ee6e05]" />

                <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#102B50] sm:text-4xl lg:text-5xl">
                  {title}
                </h1>
              </div>
            </div>

            <nav
              aria-label="Breadcrumb"
              className="mt-5 flex flex-wrap items-center gap-2 text-base font-medium text-[#526781] sm:text-lg"
            >
              {trail.map((item, index) => {
                const isLast = index === trail.length - 1;

                return (
                  <span
                    key={`${item.label}-${index}`}
                    className="inline-flex items-center gap-2"
                  >
                    {item.href && !isLast ? (
                      <Link
                        href={item.href}
                        className="transition-colors duration-200 hover:text-[#ee6e05]"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className={
                          isLast
                            ? "font-semibold text-[#da6506]"
                            : "text-[#526781]"
                        }
                      >
                        {item.label}
                      </span>
                    )}

                    {!isLast && (
                      <ChevronRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#8293A8]"
                      />
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        </ScrollReveal>

        {/* Right Image Decorations */}
        <ScrollReveal
          direction="right"
          delay={100}
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden sm:block"
        >
          <div className="absolute right-[-95px] top-[-100px] h-[560px] w-[100px] rotate-[35deg] bg-[#ee6e05]/90" />

          <div className="absolute right-[-145px] top-[-100px] h-[560px] w-[100px] rotate-[35deg] bg-[#174A86]/90" />

          <div className="absolute bottom-[-170px] right-[-70px] h-[300px] w-[300px] rounded-full border-[25px] border-white/30" />
        </ScrollReveal>

      </div>
    </section>
  );
}
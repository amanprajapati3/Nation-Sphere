import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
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
      className={`relative isolate overflow-hidden bg-[#061830] ${className}`}
    >
      {/* Mobile background image - below 640px only */}
      {image && (
        <div className="absolute inset-0 sm:hidden">
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061830]/80 via-[#061830]/55 to-[#061830]/30" />
        </div>
      )}

      <div className="relative grid min-h-[240px] sm:min-h-[320px] sm:grid-cols-[50%_50%]">
        {/* Left: Breadcrumb trail + Title */}
        <ScrollReveal
          direction="left"
          className="relative z-10 flex items-center px-4 py-12 sm:px-6 lg:py-16 lg:pl-12 lg:pr-8"
        >
          <div className="mx-auto w-full max-w-3xl lg:mx-0">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300 sm:text-sm"
            >
              {trail.map((item, index) => {
                const isLast = index === trail.length - 1;

                return (
                  <span
                    key={`${item.label}-${index}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {item.href && !isLast ? (
                      <Link
                        href={item.href}
                        className="transition-colors duration-200 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className={
                          isLast
                            ? "font-semibold text-[#F26A1B]"
                            : "text-slate-300"
                        }
                      >
                        {item.label}
                      </span>
                    )}

                    {!isLast && (
                      <ChevronRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-slate-400"
                      />
                    )}
                  </span>
                );
              })}
            </nav>

            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
          </div>
        </ScrollReveal>

        {/* Right: Original split image - sm and above */}
        <ScrollReveal
          direction="right"
          delay={100}
          className="relative hidden min-h-[260px] overflow-hidden sm:block lg:min-h-[320px]"
        >
          <div className="absolute inset-0 overflow-hidden sm:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
            {image && (
              <Image
                src={image}
                alt={imageAlt ?? title}
                fill
                priority
                sizes="(min-width:1024px) 50vw, 50vw"
                className="object-cover object-center"
              />
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
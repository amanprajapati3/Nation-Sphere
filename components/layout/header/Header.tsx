"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { site } from "@/data";
import type { NationsphereHeaderData, SectionProps } from "@/data";

interface NavChild {
  label: string;
  href: string;
}
interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

const isRealHref = (href?: string) => !!href && href !== "#";

const isPathActive = (pathname: string, href?: string) => {
  if (!isRealHref(href)) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};

const isItemActive = (pathname: string, item: NavItem) =>
  isPathActive(pathname, item.href) ||
  !!item.children?.some((child) => isPathActive(pathname, child.href));

export default function Header({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereHeaderData>) {
  const content = data ?? site.header;
  const { site: brand } = content;
  const nav: NavItem[] = content.nav;
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Sticky header shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer after navigating; keep the active parent expanded
  useEffect(() => {
    setMobileOpen(false);
    const activeParent = nav.findIndex(
      (item) => item.children?.length && isItemActive(pathname, item)
    );
    setOpenIndex(activeParent >= 0 ? activeParent : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Lock body scroll + Escape to close
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Close drawer if resized to desktop
  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setMobileOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const logo = (
    <Link href="/" aria-label={brand.siteName} className="flex shrink-0 items-center">
      <Image
        src={brand.logo.light}
        alt={`${brand.siteName} logo`}
        width={200}
        height={50}
        priority
        className="h-11 w-auto sm:h-14 md:h-20 "
      />
    </Link>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-[#0B1F3D] text-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_6px_24px_rgba(15,39,71,0.10)]" : ""
        } ${className}`}
      >
        <div
          className={`mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[84px] lg:px-8 ${contentClassName}`}
        >
            
          {logo}

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {nav.map((item) => {
                const active = isItemActive(pathname, item);
                const hasChildren = !!item.children?.length;

                const linkClasses = `relative inline-flex items-center gap-1 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                  active ? "text-white" : "text-white/80 hover:text-[#F26A1B]"
                } after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:rounded-full after:bg-[#F26A1B] after:transition-all after:duration-300 ${
                  active ? "after:w-full" : "after:w-0 group-hover:after:w-full"
                }`;

                return (
                  <li key={item.label} className="group relative">
                    {isRealHref(item.href) ? (
                      <Link href={item.href} className={linkClasses}>
                        {item.label}
                        {hasChildren && (
                          <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                        )}
                      </Link>
                    ) : (
                      <button type="button" aria-haspopup="true" className={linkClasses}>
                        {item.label}
                        {hasChildren && (
                          <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                        )}
                      </button>
                    )}

                    {hasChildren && (
                      <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 group-hover:pointer-events-auto group-hover:visible group-focus-within:pointer-events-auto group-focus-within:visible">
                        {/* Flip-in panel */}
                        <ul
                          className="w-72 origin-top overflow-hidden rounded-2xl border border-slate-100 border-t-[3px] border-t-[#F26A1B] bg-white p-2 opacity-0 shadow-[0_20px_50px_rgba(15,39,71,0.18)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:perspective(900px)_rotateX(-85deg)] group-hover:opacity-100 group-hover:[transform:perspective(900px)_rotateX(0deg)] group-focus-within:opacity-100 group-focus-within:[transform:perspective(900px)_rotateX(0deg)]"
                        >
                          {item.children!.map((child, i) => {
                            const childActive = isPathActive(pathname, child.href);
                            return (
                              <li
                                key={child.href}
                                style={{ "--d": `${120 + i * 55}ms` } as React.CSSProperties}
                                className="translate-y-3 opacity-0 transition-[transform,opacity] duration-300 [transition-delay:0ms] group-hover:translate-y-0 group-hover:opacity-100 group-hover:[transition-delay:var(--d)] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:[transition-delay:var(--d)]"
                              >
                                <Link
                                  href={child.href}
                                  className={`group/item flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                                    childActive
                                      ? "bg-[#F26A1B]/10 text-[#F26A1B]"
                                      : "text-[#0F2747] hover:bg-[#F26A1B]/10 hover:text-[#F26A1B]"
                                  }`}
                                >
                                  <span>{child.label}</span>

                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <Link
              href={brand.ctaButton.href}
              className="inline-flex items-center rounded-full bg-[#F26A1B] px-6 py-3 text-sm md:text-base font-bold text-white shadow-[0_8px_20px_rgba(242,106,27,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d95a10]"
            >
              {brand.ctaButton.label}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#fefeff] transition-colors hover:border-[#F26A1B] hover:text-[#F26A1B] lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile drawer (kept outside <header> so `fixed` is relative to the viewport) */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[60] transition-[visibility] duration-0 lg:hidden ${
          mobileOpen ? "visible" : "invisible delay-300"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#0B1F3D] backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-0F2747 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between  px-5">
            {logo}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[#0F2747] transition-colors hover:bg-[#F26A1B] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="space-y-1">
              {nav.map((item, index) => {
                const active = isItemActive(pathname, item);
                const hasChildren = !!item.children?.length;
                const isOpen = openIndex === index;
                const rowClasses = `flex-1 rounded-lg px-4 py-3 text-left text-base font-semibold transition-colors ${
                  active ? "text-[#F26A1B]" : "text-[#fefeff] hover:text-[#F26A1B]"
                }`;

                return (
                  <li
                    key={item.label}
                    className={`rounded-xl transition-colors duration-200 ${active ? "bg-[#F26A1B]/[0.07]" : ""}`}
                    style={{
                      transitionDelay: mobileOpen ? `${index * 40}ms` : "0ms",
                    }}
                  >
                    <div className="flex items-center">
                      {!hasChildren || isRealHref(item.href) ? (
                        <Link href={item.href} className={rowClasses}>
                          {item.label}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isOpen ? null : index)}
                          className={rowClasses}
                        >
                          {item.label}
                        </button>
                      )}

                      {hasChildren && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} menu`}
                          aria-expanded={isOpen}
                          onClick={() => setOpenIndex(isOpen ? null : index)}
                          className={`mr-1 flex h-10 w-10 items-center justify-center rounded-lg ${
                            active ? "text-[#F26A1B]" : "text-[#fefeff]"
                          }`}
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>

                    {hasChildren && (
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <ul className="overflow-hidden">
                          <div className="mx-4 mb-3 mt-1 space-y-0.5 border-l-2 border-[#F26A1B]/30 pl-3">
                            {item.children!.map((child) => {
                              const childActive = isPathActive(pathname, child.href);
                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    tabIndex={isOpen ? 0 : -1}
                                    className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                                      childActive
                                        ? "bg-[#F26A1B]/10 font-semibold text-[#F26A1B]"
                                        : "text-slate-200 hover:text-[#F26A1B]"
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </div>
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 border-t border-slate-100 p-5">

            <Link
              href={brand.ctaButton.href}
              className="flex w-full items-center justify-center rounded-lg bg-[#F26A1B] px-6 py-3.5 text-base font-bold text-white shadow-[0_8px_20px_rgba(242,106,27,0.35)] transition-colors hover:bg-[#d95a10]"
            >
              {brand.ctaButton.label}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
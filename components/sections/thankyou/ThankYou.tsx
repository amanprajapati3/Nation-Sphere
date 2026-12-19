"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, Home } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereThankYouData, SectionProps } from "@/data";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ThankYou({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereThankYouData>) {
  const content = data ?? site.thankYou;

  return (
    <section
      className={`relative flex min-h-[calc(100vh-6rem)] items-center overflow-hidden bg-[#F4F7FA] px-4 py-20 sm:px-6 lg:px-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F26A1B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-[#0B1F3D]/8 blur-3xl"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className={`relative mx-auto w-full max-w-2xl text-center ${contentClassName}`}
      >
        <ScrollReveal direction="up" delay={40}>
          <div className="flex justify-center">
            <div className="relative">
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#F26A1B]/20"
                initial={{ scale: 0.8, opacity: 0.6 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
              />
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 14,
                  delay: 0.05,
                }}
                className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#0B1F3D] text-[#F26A1B] shadow-[0_14px_32px_rgba(11,31,61,0.25)]"
              >
                <CheckCircle2 className="h-10 w-10" strokeWidth={2.2} />
              </motion.div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={110}>
          <motion.p
            variants={item}
            className="mt-8 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]"
          >
            <span className="h-[2px] w-7 bg-[#F26A1B]" />
            {content.badge}
            <span className="h-[2px] w-7 bg-[#F26A1B]" />
          </motion.p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={180}>
          <motion.h1
            variants={item}
            className="mt-1 text-4xl font-bold leading-[1.1] tracking-tight text-[#0B1F3D] sm:text-5xl"
          >
            {content.title}
          </motion.h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={250}>
          <motion.p
            variants={item}
            className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            {content.description}
          </motion.p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={320}>
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href={content.primaryAction.href}
              className="group inline-flex items-center gap-2 rounded-full bg-[#F26A1B] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(242,106,27,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B1F3D]"
            >
              <Home className="h-4 w-4" />
              <span>{content.primaryAction.label}</span>
            </Link>
            <Link
              href={content.secondaryAction.href}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#0B1F3D] px-7 py-3.5 text-sm font-bold text-[#0B1F3D] transition-all duration-300 hover:bg-[#0B1F3D] hover:text-white"
            >
              <span>{content.secondaryAction.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={390}>
          <motion.p variants={item} className="mt-10 text-sm text-slate-500">
            {content.phoneLabel}{" "}
            <a
              href={content.phone.href}
              className="font-semibold text-[#0B1F3D] underline decoration-[#F26A1B]/50 underline-offset-4 transition-colors hover:text-[#F26A1B]"
            >
              {content.phone.label}
            </a>
          </motion.p>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}
"use client";

import { useState, type ComponentType, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereContactData, SectionProps } from "@/data";

const iconMap: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  "map-pin": MapPin,
  phone: Phone,
  mail: Mail,
};

export default function Contact({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereContactData>) {
  const router = useRouter();
  const content = data ?? site.contact;
  const { form, officeCard, map } = content;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      destination: "",
      message: "",
    });
    setAgreed(false);
    router.push("/thank-you");
  };

  return (
    <section className={`relative w-full bg-white ${className}`}>
      {/* Contact Form + Office Card Section */}
      <div
        className={`relative mx-auto max-w-[1300px] px-4 py-8 sm:px-6 md:py-12 lg:px-8 ${contentClassName}`}
      >
        {/* Header */}
        <ScrollReveal direction="up" className="max-w-2xl">
          {content.badge && (
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
              <span className="h-[2px] w-7 bg-[#F26A1B]" />
              {content.badge}
            </span>
          )}
          <h2 className="mt-1 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0B1F3D] sm:text-[40px]">
            {content.title}
          </h2>
        </ScrollReveal>

        {/* Two-column Grid */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Contact Form Card */}
          <ScrollReveal direction="left" className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_40px_rgba(11,31,61,0.06)] transition-all duration-300 hover:border-[#F26A1B]/40 hover:shadow-[0_22px_52px_rgba(11,31,61,0.1)] sm:p-8"
            >
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-sm font-bold text-[#0B1F3D] md:text-base"
                    >
                      {form.fullNameLabel}
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }))
                      }
                      placeholder={form.fullNamePlaceholder}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all duration-200 focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-bold text-[#0B1F3D] md:text-base"
                    >
                      {form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder={form.emailPlaceholder}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all duration-200 focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-bold text-[#0B1F3D] md:text-base"
                    >
                      {form.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder={form.phonePlaceholder}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all duration-200 focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-destination"
                      className="block text-sm font-bold text-[#0B1F3D] md:text-base"
                    >
                      {form.destinationLabel}
                    </label>
                    <select
                      id="contact-destination"
                      required
                      value={formData.destination}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          destination: e.target.value,
                        }))
                      }
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all duration-200 focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    >
                      <option value="">{form.destinationPlaceholder}</option>
                      {form.destinations.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-bold text-[#0B1F3D] md:text-base"
                  >
                    {form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder={form.messagePlaceholder}
                    className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all duration-200 focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                <label className="flex cursor-pointer items-start gap-2.5 text-xs font-medium text-slate-600 sm:text-sm">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#F26A1B]"
                  />
                  <span>
                    {(form as { agreeLabel?: string }).agreeLabel}{" "}
                    <Link
                      href={(form as { termsHref?: string }).termsHref || "/terms"}
                      className="font-semibold text-[#0B1F3D] underline decoration-[#F26A1B]/50 underline-offset-2 hover:text-[#F26A1B]"
                    >
                      {(form as { termsLabel?: string }).termsLabel}
                    </Link>{" "}
                    &amp;{" "}
                    <Link
                      href={(form as { privacyHref?: string }).privacyHref || "/privacy"}
                      className="font-semibold text-[#0B1F3D] underline decoration-[#F26A1B]/50 underline-offset-2 hover:text-[#F26A1B]"
                    >
                      {(form as { privacyLabel?: string }).privacyLabel}
                    </Link>{" "}
                    {(form as { agreeSuffix?: string }).agreeSuffix}
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F26A1B] px-7 py-3.5 text-base font-bold text-white shadow-[0_10px_24px_rgba(242,106,27,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c45211] hover:shadow-[0_14px_30px_rgba(11,31,61,0.3)]"
                  >
                    <span>{form.submitLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={2.4}
                    />
                  </button>

                  {submitted && (
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 sm:text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{form.successMessage}</span>
                    </p>
                  )}
                </div>
              </div>
            </form>
          </ScrollReveal>

          {/* Right: Contact info card */}
          <ScrollReveal direction="right" delay={100} className="lg:col-span-6">
            <div className="group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl bg-[#0B1F3D] p-7 text-white shadow-[0_20px_48px_rgba(11,31,61,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(11,31,61,0.32)] sm:p-9">
              <Image
                src={officeCard.bgImage}
                alt={officeCard.bgImageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B1F3D]/95 via-[#0B1F3D]/82 to-[#163661]/68"
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F26A1B]">
                  <span className="h-[2px] w-7 bg-[#F26A1B]" />
                  {(officeCard as { eyebrow?: string }).eyebrow || content.badge}
                </span>
                <h3 className="mt-3 text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[40px]">
                  {officeCard.title}
                </h3>
                {(officeCard as { description?: string }).description && (
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-200/85 sm:text-base">
                    {(officeCard as { description?: string }).description}
                  </p>
                )}
              </div>

              <div className="relative z-10 mt-8 flex flex-1 flex-col gap-4">
                {officeCard.items.map((item, idx) => {
                  const Icon = iconMap[item.icon] ?? MapPin;
                  const inner = (
                    <div className="group/item flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#F26A1B]/60 hover:bg-white/[0.1] hover:shadow-[0_14px_30px_rgba(0,0,0,0.16)] sm:p-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F26A1B] text-white shadow-[0_10px_24px_rgba(242,106,27,0.35)] transition-all duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6 group-hover/item:bg-white group-hover/item:text-[#F26A1B] md:h-14 md:w-14">
                        <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-bold text-white sm:text-lg">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-200/85 sm:text-[15px]">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-white/35 transition-all duration-300 group-hover/item:translate-x-1 group-hover/item:text-[#F26A1B]" />
                    </div>
                  );

                  return (
                    <ScrollReveal
                      key={item.title}
                      direction="up"
                      delay={Math.min(idx * 80, 320)}
                    >
                      {item.href ? (
                        <a href={item.href} className="block focus:outline-none">
                          {inner}
                        </a>
                      ) : (
                        <div>{inner}</div>
                      )}
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Full-width USA Map below the Contact Section */}
      {map?.embedUrl && (
        <ScrollReveal direction="up" delay={120}>
          <div className="mb-8 w-full px-5 md:px-12">
            <iframe
              title={map.title}
              src={map.embedUrl}
              className="block h-[60vh] min-h-[380px] w-full border-0 sm:min-h-[460px] lg:h-[75vh]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </ScrollReveal>
      )}
    </section>
  );
}

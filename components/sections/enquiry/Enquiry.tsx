"use client";

import { useState, type ComponentType, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereEnquiryData, SectionProps } from "@/data";

const contactIconMap: Record<
  string,
  ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  phone: Phone,
  mail: Mail,
  "map-pin": MapPin,
};

export default function Enquiry({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereEnquiryData>) {
  const router = useRouter();
  const content = data ?? site.enquiry;
  const { form, preferToTalk, whatHappensNext } = content;

  const initialValues = {
    fullName: "",
    email: "",
    phone: "",
    nationality: "",
    country: form.countries[0] ?? "",
    travelDate: "",
    message: "",
    contactMethod: form.contactMethods[0]?.value ?? "",
    agreed: false,
  };
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!values.agreed) return;
    setSubmitted(true);
    setValues(initialValues);
    router.push("/thank-you");
  };

  return (
    <section
      className={`relative overflow-hidden bg-white py-8 md:py-12 ${className}`}
    >
      <div
        className={`relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left: Form Card (no "I am enquiring about" section) */}
          <ScrollReveal direction="left" className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_20px_54px_rgba(11,31,61,0.08)] transition-all duration-300 hover:border-[#F26A1B]/40 sm:p-8 lg:p-10"
            >
              <div>
                <h2 className="text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0B1F3D] sm:text-[40px]">
                  {content.title}
                </h2>
                {content.subtitle && (
                  <p className="mt-1.5 text-base text-slate-800">
                    {content.subtitle}
                  </p>
                )}
              </div>

              <div className="mt-7 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                      {form.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) =>
                        setValues((p) => ({ ...p, fullName: e.target.value }))
                      }
                      placeholder={form.fullNamePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                      {form.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) =>
                        setValues((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder={form.emailPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                      {form.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) =>
                        setValues((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder={form.phonePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                      {form.nationalityLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={values.nationality}
                      onChange={(e) =>
                        setValues((p) => ({ ...p, nationality: e.target.value }))
                      }
                      placeholder={form.nationalityPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                      {form.countryLabel}
                    </label>
                    <select
                      value={values.country}
                      onChange={(e) =>
                        setValues((p) => ({ ...p, country: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    >
                      <option value="">{form.countryPlaceholder}</option>
                      {form.countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                      {form.travelDateLabel}
                    </label>
                    <input
                      type="text"
                      value={values.travelDate}
                      onChange={(e) =>
                        setValues((p) => ({ ...p, travelDate: e.target.value }))
                      }
                      placeholder={form.travelDatePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                    {form.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) =>
                      setValues((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder={form.messagePlaceholder}
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0B1F3D] md:text-base">
                    {form.contactMethodLabel}
                  </label>
                  <div className="mt-2 grid gap-3 sm:grid-cols-3">
                    {form.contactMethods.map((method) => {
                      const active = values.contactMethod === method.value;
                      return (
                        <button
                          key={method.value}
                          type="button"
                          onClick={() =>
                            setValues((p) => ({
                              ...p,
                              contactMethod: method.value,
                            }))
                          }
                          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-bold transition-all sm:text-sm ${
                            active
                              ? "border-[#F26A1B] bg-[#FFF5EE] text-[#0B1F3D]"
                              : "border-slate-200 bg-white text-slate-600 hover:border-[#F26A1B]/50"
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                              active ? "border-[#F26A1B]" : "border-slate-300"
                            }`}
                          >
                            {active && (
                              <span className="h-2 w-2 rounded-full bg-[#F26A1B]" />
                            )}
                          </span>
                          <span>{method.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs font-medium text-slate-600 sm:text-sm">
                    <input
                      type="checkbox"
                      required
                      checked={values.agreed}
                      onChange={(e) =>
                        setValues((p) => ({ ...p, agreed: e.target.checked }))
                      }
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

                  <button
                    type="submit"
                    className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F26A1B] px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_24px_rgba(242,106,27,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B1F3D]"
                  >
                    <span>{form.submitLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </form>
          </ScrollReveal>

          {/* Right: Prefer to talk? + What happens next */}
          <ScrollReveal
            direction="right"
            delay={100}
            className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
          >
            <div className="relative overflow-hidden rounded-3xl bg-[#0B1F3D] p-6 text-white shadow-[0_20px_48px_rgba(11,31,61,0.22)] transition-all duration-300 hover:-translate-y-0.5 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#F26A1B]/35"
              />

              <h3 className="text-xl font-bold text-white md:text-2xl lg:text-3xl">
                {preferToTalk.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300 md:text-base">
                {preferToTalk.subtitle}
              </p>

              <div className="mt-6 space-y-4">
                {preferToTalk.items.map((item, idx) => {
                  const Icon = contactIconMap[item.icon] ?? Phone;
                  const row = (
                    <div className="group/item flex items-center gap-3.5 rounded-2xl p-1.5 transition-all duration-200 hover:bg-white/[0.06]">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F26A1B] text-white shadow-[0_6px_16px_rgba(242,106,27,0.35)] transition-transform duration-300 group-hover/item:scale-105 md:h-14 md:w-14">
                        <Icon
                          className="h-5 w-5 md:h-7 md:w-7"
                          strokeWidth={2.1}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-base font-bold text-white transition-colors group-hover/item:text-[#F26A1B]">
                          {item.title}
                        </p>
                        <p className="truncate text-sm text-slate-300">
                          {item.subtitle}
                        </p>
                      </div>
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
                          {row}
                        </a>
                      ) : (
                        <div>{row}</div>
                      )}
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_38px_rgba(11,31,61,0.06)] transition-all duration-300 hover:border-[#F26A1B]/40 sm:p-7">
              <h3 className="text-xl font-bold text-[#0B1F3D] md:text-2xl lg:text-3xl">
                {whatHappensNext.title}
              </h3>

              <div className="relative mt-5 space-y-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-3.5 top-4 w-[1.5px] border-l border-dashed border-slate-300"
                />

                {whatHappensNext.steps.map((step, idx) => (
                  <ScrollReveal
                    key={step.step}
                    direction="up"
                    delay={Math.min(idx * 90, 360)}
                  >
                    <div className="group/step relative flex items-start gap-4">
                      <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B1F3D] text-sm font-extrabold text-white transition-colors duration-200 group-hover/step:bg-[#F26A1B] md:h-10 md:w-10 md:text-lg">
                        {step.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-bold text-[#0B1F3D]">
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-sm text-slate-500">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
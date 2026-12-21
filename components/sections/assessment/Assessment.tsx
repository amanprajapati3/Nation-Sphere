"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";
import { site } from "@/data";
import type { NationsphereAssessmentData, SectionProps } from "@/data";

interface AssessmentState {
  country: string;
  visaType: string;
  timeline: string;
  purpose: string;
  nationality: string;
  age: string;
  education: string;
  experience: string;
  funds: string;
  docs: Record<string, boolean>;
}

export default function Assessment({
  data,
  className = "",
  contentClassName = "",
}: SectionProps<NationsphereAssessmentData>) {
  const content = data ?? site.assessment;
  const steps = content.steps;
  const rules = content.scoringRules;

  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState<AssessmentState>(() => ({
    ...content.initialValues,
    docs: {},
  }));

  const scores = useMemo(() => {
    const countryObj =
      content.destinationStep.countries.find((c) => c.value === form.country) ??
      content.destinationStep.countries[0];
    const visaObj =
      content.destinationStep.visaTypes.find((v) => v.value === form.visaType) ??
      content.destinationStep.visaTypes[0];
    const timelineObj =
      content.destinationStep.timelines.find((t) => t.value === form.timeline) ??
      content.destinationStep.timelines[0];

    const eduObj = content.profileStep.educationOptions.find(
      (e) => e.value === form.education
    );
    const expObj = content.profileStep.experienceOptions.find(
      (e) => e.value === form.experience
    );
    const fundsObj = content.profileStep.fundsOptions.find(
      (f) => f.value === form.funds
    );

    const parsedAge = Number(form.age);
    const ageScore =
      !form.age || Number.isNaN(parsedAge)
        ? rules.ageMissingScore
        : parsedAge >= rules.agePrimeMin && parsedAge <= rules.agePrimeMax
          ? rules.agePrimeScore
          : parsedAge >= rules.ageStandardMin &&
              parsedAge <= rules.ageStandardMax
            ? rules.ageStandardScore
            : rules.ageFallbackScore;

    const nationalityBonus =
      form.nationality.trim().length >= rules.nationalityMinLength
        ? rules.nationalityBonus
        : 0;
    const purposeBonus =
      form.purpose.trim().length >= rules.purposeMinLength
        ? rules.purposeBonus
        : 0;

    const eduScore = eduObj?.points ?? rules.defaultEducationPoints;
    const expScore = expObj?.points ?? rules.defaultExperiencePoints;
    const profileStrength = Math.min(
      rules.overallWeights.maxScore,
      Math.round(
        eduScore * rules.profileWeights.education +
          expScore * rules.profileWeights.experience +
          ageScore * rules.profileWeights.age +
          (countryObj
            ? (countryObj.baseScore - rules.profileWeights.countryBaseline) *
              rules.profileWeights.countryFactor
            : 0) +
          nationalityBonus +
          purposeBonus
      )
    );

    const fundsBase = fundsObj?.points ?? rules.defaultFundsPoints;
    const financialProof = Math.min(
      rules.overallWeights.maxScore,
      Math.round(
        fundsBase * rules.financialWeights.funds +
          (visaObj?.bonus ?? 0) * rules.financialWeights.visaBonusFactor +
          (timelineObj?.bonus ?? 0) * rules.financialWeights.timelineBonusFactor
      )
    );

    const checklist = content.documentsStep.checklist;
    const totalWeight =
      checklist.reduce(
        (sum, item) => sum + (item.weight ?? rules.defaultChecklistWeight),
        0
      ) || rules.fallbackChecklistTotalWeight;
    const earnedWeight = checklist.reduce(
      (sum, item) =>
        sum +
        (form.docs[item.id]
          ? item.weight ?? rules.defaultChecklistWeight
          : 0),
      0
    );
    const documentsReady = Math.min(
      rules.overallWeights.maxScore,
      Math.round((earnedWeight / totalWeight) * rules.overallWeights.maxScore)
    );

    const stepCompletionBoost =
      currentStep >= rules.overallWeights.minStepForBoost
        ? rules.overallWeights.fundsStepBoost
        : 0;
    const overall = Math.min(
      rules.overallWeights.maxScore,
      Math.max(
        rules.overallWeights.minScore,
        Math.round(
          profileStrength * rules.overallWeights.profile +
            financialProof * rules.overallWeights.financial +
            documentsReady * rules.overallWeights.documents +
            (form.funds ? stepCompletionBoost : 0)
        )
      )
    );

    const statusLabel =
      overall >= rules.eligibleThreshold
        ? content.scorePanel.thresholds.eligible
        : overall >= rules.borderlineThreshold
          ? content.scorePanel.thresholds.borderline
          : content.scorePanel.thresholds.low;

    const summaryText = content.resultStep.summaryTemplate
      .replace("{profile}", String(profileStrength))
      .replace("{financial}", String(financialProof))
      .replace("{documents}", String(documentsReady));

    return {
      overall,
      profileStrength,
      financialProof,
      documentsReady,
      statusLabel,
      summaryText,
      countryLabel: countryObj?.label ?? rules.defaultCountryLabel,
      visaLabel: visaObj?.label ?? rules.defaultVisaLabel,
    };
  }, [content, currentStep, form, rules]);

  const { radius, viewBox, trackPath, strokeWidth } = content.scorePanel.gauge;
  const circumference = Math.PI * radius;
  const dashOffset = circumference - (scores.overall / 100) * circumference;

  const canGoNext = currentStep < steps.length - 1;
  const canGoBack = currentStep > 0;
  const [warning, setWarning] = useState("");

  const isStepComplete = (step: number) => {
    if (step === 0) {
      return Boolean(form.country && form.visaType && form.timeline && form.purpose.trim());
    }
    if (step === 1) {
      return Boolean(
        form.nationality.trim() &&
          form.age &&
          form.education &&
          form.experience &&
          form.funds
      );
    }
    if (step === 2) {
      const checklist = content.documentsStep.checklist;
      return checklist.every((item) => form.docs[item.id]);
    }
    return true;
  };

  const showWarning = (message: string) => {
    setWarning(message);
    window.setTimeout(() => setWarning(""), 3500);
  };

  const handleStepClick = (index: number) => {
    if (index === currentStep) return;
    if (!isStepComplete(currentStep)) {
      showWarning(content.navigation.stepLockedWarning);
      return;
    }
    if (index > currentStep) {
      for (let step = currentStep; step < index; step += 1) {
        if (!isStepComplete(step)) {
          showWarning(content.navigation.stepLockedWarning);
          return;
        }
      }
    }
    setWarning("");
    setCurrentStep(index);
  };

  const handleNext = () => {
    if (!canGoNext) return;
    if (!isStepComplete(currentStep)) {
      showWarning(content.navigation.incompleteWarning);
      return;
    }
    setWarning("");
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (canGoBack) {
      setWarning("");
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setForm({ ...content.initialValues, docs: {} });
    setWarning("");
    setCurrentStep(0);
  };

  const toggleDoc = (id: string) => {
    setForm((prev) => ({
      ...prev,
      docs: { ...prev.docs, [id]: !prev.docs[id] },
    }));
  };

  const metricBars = [
    {
      label: content.scorePanel.metrics.profileLabel,
      value: scores.profileStrength,
    },
    {
      label: content.scorePanel.metrics.financialLabel,
      value: scores.financialProof,
    },
    {
      label: content.scorePanel.metrics.documentsLabel,
      value: scores.documentsReady,
    },
  ];

  return (
    <section
      className={`relative overflow-hidden bg-[#F4F7FA] py-8 md:py-12 ${className}`}
    >
      <div
        className={`relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8 ${contentClassName}`}
      >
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

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-9">
          <ScrollReveal direction="left" className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_48px_rgba(11,31,61,0.07)] transition-all duration-300 hover:border-[#F26A1B]/40 sm:p-8 lg:p-9">
              <div>
                <div className="relative grid grid-cols-4 gap-2">
                  {steps.map((step, index) => {
                    const isCompleted = index < currentStep;
                    const isActive = index === currentStep;

                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => handleStepClick(index)}
                        className="group relative flex cursor-pointer flex-col items-center text-center focus:outline-none"
                      >
                        {index < steps.length - 1 && (
                          <span
                            aria-hidden="true"
                            className={`absolute left-1/2 top-5 hidden h-[2px] w-full transition-colors duration-300 sm:block ${
                              index < currentStep
                                ? "bg-[#0B1F3D]"
                                : "bg-slate-200"
                            }`}
                          />
                        )}

                        <span
                          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-base font-bold transition-all duration-300 ${
                            isActive
                              ? "scale-105 bg-[#F26A1B] text-white ring-4 ring-[#F26A1B]/20 shadow-[0_8px_20px_rgba(242,106,27,0.35)]"
                              : isCompleted
                                ? "bg-[#0B1F3D] text-white group-hover:bg-[#F26A1B]"
                                : "border border-slate-200 bg-slate-100 text-slate-500 group-hover:border-[#F26A1B]/50 group-hover:text-[#0B1F3D]"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-4 w-4" strokeWidth={2.6} />
                          ) : (
                            index + 1
                          )}
                        </span>

                        <span
                          className={`mt-2 text-[14px] font-semibold transition-colors sm:text-base ${
                            isActive
                              ? "font-bold text-[#0B1F3D]"
                              : "text-slate-500 group-hover:text-[#0B1F3D]"
                          }`}
                        >
                          {step.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8">
                  {currentStep === 0 && (
                    <div className="space-y-5">
                      <h3 className="text-xl md:text-2xl font-bold text-[#0B1F3D]">
                        {content.destinationStep.heading}
                      </h3>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.destinationStep.countryLabel}
                          </label>
                          <select
                            value={form.country}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                country: e.target.value,
                              }))
                            }
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          >
                            {content.destinationStep.countries.map((c) => (
                              <option key={c.value} value={c.value}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.destinationStep.visaLabel}
                          </label>
                          <select
                            value={form.visaType}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                visaType: e.target.value,
                              }))
                            }
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          >
                            {content.destinationStep.visaTypes.map((v) => (
                              <option key={v.value} value={v.value}>
                                {v.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.destinationStep.timelineLabel}
                          </label>
                          <select
                            value={form.timeline}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                timeline: e.target.value,
                              }))
                            }
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          >
                            {content.destinationStep.timelines.map((t) => (
                              <option key={t.value} value={t.value}>
                                {t.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.destinationStep.purposeLabel}
                          </label>
                          <input
                            type="text"
                            value={form.purpose}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                purpose: e.target.value,
                              }))
                            }
                            placeholder={content.destinationStep.purposePlaceholder}
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="space-y-5">
                      <h3 className="text-xl font-extrabold text-[#0B1F3D]">
                        {content.profileStep.heading}
                      </h3>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.profileStep.nationalityLabel}
                          </label>
                          <input
                            type="text"
                            value={form.nationality}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                nationality: e.target.value,
                              }))
                            }
                            placeholder={content.profileStep.nationalityPlaceholder}
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          />
                        </div>

                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.profileStep.ageLabel}
                          </label>
                          <input
                            type="number"
                            min={content.profileStep.ageMin}
                            max={content.profileStep.ageMax}
                            value={form.age}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                age: e.target.value,
                              }))
                            }
                            placeholder={content.profileStep.agePlaceholder}
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] placeholder:text-slate-400 transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          />
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.profileStep.educationLabel}
                          </label>
                          <select
                            value={form.education}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                education: e.target.value,
                              }))
                            }
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          >
                            {content.profileStep.educationOptions.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                            {content.profileStep.experienceLabel}
                          </label>
                          <select
                            value={form.experience}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                experience: e.target.value,
                              }))
                            }
                            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                          >
                            {content.profileStep.experienceOptions.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm md:text-base font-bold text-[#0B1F3D]">
                          {content.profileStep.fundsLabel}
                        </label>
                        <select
                          value={form.funds}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              funds: e.target.value,
                            }))
                          }
                          className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm text-[#0B1F3D] transition-all focus:border-[#F26A1B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20"
                        >
                          <option value="">
                            {content.profileStep.fundsPlaceholder}
                          </option>
                          {content.profileStep.fundsOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-extrabold text-[#0B1F3D]">
                        {content.documentsStep.heading}
                      </h3>

                      <div className="space-y-3">
                        {content.documentsStep.checklist.map((item, idx) => {
                          const checked = Boolean(form.docs[item.id]);
                          return (
                            <ScrollReveal
                              key={item.id}
                              direction="up"
                              delay={Math.min(idx * 70, 350)}
                            >
                              <button
                                type="button"
                                onClick={() => toggleDoc(item.id)}
                                className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                                  checked
                                    ? "border-[#F26A1B] bg-[#FFF6F0] shadow-xs"
                                    : "border-slate-200 bg-[#F4F7FA] hover:border-[#F26A1B]/50 hover:bg-white"
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                    checked
                                      ? "border-[#F26A1B] bg-[#F26A1B] text-white"
                                      : "border-slate-300 bg-white"
                                  }`}
                                >
                                  {checked && (
                                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                  )}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-bold text-[#0B1F3D]">
                                    {item.title}
                                  </p>
                                  <p className="mt-0.5 text-xs text-slate-600">
                                    {item.description}
                                  </p>
                                </div>
                              </button>
                            </ScrollReveal>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-5">
                      <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-[#F4F7FA] p-5">
                        {scores.overall >= rules.borderlineThreshold ? (
                          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#F26A1B]" />
                        ) : (
                          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
                        )}
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#F26A1B]">
                            {scores.statusLabel}
                          </p>
                          <h3 className="mt-1 text-xl font-extrabold text-[#0B1F3D]">
                            {scores.countryLabel} {content.resultStep.titleSeparator}{" "}
                            {scores.visaLabel}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {scores.summaryText}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={content.resultStep.ctaHref}
                          onClick={handleReset}
                          className="inline-flex items-center gap-2 rounded-full bg-[#F26A1B] px-6 py-3 text-base font-bold text-white shadow-[0_10px_24px_rgba(242,106,27,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#0B1F3D]"
                        >
                          <span>{content.resultStep.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-base font-bold text-[#0B1F3D] transition-colors hover:border-[#0B1F3D] hover:bg-slate-50"
                        >
                          <RotateCcw className="h-4 w-4" />
                          <span>{content.resultStep.restartLabel}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {warning && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <span>{warning}</span>
                </div>
              )}

              <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={!canGoBack}
                  className="inline-flex items-center cursor-pointer gap-1.5 rounded-full border-2 border-[#0B1F3D] px-6 py-2.5 text-base font-bold text-[#0B1F3D] transition-all duration-200 hover:bg-[#0B1F3D] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{content.navigation.backLabel}</span>
                </button>

                {canGoNext && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 cursor-pointer rounded-full bg-[#F26A1B] px-7 py-3 text-base font-bold text-white shadow-[0_10px_24px_rgba(242,106,27,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B1F3D]"
                  >
                    <span>{content.navigation.continueLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#0B1F3D] p-7 text-white shadow-[0_24px_56px_rgba(11,31,61,0.28)] sm:p-9">
              <p className="text-center text-xl md:text-2xl lg:text-3xl font-semibold text-slate-100">
                {content.scorePanel.title}
              </p>

              <div className="relative mx-auto my-6 flex w-full max-w-[260px] flex-col items-center">
                <svg
                  viewBox={viewBox}
                  className="h-auto w-full overflow-visible"
                >
                  <path
                    d={trackPath}
                    fill="none"
                    stroke="#1E3557"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                  />
                  <path
                    d={trackPath}
                    fill="none"
                    stroke="#F26A1B"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-[stroke-dashoffset] duration-700 ease-out"
                  />
                </svg>

                <div className="-mt-14 text-center">
                  <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {scores.overall}
                    {content.scorePanel.unit}
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#F26A1B] sm:text-sm">
                    {scores.statusLabel}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                {metricBars.map((metric, idx) => (
                  <ScrollReveal
                    key={metric.label}
                    direction="up"
                    delay={idx * 90}
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between text-base font-semibold">
                        <span className="text-slate-200">{metric.label}</span>
                        <span className="font-bold text-white">
                          {metric.value}
                          {content.scorePanel.unit}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full bg-[#F26A1B] transition-all duration-700 ease-out"
                          style={{ width: `${metric.value}%` }}
                        />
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
"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
import { buildInquiryMailto, submitInquiryToFormSubmit } from "@/lib/formsubmit";
import { inquiryTypes, type InquiryType } from "@/lib/i18n";
import { validateInquiry, type FieldErrors } from "@/lib/validation";

type FormState = {
  fullName: string;
  companyName: string;
  businessEmail: string;
  inquiryType: "" | InquiryType;
  catalogUrl: string;
  message: string;
  companyFax: string;
};

const initialForm: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  inquiryType: "",
  catalogUrl: "",
  message: "",
  companyFax: "",
};

function createLocalReference(): string {
  const token = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `NRP-${token}`;
}

type InquirySectionProps = {
  selectedInquiryType?: InquiryType | "";
};

export function InquirySection({ selectedInquiryType = "" }: InquirySectionProps) {
  const { t, locale } = useLanguage();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [reference, setReference] = useState("");
  const [formError, setFormError] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const [copied, setCopied] = useState(false);
  const [reviewRequested, setReviewRequested] = useState(false);

  const errorCopy = useMemo(() => t.inquiry.errors, [t]);

  useEffect(() => {
    if (selectedInquiryType) {
      setForm((current) => ({ ...current, inquiryType: selectedInquiryType }));
    }
  }, [selectedInquiryType]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function localizeErrors(fieldErrors: FieldErrors): FieldErrors {
    const next: FieldErrors = {};
    (Object.keys(fieldErrors) as (keyof FieldErrors)[]).forEach((key) => {
      next[key] = errorCopy[key];
    });
    return next;
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const result = validateInquiry(form);
    if (!result.ok) {
      setErrors(localizeErrors(result.errors));
      setStatus("error");
      return;
    }

    setErrors({});
    setFormError("");
    setMailtoHref("");
    setStatus("submitting");

    if (form.companyFax.trim()) {
      setReference(createLocalReference());
      setStatus("success");
      setForm(initialForm);
      setReviewRequested(false);
      return;
    }

    const payload = reviewRequested
      ? {
          ...result.data,
          message: `${result.data.message}\n\n${t.inquiry.review.submissionNote}`,
        }
      : result.data;

    const submission = await submitInquiryToFormSubmit(
      payload,
      locale,
      form.companyFax,
    );

    if (!submission.ok) {
      setMailtoHref(buildInquiryMailto(payload, locale));
      setFormError(t.inquiry.deliveryError);
      setStatus("error");
      return;
    }

    setReference(createLocalReference());
    setStatus("success");
    setForm(initialForm);
    setReviewRequested(false);
  }

  function handleRequestReview() {
    setReviewRequested(true);
    setForm((current) =>
      current.message.trim()
        ? current
        : { ...current, message: t.inquiry.review.prefill },
    );
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = document.getElementById("inquiry-form");
    target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.setTimeout(
      () => document.getElementById("reviewRequested")?.focus({ preventScroll: true }),
      reduceMotion ? 0 : 600,
    );
  }

  const inputBase =
    "mt-2 block min-h-12 w-full min-w-0 max-w-full rounded-sm border bg-[#F5F2EB]/60 px-3.5 py-3 text-[16px] sm:py-2.5 sm:text-[14.5px] text-[#121518] placeholder:text-[#5A6066]/65 nrp-input transition-[border-color,background-color,box-shadow] duration-200 focus:border-[#B87D3B] focus:bg-[#FAF8F3] focus:outline-none";

  return (
    <section
      id="contact"
      className="bg-[#F5F2EB] pb-10 pt-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="nrp-editorial-label">
              {t.inquiry.index}
            </p>
            <h2 className="mt-4 font-display text-[1.85rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#121518] sm:text-[2.5rem]">
              {t.inquiry.title}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#5A6066]">
              {t.inquiry.intro}
            </p>
          </Reveal>
        </div>

        {/* Free resource: catalog readiness & MAP protection review */}
        <Reveal delay={80} className="mt-8 sm:mt-12">
          <div
            id="catalog-review"
            className="grid grid-cols-1 gap-6 rounded-lg border border-[#B87D3B]/40 bg-[#FAF8F3] p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            <div className="min-w-0 lg:col-span-7">
              <p className="flex items-center gap-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#8C5B24]">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#B87D3B]" />
                {t.inquiry.review.label}
              </p>
              <h3 className="mt-4 font-display text-[1.4rem] font-bold leading-[1.2] tracking-[-0.03em] text-[#121518] sm:text-[1.75rem]">
                {t.inquiry.review.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#5A6066]">
                {t.inquiry.review.body}
              </p>
              <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button
                  type="button"
                  onClick={handleRequestReview}
                  aria-pressed={reviewRequested}
                  className="nrp-btn group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-md bg-[#111917] px-6 py-3.5 text-center text-[14px] font-semibold text-[#F5F2EB] hover:bg-[#1B2B26] sm:w-auto"
                >
                  <span>{reviewRequested ? t.inquiry.review.selected : t.inquiry.review.cta}</span>
                  <span
                    aria-hidden="true"
                    className="text-[#D49B54] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    ↓
                  </span>
                </button>
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-[#5A6066]">
                {t.inquiry.review.note}
              </p>
            </div>

            <div className="min-w-0 border-t border-[#121518]/10 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#B87D3B] sm:tracking-[0.2em]">
                {t.inquiry.review.includesHeading}
              </p>
              <ul className="mt-2 divide-y divide-[#121518]/10">
                {t.inquiry.review.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3 text-[13.5px] leading-[1.6] text-[#121518]/90"
                  >
                    <span aria-hidden="true" className="mt-[10px] h-px w-3 shrink-0 bg-[#B87D3B]" />
                    <span className="min-w-0 flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div
          className="mt-4 grid grid-cols-1 gap-4 sm:mt-6 lg:grid-cols-12">
            {/* Left 5 cols: Dark Editorial Correspondence Dossier */}
            <Reveal delay={120} className="lg:col-span-5">
            <aside className="nrp-card nrp-card-dark group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-[#16231F] bg-[#16231F] p-5 text-[#F5F2EB] sm:p-8 lg:p-10">
              <div aria-hidden="true" className="nrp-panel-glow" />
              <div className="relative">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#D49B54]">
                  {t.inquiry.dossierHeading}
                </p>

                <dl className="mt-6 divide-y divide-[#F5F2EB]/12 border-y border-[#F5F2EB]/12">
                  <div className="py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BA6A1]">
                      {t.inquiry.partnerLabel}
                    </dt>
                    <dd className="mt-1.5 font-display font-bold tracking-[-0.03em] text-[1.25rem] text-[#F5F2EB]">
                      {siteConfig.commercialTeam.name}
                    </dd>
                    <dd className="text-[13px] text-[#D49B54]">
                      {siteConfig.commercialTeam.title[locale]}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BA6A1]">
                      {t.inquiry.operationsLabel}
                    </dt>
                    <dd className="mt-1.5 text-[14px] leading-relaxed text-[#F5F2EB]/90">
                      {siteConfig.location[locale]}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BA6A1]">
                      {t.inquiry.emailLabel}
                    </dt>
                    <dd className="mt-1.5 flex min-w-0 flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="max-w-full text-[13px] font-medium [overflow-wrap:anywhere] sm:text-[14px] text-[#F5F2EB] underline decoration-[#D49B54]/60 underline-offset-4 transition-colors hover:text-[#D49B54]"
                      >
                        {siteConfig.contactEmail}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="nrp-btn nrp-btn-small inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm border border-[#F5F2EB]/20 px-3 py-2 sm:min-h-0 sm:px-2.5 sm:py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F2EB]/80 hover:border-[#D49B54] hover:text-[#D49B54]"
                      >
                        {copied ? t.inquiry.copiedEmail : t.inquiry.copyEmail}
                      </button>
                    </dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[#D49B54]">
                    {t.inquiry.checklistHeading}
                  </p>
                  <ul className="mt-3.5 space-y-2.5 text-[13.5px] leading-[1.6] text-[#9BA6A1]">
                    {t.inquiry.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-[10px] h-px w-3 shrink-0 bg-[#D49B54]" />
                        <span className="min-w-0 flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="relative mt-8 border-t border-[#F5F2EB]/10 pt-5 text-[12px] leading-relaxed text-[#9BA6A1]">
                {t.inquiry.privacyNote}
              </p>
            </aside>
            </Reveal>

            {/* Right 7 cols: Architectural Form */}
            <Reveal delay={240} className="lg:col-span-7">
            <div className="nrp-card nrp-form-card group h-full rounded-lg border border-[#121518]/14 bg-[#FAF8F3] p-5 shadow-[0_24px_60px_rgba(17,25,23,0.08)] sm:p-8 lg:p-10">
              {status === "success" ? (
                <div role="status" className="nrp-success flex h-full flex-col items-start justify-center py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#B87D3B]/40 bg-[#111917]">
                    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                      <path
                        d="M5 12.5L9.5 17L19 7.5"
                        stroke="#D49B54"
                        strokeWidth="1.8"
                        strokeLinecap="square"
                        className="nrp-check-draw"
                      />
                    </svg>
                  </div>

                  <h3 className="mt-6 font-display text-[1.75rem] font-bold tracking-[-0.03em] text-[#121518]">
                    {t.inquiry.successTitle}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-[#5A6066]">
                    {t.inquiry.successBody}
                  </p>

                  {reference && (
                    <p className="mt-5 inline-flex max-w-full flex-wrap items-center gap-2 border border-[#121518]/12 bg-[#F5F2EB] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#121518]">
                      <span className="text-[#B87D3B]">{t.inquiry.referenceLabel}:</span>
                      <span>{reference}</span>
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setReference("");
                    }}
                    className="mt-8 cursor-pointer border-b border-[#121518]/35 pb-1 text-[13.5px] font-medium text-[#121518] transition-colors hover:border-[#B87D3B] hover:text-[#8C5B24]"
                  >
                    {t.inquiry.sendAnother}
                  </button>
                </div>
              ) : (
                <form id="inquiry-form" onSubmit={onSubmit} noValidate className="nrp-form-in min-w-0 scroll-mt-28 space-y-5">
                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="companyFax">Company Fax</label>
                    <input
                      id="companyFax"
                      name="companyFax"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyFax}
                      onChange={(e) => update("companyFax", e.target.value)}
                    />
                  </div>

                  {status === "error" && Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="rounded-sm border border-[#9E3B2E]/35 bg-[#9E3B2E]/6 px-4 py-3 text-[13px] text-[#7D2B20]"
                    >
                      {t.inquiry.errorBanner}
                    </div>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-sm border border-[#B87D3B]/45 bg-[#B87D3B]/10 p-4 text-[13.5px] text-[#121518]"
                    >
                      <p>{formError}</p>
                      {mailtoHref && (
                        <a
                          href={mailtoHref}
                          className="mt-3 inline-flex items-center gap-2 font-medium text-[#8C5B24] underline underline-offset-4"
                        >
                          <span>{t.inquiry.openMailto}</span>
                          <span aria-hidden="true">→</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="fullName"
                        className="block font-sans text-[12px] font-semibold uppercase leading-relaxed tracking-[0.06em] text-[#121518]/80"
                      >
                        {t.inquiry.fields.fullName} *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => update("fullName", e.target.value)}
                        placeholder={t.inquiry.fields.fullNamePlaceholder}
                        className={`${inputBase} ${
                          errors.fullName ? "border-[#9E3B2E]" : "border-[#121518]/18"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] text-[#9E3B2E]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="companyName"
                        className="block font-sans text-[12px] font-semibold uppercase leading-relaxed tracking-[0.06em] text-[#121518]/80"
                      >
                        {t.inquiry.fields.companyName} *
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={form.companyName}
                        onChange={(e) => update("companyName", e.target.value)}
                        placeholder={t.inquiry.fields.companyNamePlaceholder}
                        className={`${inputBase} ${
                          errors.companyName ? "border-[#9E3B2E]" : "border-[#121518]/18"
                        }`}
                      />
                      {errors.companyName && (
                        <p className="mt-1.5 text-[12px] text-[#9E3B2E]">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="businessEmail"
                        className="block font-sans text-[12px] font-semibold uppercase leading-relaxed tracking-[0.06em] text-[#121518]/80"
                      >
                        {t.inquiry.fields.businessEmail} *
                      </label>
                      <input
                        id="businessEmail"
                        name="businessEmail"
                        type="email"
                        required
                        value={form.businessEmail}
                        onChange={(e) => update("businessEmail", e.target.value)}
                        placeholder={t.inquiry.fields.businessEmailPlaceholder}
                        className={`${inputBase} ${
                          errors.businessEmail ? "border-[#9E3B2E]" : "border-[#121518]/18"
                        }`}
                      />
                      {errors.businessEmail && (
                        <p className="mt-1.5 text-[12px] text-[#9E3B2E]">
                          {errors.businessEmail}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="inquiryType"
                        className="block font-sans text-[12px] font-semibold uppercase leading-relaxed tracking-[0.06em] text-[#121518]/80"
                      >
                        {t.inquiry.fields.inquiryType} *
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        required
                        value={form.inquiryType}
                        onChange={(e) =>
                          update("inquiryType", e.target.value as "" | InquiryType)
                        }
                        className={`${inputBase} ${
                          errors.inquiryType ? "border-[#9E3B2E]" : "border-[#121518]/18"
                        }`}
                      >
                        <option value="">{t.inquiry.fields.inquiryTypePlaceholder}</option>
                        {inquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {t.inquiry.inquiryTypeLabels[type]}
                          </option>
                        ))}
                      </select>
                      {errors.inquiryType && (
                        <p className="mt-1.5 text-[12px] text-[#9E3B2E]">
                          {errors.inquiryType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="catalogUrl"
                      className="block font-sans text-[12px] font-semibold uppercase leading-relaxed tracking-[0.06em] text-[#121518]/80"
                    >
                      {t.inquiry.fields.catalogUrl}
                    </label>
                    <input
                      id="catalogUrl"
                      name="catalogUrl"
                      type="url"
                      value={form.catalogUrl}
                      onChange={(e) => update("catalogUrl", e.target.value)}
                      placeholder={t.inquiry.fields.catalogUrlPlaceholder}
                      className={`${inputBase} ${
                        errors.catalogUrl ? "border-[#9E3B2E]" : "border-[#121518]/18"
                      }`}
                    />
                    {errors.catalogUrl && (
                      <p className="mt-1.5 text-[12px] text-[#9E3B2E]">
                        {errors.catalogUrl}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-sans text-[12px] font-semibold uppercase leading-relaxed tracking-[0.06em] text-[#121518]/80"
                    >
                      {t.inquiry.fields.message} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder={t.inquiry.fields.messagePlaceholder}
                      className={`${inputBase} resize-y ${
                        errors.message ? "border-[#9E3B2E]" : "border-[#121518]/18"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[12px] text-[#9E3B2E]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <label
                    htmlFor="reviewRequested"
                    className={`flex min-w-0 cursor-pointer items-start gap-3 rounded-sm border px-4 py-3.5 transition-colors ${
                      reviewRequested
                        ? "border-[#B87D3B] bg-[#B87D3B]/8"
                        : "border-[#121518]/14 bg-[#F5F2EB]/60 hover:border-[#B87D3B]/60"
                    }`}
                  >
                    <input
                      id="reviewRequested"
                      name="reviewRequested"
                      type="checkbox"
                      checked={reviewRequested}
                      onChange={(e) => setReviewRequested(e.target.checked)}
                      className="mt-[3px] h-[18px] w-[18px] shrink-0 cursor-pointer rounded-[2px] accent-[#B87D3B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B87D3B]"
                    />
                    <span className="min-w-0 flex-1 text-[13.5px] leading-[1.6] text-[#121518]/90">
                      {t.inquiry.review.checkbox}
                    </span>
                  </label>

                  <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="nrp-btn group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-md text-center sm:w-auto bg-[#111917] px-6 py-3.5 text-[14px] font-semibold text-[#F5F2EB] hover:bg-[#1B2B26] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      <span>
                        {status === "submitting"
                          ? t.inquiry.submitting
                          : t.inquiry.submit}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[#D49B54] transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </button>

                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="max-w-full py-2 text-center font-sans text-[12px] leading-relaxed [overflow-wrap:anywhere] text-[#5A6066] sm:py-0 sm:text-left underline decoration-[#B87D3B]/50 underline-offset-4 transition-colors hover:text-[#121518]"
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </div>
                </form>
              )}
            </div>
            </Reveal>
        </div>
      </div>
    </section>
  );
}

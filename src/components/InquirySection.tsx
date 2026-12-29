"use client";

import { FormEvent, useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/components/LanguageProvider";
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

export function InquirySection() {
  const { t, locale } = useLanguage();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [reference, setReference] = useState("");
  const [formError, setFormError] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  const errorCopy = useMemo(() => t.inquiry.errors, [t]);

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
      return;
    }

    const submission = await submitInquiryToFormSubmit(
      result.data,
      locale,
      form.companyFax,
    );

    if (!submission.ok) {
      setFormError(
        submission.reason === "network" ? errorCopy.network : errorCopy.generic,
      );
      setMailtoHref(buildInquiryMailto(result.data, locale));
      setStatus("error");
      return;
    }

    setReference(createLocalReference());
    setStatus("success");
    setForm(initialForm);
  }

  return (
    <section id="contact" className="section-anchor bg-surface py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
          {t.inquiry.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.035em] text-navy sm:text-4xl">
          {t.inquiry.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate">{t.inquiry.intro}</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_16px_40px_rgba(15,30,54,0.05)] sm:p-8">
            {status === "success" ? (
              <div className="py-6" role="status" aria-live="polite">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path
                      d="M5 11.5 9 15.5 17 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-navy">
                  {t.inquiry.successTitle}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-6 text-slate">
                  {t.inquiry.successBody}
                </p>
                <p className="mt-4 text-sm text-muted">
                  {t.inquiry.successRef}:{" "}
                  <span className="font-semibold text-navy">{reference}</span>
                </p>
                <button
                  type="button"
                  className="btn-secondary mt-6 h-11 px-4 text-sm"
                  onClick={() => {
                    setStatus("idle");
                    setReference("");
                    setMailtoHref("");
                  }}
                >
                  {t.inquiry.successAgain}
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-navy">
                  {t.inquiry.formTitle}
                </h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field
                    id="fullName"
                    label={t.inquiry.fullName}
                    requiredLabel={t.inquiry.required}
                    value={form.fullName}
                    error={errors.fullName}
                    onChange={(value) => update("fullName", value)}
                    autoComplete="name"
                  />
                  <Field
                    id="companyName"
                    label={t.inquiry.companyName}
                    requiredLabel={t.inquiry.required}
                    value={form.companyName}
                    error={errors.companyName}
                    onChange={(value) => update("companyName", value)}
                    autoComplete="organization"
                  />
                  <Field
                    id="businessEmail"
                    label={t.inquiry.businessEmail}
                    requiredLabel={t.inquiry.required}
                    type="email"
                    value={form.businessEmail}
                    error={errors.businessEmail}
                    onChange={(value) => update("businessEmail", value)}
                    autoComplete="email"
                  />
                  <div>
                    <label htmlFor="inquiryType" className="mb-1.5 block text-sm font-medium text-navy">
                      {t.inquiry.inquiryType}
                      <span className="ml-1 text-accent">*</span>
                    </label>
                    <select
                      id="inquiryType"
                      className={`field ${errors.inquiryType ? "field-error" : ""}`}
                      value={form.inquiryType}
                      onChange={(event) =>
                        update("inquiryType", event.target.value as FormState["inquiryType"])
                      }
                    >
                      <option value="">{t.inquiry.inquiryTypePlaceholder}</option>
                      {inquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {t.inquiry.inquiryTypes[type]}
                        </option>
                      ))}
                    </select>
                    {errors.inquiryType ? (
                      <p className="mt-1.5 text-sm text-red-700">{errors.inquiryType}</p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <Field
                      id="catalogUrl"
                      label={t.inquiry.catalogUrl}
                      optionalLabel={t.inquiry.catalogUrlOptional}
                      value={form.catalogUrl}
                      error={errors.catalogUrl}
                      onChange={(value) => update("catalogUrl", value)}
                      autoComplete="url"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
                      {t.inquiry.message}
                      <span className="ml-1 text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className={`field resize-y ${errors.message ? "field-error" : ""}`}
                      value={form.message}
                      onChange={(event) => update("message", event.target.value)}
                    />
                    <p className="mt-1.5 text-xs leading-5 text-muted">{t.inquiry.messageHint}</p>
                    {errors.message ? (
                      <p className="mt-1.5 text-sm text-red-700">{errors.message}</p>
                    ) : null}
                  </div>
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyFax">Fax</label>
                  <input
                    id="companyFax"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.companyFax}
                    onChange={(event) => update("companyFax", event.target.value)}
                  />
                </div>

                {formError ? (
                  <div className="mt-4" role="alert">
                    <p className="text-sm text-red-700">{formError}</p>
                    {mailtoHref ? (
                      <p className="mt-2 text-sm text-slate">
                        {t.inquiry.errors.fallback}{" "}
                        <a
                          href={mailtoHref}
                          className="font-medium text-accent underline-offset-4 hover:underline"
                        >
                          {t.inquiry.mailtoCta}
                        </a>
                      </p>
                    ) : null}
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="btn-primary mt-6 h-12 px-5 text-sm disabled:cursor-not-allowed disabled:opacity-70"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? t.inquiry.submitting : t.inquiry.submit}
                </button>
              </form>
            )}
          </div>

          <aside className="rounded-2xl bg-navy p-6 text-white sm:p-8">
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-teal-200 uppercase">
              {t.inquiry.contactTitle}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
              {siteConfig.managingPartner.name}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {locale === "es"
                ? siteConfig.managingPartner.title.es
                : siteConfig.managingPartner.title.en}
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-teal-200 uppercase">
                {t.inquiry.contactLocationLabel}
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                {locale === "es" ? siteConfig.location.es : siteConfig.location.en}
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-teal-200 uppercase">
                {t.inquiry.contactEmailLabel}
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-2 inline-block text-sm font-medium text-white underline-offset-4 hover:underline"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
            <p className="mt-8 text-sm leading-6 text-slate-300">{t.inquiry.contactNote}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  requiredLabel,
  optionalLabel,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  requiredLabel?: string;
  optionalLabel?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
        {requiredLabel ? <span className="ml-1 text-accent">*</span> : null}
        {optionalLabel ? (
          <span className="ml-2 text-xs font-normal text-muted">{optionalLabel}</span>
        ) : null}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        className={`field ${error ? "field-error" : ""}`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <p className="mt-1.5 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}

function createLocalReference(): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `NRP-${stamp}-${suffix}`;
}

import { inquiryTypes, type InquiryType } from "@/lib/i18n";

export type InquiryPayload = {
  fullName: string;
  companyName: string;
  businessEmail: string;
  inquiryType: InquiryType;
  catalogUrl: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof InquiryPayload, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateInquiry(input: {
  fullName?: unknown;
  companyName?: unknown;
  businessEmail?: unknown;
  inquiryType?: unknown;
  catalogUrl?: unknown;
  message?: unknown;
}): { ok: true; data: InquiryPayload } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};

  const fullName = typeof input.fullName === "string" ? input.fullName.trim() : "";
  const companyName =
    typeof input.companyName === "string" ? input.companyName.trim() : "";
  const businessEmail =
    typeof input.businessEmail === "string" ? input.businessEmail.trim() : "";
  const inquiryType =
    typeof input.inquiryType === "string" ? input.inquiryType.trim() : "";
  const catalogUrlRaw =
    typeof input.catalogUrl === "string" ? input.catalogUrl.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = "invalid";
  }
  if (companyName.length < 2 || companyName.length > 160) {
    errors.companyName = "invalid";
  }
  if (!EMAIL_PATTERN.test(businessEmail) || businessEmail.length > 180) {
    errors.businessEmail = "invalid";
  }
  if (!inquiryTypes.includes(inquiryType as InquiryType)) {
    errors.inquiryType = "invalid";
  }

  let catalogUrl = "";
  if (catalogUrlRaw) {
    catalogUrl = normalizeUrl(catalogUrlRaw);
    if (!isValidHttpUrl(catalogUrl) || catalogUrl.length > 300) {
      errors.catalogUrl = "invalid";
    }
  }

  if (message.length < 10 || message.length > 4000) {
    errors.message = "invalid";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      fullName,
      companyName,
      businessEmail,
      inquiryType: inquiryType as InquiryType,
      catalogUrl,
      message,
    },
  };
}

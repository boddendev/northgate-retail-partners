import { siteConfig } from "@/config/site";
import type { InquiryPayload } from "@/lib/validation";

export type FormSubmitResult =
  | { ok: true }
  | { ok: false; reason: "network" | "rejected" };

export function buildInquiryMailto(data: InquiryPayload, locale: "en" | "es"): string {
  const subject =
    locale === "es"
      ? `Consulta comercial — ${data.companyName}`
      : `Trade inquiry — ${data.companyName}`;
  const body = [
    `Name: ${data.fullName}`,
    `Company: ${data.companyName}`,
    `Email: ${data.businessEmail}`,
    `Inquiry type: ${data.inquiryType}`,
    data.catalogUrl ? `Catalog URL: ${data.catalogUrl}` : null,
    "",
    data.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitInquiryToFormSubmit(
  data: InquiryPayload,
  locale: "en" | "es",
  honey: string,
): Promise<FormSubmitResult> {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.contactEmail)}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: data.fullName,
        company: data.companyName,
        email: data.businessEmail,
        inquiryType: data.inquiryType,
        catalogUrl: data.catalogUrl || "Not provided",
        message: data.message,
        locale,
        _subject: `Northgate Retail Partners inquiry — ${data.companyName}`,
        _template: "table",
        _captcha: "false",
        _honey: honey,
      }),
    });

    const payload = (await response.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;

    const accepted =
      response.ok &&
      (payload?.success === true ||
        payload?.success === "true" ||
        payload?.success === "True");

    if (!accepted) {
      return { ok: false, reason: "rejected" };
    }

    return { ok: true };
  } catch {
    return { ok: false, reason: "network" };
  }
}

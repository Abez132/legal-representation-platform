import { PRACTICE_AREAS, type PracticeArea } from "./lawyers";

export const CONSULTATION_MODES = [
  "In-person (Addis Ababa)",
  "Online consultation",
  "Phone callback",
] as const;

export type ConsultationMode = (typeof CONSULTATION_MODES)[number];

export interface EnquiryInput {
  clientName: string;
  contactEmail: string;
  contactPhone?: string;
  practiceArea: string;
  lawyerId?: string;
  preferredDate: string;
  consultationMode?: string;
  summary: string;
}

export interface ValidatedEnquiry {
  clientName: string;
  contactEmail: string;
  contactPhone: string | null;
  practiceArea: PracticeArea;
  lawyerId: string | null;
  preferredDate: string;
  consultationMode: ConsultationMode;
  summary: string;
}

export type EnquiryValidationResult =
  | { valid: true; data: ValidatedEnquiry }
  | { valid: false; errors: Record<string, string> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s-]{6,19}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidCalendarDate(dateText: string): boolean {
  if (!DATE_PATTERN.test(dateText)) {
    return false;
  }
  const [year, month, day] = dateText.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

/**
 * Validates and sanitizes an initial consultation enquiry payload.
 * Accepts an optional referenceDate (YYYY-MM-DD) for deterministic tests.
 */
export function validateEnquiryInput(
  raw: unknown,
  referenceDate: string = new Date().toISOString().slice(0, 10),
): EnquiryValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { valid: false, errors: { form: "Enquiry payload must be a JSON object." } };
  }

  const input = raw as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const clientName = typeof input.clientName === "string" ? input.clientName.trim() : "";
  if (clientName.length < 2 || clientName.length > 80) {
    errors.clientName = "Full name must be between 2 and 80 characters.";
  }

  const contactEmail = typeof input.contactEmail === "string" ? input.contactEmail.trim() : "";
  if (!contactEmail || contactEmail.length > 120 || !EMAIL_PATTERN.test(contactEmail)) {
    errors.contactEmail = "Please provide a valid email address.";
  }

  const rawPhone = typeof input.contactPhone === "string" ? input.contactPhone.trim() : "";
  if (rawPhone && !PHONE_PATTERN.test(rawPhone)) {
    errors.contactPhone = "Phone number must contain 7 to 20 digits, spaces, '+', or '-'.";
  }

  const practiceArea = typeof input.practiceArea === "string" ? input.practiceArea.trim() : "";
  if (!PRACTICE_AREAS.includes(practiceArea as PracticeArea)) {
    errors.practiceArea = "Please select a supported legal practice area.";
  }

  const rawLawyerId = typeof input.lawyerId === "string" ? input.lawyerId.trim() : "";
  if (rawLawyerId.length > 64) {
    errors.lawyerId = "Selected lawyer identifier is invalid.";
  }

  const preferredDate = typeof input.preferredDate === "string" ? input.preferredDate.trim() : "";
  if (!isValidCalendarDate(preferredDate)) {
    errors.preferredDate = "Preferred date must be a valid date (YYYY-MM-DD).";
  } else if (preferredDate < referenceDate) {
    errors.preferredDate = "Preferred consultation date cannot be in the past.";
  }

  const rawMode =
    typeof input.consultationMode === "string" && input.consultationMode.trim()
      ? input.consultationMode.trim()
      : CONSULTATION_MODES[0];
  if (!CONSULTATION_MODES.includes(rawMode as ConsultationMode)) {
    errors.consultationMode = "Please choose a supported consultation format.";
  }

  const summary = typeof input.summary === "string" ? input.summary.trim() : "";
  if (summary.length < 15 || summary.length > 1000) {
    errors.summary = "Enquiry summary must be between 15 and 1000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      clientName,
      contactEmail,
      contactPhone: rawPhone || null,
      practiceArea: practiceArea as PracticeArea,
      lawyerId: rawLawyerId || null,
      preferredDate,
      consultationMode: rawMode as ConsultationMode,
      summary,
    },
  };
}

/**
 * Generates a human-readable consultation reference identifier for acknowledgement responses.
 */
export function buildEnquiryReference(now: Date = new Date()): string {
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(1000 + (now.getTime() % 9000));
  return `ENQ-${datePart}-${suffix}`;
}

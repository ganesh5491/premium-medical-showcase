import { z } from "zod";

// Options come from the client's landing page brief; the server rejects anything else.
export const FACILITY_TYPES = [
  "Multi-speciality Hospital",
  "Dental Clinic",
  "Dermatology Clinic",
  "IVF & Fertility Centre",
  "Eye Hospital",
  "Diagnostic Centre",
  "Orthopaedic Clinic",
  "Other Healthcare Practice",
] as const;

export const INTERESTS = [
  "Google Ads & Patient Enquiries",
  "SEO & Google Visibility",
  "Complete Digital Marketing",
  "Website & Landing Pages",
  "Need Expert Consultation",
] as const;

export const BUDGETS = [
  "Below ₹40,000",
  "₹40,000 – ₹75,000",
  "₹75,000 – ₹1,50,000",
  "₹1,50,000+",
] as const;

export const auditRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{6,17}$/, "Please enter a valid phone number"),
  facilityType: z.enum(FACILITY_TYPES, { message: "Please choose your hospital / clinic type" }),
  city: z.string().trim().min(2, "Please enter your city / location").max(100),
  interestedIn: z.enum(INTERESTS, { message: "Please choose what you're interested in" }),
  monthlyBudget: z.enum(BUDGETS, { message: "Please choose a monthly marketing budget" }),
});

export type AuditRequest = z.infer<typeof auditRequestSchema>;

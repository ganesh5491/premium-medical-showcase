import { describe, expect, it } from "vitest";

import { auditRequestSchema } from "@/lib/audit-schema";

const valid = {
  fullName: "Dr. Asha Kulkarni",
  phone: "+91 99756 83395",
  facilityType: "Multi-speciality Hospital",
  city: "Pune",
  interestedIn: "Google Ads & Patient Enquiries",
  monthlyBudget: "₹40,000 – ₹75,000",
};

describe("audit request form", () => {
  it("accepts a complete request", () => {
    expect(auditRequestSchema.safeParse(valid).success).toBe(true);
  });

  it.each(["fullName", "phone", "facilityType", "city", "interestedIn", "monthlyBudget"] as const)(
    "requires %s",
    (field) => {
      expect(auditRequestSchema.safeParse({ ...valid, [field]: "" }).success).toBe(false);
    },
  );

  it("rejects a budget that is not one of the offered ranges", () => {
    expect(auditRequestSchema.safeParse({ ...valid, monthlyBudget: "₹10" }).success).toBe(false);
  });
});

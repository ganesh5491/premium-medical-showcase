import { createServerFn } from "@tanstack/react-start";

import { auditRequestSchema } from "./audit-schema";

// Public by design: anyone may submit the audit form. It only inserts, never reads.
export const submitAuditRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => auditRequestSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("audit_requests").insert({
      full_name: data.fullName,
      phone: data.phone,
      facility_type: data.facilityType,
      city: data.city,
      interested_in: data.interestedIn,
      monthly_budget: data.monthlyBudget,
    });
    if (error) {
      console.error("audit_requests insert failed", error);
      return { ok: false as const };
    }
    return { ok: true as const };
  });

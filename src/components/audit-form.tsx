import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { submitAuditRequest } from "@/lib/audit.functions";
import { BUDGETS, FACILITY_TYPES, INTERESTS, auditRequestSchema } from "@/lib/audit-schema";
import { cn } from "@/lib/utils";

type Field = "fullName" | "phone" | "facilityType" | "city" | "interestedIn" | "monthlyBudget";
type Values = Record<Field, string>;

const empty: Values = {
  fullName: "",
  phone: "",
  facilityType: "",
  city: "",
  interestedIn: "",
  monthlyBudget: "",
};

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors duration-200 placeholder:text-muted-foreground/70 hover:border-primary/40 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40";
const labelClass = "text-sm font-bold text-foreground";

function ChipGroup({
  legend,
  name,
  options,
  value,
  error,
  onChange,
  columns,
}: {
  legend: string;
  name: Field;
  options: readonly string[];
  value: string;
  error: string | undefined;
  onChange: (v: string) => void;
  columns: string;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>
        {legend} <span className="text-ember">*</span>
      </legend>
      <div className={cn("mt-2 grid gap-2", columns)}>
        {options.map((option) => (
          <label
            key={option}
            className={cn(
              "flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 has-focus-visible:ring-3 has-focus-visible:ring-ring/40",
              value === option
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-background text-foreground hover:border-primary/50",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            <span
              className={cn(
                "size-3.5 shrink-0 rounded-full border-2",
                value === option ? "border-mint bg-mint" : "border-input",
              )}
            />
            {option}
          </label>
        ))}
      </div>
      {error ? <p className="mt-1.5 text-xs font-semibold text-destructive">{error}</p> : null}
    </fieldset>
  );
}

export function AuditForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [failed, setFailed] = useState(false);
  // The button stays off until the page is interactive, so an early click can't reload the page.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const submit = useServerFn(submitAuditRequest);
  const mutation = useMutation({ mutationFn: submit });

  const set = (field: Field) => (v: string) => {
    setValues((prev) => ({ ...prev, [field]: v }));
    setErrors((prev) => {
      const { [field]: _removed, ...rest } = prev;
      return rest;
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFailed(false);
    const parsed = auditRequestSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => {
          if (!res.ok) setFailed(true);
        },
        onError: () => setFailed(true),
      },
    );
  };

  if (mutation.isSuccess && mutation.data.ok) {
    return (
      <div
        role="status"
        className="flex min-h-96 flex-col items-center justify-center rounded-[2rem] bg-card p-10 text-center shadow-lift"
      >
        <CheckCircle2 className="size-14 text-primary" />
        <h3 className="mt-6 font-display text-4xl text-foreground">Request received</h3>
        <p className="mt-3 max-w-sm text-muted-foreground">
          Thank you. Our team will connect with you to understand your requirements.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-6 rounded-[2rem] bg-card p-6 shadow-lift sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name <span className="text-ember">*</span>
          </label>
          <input
            id="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => set("fullName")(e.target.value)}
            className={inputClass}
            placeholder="Your full name"
          />
          {errors.fullName ? (
            <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.fullName}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number <span className="text-ember">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            className={inputClass}
            placeholder="+91"
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.phone}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="facilityType" className={labelClass}>
            Hospital / Clinic Type <span className="text-ember">*</span>
          </label>
          <select
            id="facilityType"
            value={values.facilityType}
            onChange={(e) => set("facilityType")(e.target.value)}
            className={cn(inputClass, values.facilityType === "" && "text-muted-foreground/70")}
          >
            <option value="">Select a type</option>
            {FACILITY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.facilityType ? (
            <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.facilityType}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="city" className={labelClass}>
            City / Location <span className="text-ember">*</span>
          </label>
          <input
            id="city"
            autoComplete="address-level2"
            value={values.city}
            onChange={(e) => set("city")(e.target.value)}
            className={inputClass}
            placeholder="Your city"
          />
          {errors.city ? (
            <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.city}</p>
          ) : null}
        </div>
      </div>

      <ChipGroup
        legend="Interested In"
        name="interestedIn"
        options={INTERESTS}
        value={values.interestedIn}
        error={errors.interestedIn}
        onChange={set("interestedIn")}
        columns="sm:grid-cols-2"
      />
      <ChipGroup
        legend="Monthly Marketing Budget"
        name="monthlyBudget"
        options={BUDGETS}
        value={values.monthlyBudget}
        error={errors.monthlyBudget}
        onChange={set("monthlyBudget")}
        columns="grid-cols-2"
      />

      {failed ? (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">
          We couldn't send your request. Please try again.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={!ready || mutation.isPending}
        className="inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ember text-base font-extrabold text-ember-foreground shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lift active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {mutation.isPending ? <Loader2 className="size-5 animate-spin" /> : null}
        Request Free Growth Audit
      </button>
    </form>
  );
}

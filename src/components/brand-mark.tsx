import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  variant = "badge",
}: {
  className?: string;
  variant?: "badge" | "outline";
}) {
  if (variant === "outline") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("size-9", className)}>
        <path
          d="M18 3h12v9h9v12h-9v9H18v-9H9V12h9z"
          fill="none"
          strokeWidth="2.4"
          strokeLinejoin="round"
          className="stroke-primary"
        />
        <path
          d="M4 34c5-5 9 5 14 0s9 5 14 0 9 5 12 1M4 41c5-5 9 5 14 0s9 5 14 0 9 5 12 1"
          fill="none"
          strokeWidth="2.4"
          strokeLinecap="round"
          className="stroke-primary"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-9", className)}>
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <path d="M26 14h12v12h12v12H38v12H26V38H14V26h12z" className="fill-mint" />
      <path
        d="M22 42l9-9 5 5 8-10"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </svg>
  );
}

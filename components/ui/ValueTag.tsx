import type { ReactNode } from "react";

type ValueTagVariant = "cyan" | "magenta" | "lime" | "violet" | "amber";

const variantClasses: Record<ValueTagVariant, string> = {
  cyan: "bg-cyan-400/15 text-cyan-100 ring-cyan-300/25",
  magenta: "bg-fuchsia-400/15 text-fuchsia-100 ring-fuchsia-300/25",
  lime: "bg-lime-400/15 text-lime-100 ring-lime-300/25",
  violet: "bg-violet-400/15 text-violet-100 ring-violet-300/25",
  amber: "bg-amber-400/15 text-amber-100 ring-amber-300/25",
};

export function ValueTag({
  children,
  variant = "cyan",
  withDot = true,
  className = "",
}: {
  children: ReactNode;
  variant?: ValueTagVariant;
  withDot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset backdrop-blur ${variantClasses[variant]} ${className}`}
    >
      {withDot ? (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-current opacity-80"
        />
      ) : null}
      <span className="leading-none">{children}</span>
    </span>
  );
}

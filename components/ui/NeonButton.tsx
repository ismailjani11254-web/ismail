import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

type NeonButtonVariant = "solid" | "outline";

type NeonButtonSize = "sm" | "md" | "lg";

type NeonButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: NeonButtonVariant;
  size?: NeonButtonSize;
};

function cn(...parts: Array<string | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      className,
      variant = "solid",
      size = "md",
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "btn-neon",
          variant === "solid" ? "btn-neon--solid" : "btn-neon--outline",
          size === "sm" ? "btn-neon--sm" : undefined,
          size === "md" ? "btn-neon--md" : undefined,
          size === "lg" ? "btn-neon--lg" : undefined,
          className
        )}
        {...props}
      />
    );
  }
);

NeonButton.displayName = "NeonButton";

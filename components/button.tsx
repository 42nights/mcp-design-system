import * as React from "react";
import { cn } from "../lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-(--color-accent) text-(--color-bg) hover:bg-(--color-accent-hi) disabled:opacity-50",
  ghost:
    "bg-transparent text-(--color-fg-muted) hover:bg-(--color-card) hover:text-(--color-fg)",
  outline:
    "border border-(--color-border-strong) bg-(--color-card) text-(--color-fg) hover:bg-(--color-card-hover)",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

/**
 * Button — `:active` scale handled globally in tokens.css.
 * Transitions on transform / background / color / border via the global
 * `button` rule (160ms ease-out). No `transition-all`.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium select-none",
        "disabled:cursor-not-allowed",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2 focus-visible:ring-offset-(--color-bg)",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";

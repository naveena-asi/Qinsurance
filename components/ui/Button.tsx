import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-btn transition disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-[0_6px_18px_rgba(106,27,154,0.28)]",
  secondary:
    "bg-white text-brand-700 border border-brand-300 hover:bg-brand-50",
  ghost:
    "text-ink-soft hover:bg-brand-50 hover:text-brand-700",
};

const sizes: Record<Size, string> = {
  md: "h-9 px-3.5 text-[13px]",
  lg: "h-10 px-4 text-sm",
};

export const Button = React.forwardRef<HTMLButtonElement, Props>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

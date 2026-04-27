import * as React from "react";
import { cn } from "@/lib/cn";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
};

export const Input = React.forwardRef<HTMLInputElement, Props>(
  ({ className, icon, trailing, ...props }, ref) => {
    return (
      <div className="relative flex items-center">
        {icon ? (
          <span className="absolute left-3 text-ink-mute pointer-events-none">
            {icon}
          </span>
        ) : null}
        <input
          ref={ref}
          className={cn(
            "qi-input",
            icon && "pl-10",
            trailing && "pr-10",
            className,
          )}
          {...props}
        />
        {trailing ? (
          <span className="absolute right-3 text-ink-mute">{trailing}</span>
        ) : null}
      </div>
    );
  },
);
Input.displayName = "Input";

import * as React from "react";
import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
};

export function Card({ className, interactive, ...props }: Props) {
  return (
    <div
      className={cn(
        "qi-card",
        interactive && "cursor-pointer transition hover:shadow-cardHover hover:-translate-y-0.5",
        className,
      )}
      {...props}
    />
  );
}

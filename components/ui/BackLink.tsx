"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href?: string;
  label?: string;
  className?: string;
  onClick?: () => void;
};

export function BackLink({ href, label = "Back", className, onClick }: Props) {
  const content = (
    <span className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-brand-700 transition">
      <ArrowLeft className="w-4 h-4" />
      {label}
    </span>
  );
  if (onClick || !href) {
    return (
      <button className={cn("qi-btn-ghost !h-8 !px-2", className)} onClick={onClick}>
        {content}
      </button>
    );
  }
  return (
    <Link href={href} className={cn("qi-btn-ghost !h-8 !px-2", className)}>
      {content}
    </Link>
  );
}

"use client";

import Link from "next/link";
import { COMPANIES } from "@/lib/content/directory";
import { cn } from "@/lib/cn";

const NAME_INDEX = (() => {
  const map = new Map<string, string>();
  for (const c of COMPANIES) {
    map.set(normalize(c.name), c.id);
    // also accept stripped variants ("Pinnacle P&C" → "pinnacle pc")
    map.set(normalize(c.name.replace(/&/g, "and")), c.id);
  }
  return map;
})();

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9 ]+/g, "").replace(/\s+/g, " ").trim();
}

/**
 * Wraps a company name string in a link to its directory profile if we have
 * one in our directory; otherwise renders the name as plain text.
 */
export function CompanyLink({
  name,
  className,
  fallbackClass,
}: {
  name: string;
  className?: string;
  fallbackClass?: string;
}) {
  const id = NAME_INDEX.get(normalize(name));
  if (!id) {
    return <span className={cn(fallbackClass)}>{name}</span>;
  }
  return (
    <Link
      href={`/directory/${id}`}
      className={cn(
        "underline-offset-2 hover:underline text-ink hover:text-brand-700 transition",
        className,
      )}
    >
      {name}
    </Link>
  );
}

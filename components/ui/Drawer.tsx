"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "right" | "bottom";
  width?: number;
  ariaLabel?: string;
};

export function Drawer({ open, onClose, children, side = "right", width = 520, ariaLabel = "Details" }: Props) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-label={ariaLabel}
            className={cn(
              "fixed z-50 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)] overflow-hidden",
              side === "right"
                ? "top-0 right-0 h-[100dvh] rounded-l-2xl"
                : "left-0 right-0 bottom-0 max-h-[85dvh] rounded-t-2xl",
            )}
            style={
              side === "right"
                ? { width: `min(${width}px, 94vw)` }
                : undefined
            }
            initial={side === "right" ? { x: "100%" } : { y: "100%" }}
            animate={side === "right" ? { x: 0 } : { y: 0 }}
            exit={side === "right" ? { x: "100%" } : { y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-ink-line hover:bg-brand-50 text-ink-soft hover:text-brand-700 flex items-center justify-center transition z-10"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="h-full overflow-y-auto">{children}</div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

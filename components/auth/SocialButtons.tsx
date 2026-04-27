"use client";
import { cn } from "@/lib/cn";

export function SocialButtons({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3", className)}>
      <button type="button" className="qi-btn-secondary !h-10 !px-4">
        <GoogleGlyph /> <span className="ml-2">Sign in with Google</span>
      </button>
      <button type="button" className="qi-btn-secondary !h-10 !px-4">
        <LinkedInGlyph /> <span className="ml-2">Sign in with LinkedIn</span>
      </button>
    </div>
  );
}

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.17-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"/>
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.83.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"/>
      <path fill="#FBBC05" d="M3.97 10.72a5.41 5.41 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z"/>
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/>
    </svg>
  );
}

function LinkedInGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <rect width="24" height="24" rx="3" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.1 8.8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm-1.3 1.2h2.7v8.3H5.8V10zm4.5 0h2.5v1.1h.03c.35-.65 1.2-1.33 2.47-1.33 2.64 0 3.13 1.7 3.13 3.92v4.6h-2.7v-4.08c0-.97-.02-2.22-1.35-2.22-1.35 0-1.56 1.05-1.56 2.14v4.16h-2.7V10z"
      />
    </svg>
  );
}

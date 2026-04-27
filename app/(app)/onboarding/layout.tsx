import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-brand-100/60 bg-white/70 backdrop-blur sticky top-0 z-20">
        <div className="max-w-5xl mx-auto h-16 px-6 flex items-center justify-between">
          <Link href="/"><Logo /></Link>
          <Link href="/login" className="text-sm text-ink-soft hover:text-brand-700 transition">
            Sign in instead
          </Link>
        </div>
      </header>

      <main className="flex-1 py-10 md:py-14 px-6">
        <div className="max-w-3xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  return (
    <header className="w-full border-b border-brand-100/60 bg-white/70 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between">
        <Link href="/" aria-label="Qinsurance home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-ink-soft">
          <a href="#chain" className="hover:text-brand-700 transition">Value Chain</a>
          <a href="#flow" className="hover:text-brand-700 transition">Lifecycle</a>
          <a href="#personas" className="hover:text-brand-700 transition">Personas</a>
          <a href="#pricing" className="hover:text-brand-700 transition">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login"><Button variant="ghost">Sign in</Button></Link>
          <Link href="/signup"><Button>Get started</Button></Link>
        </div>
      </div>
    </header>
  );
}

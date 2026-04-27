import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-100/60 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <Logo />
          <p className="text-xs text-ink-mute max-w-sm">
            The visual operating picture for US insurance — value chain, policy lifecycle, reinsurance, and the insurtech overlay.
          </p>
        </div>
        <div className="text-xs text-ink-mute flex items-center gap-5">
          <Link href="/legal/privacy" className="hover:text-brand-700">Privacy</Link>
          <Link href="/legal/terms" className="hover:text-brand-700">Terms</Link>
          <Link href="/contact" className="hover:text-brand-700">Contact</Link>
          <span>© {new Date().getFullYear()} Quantana</span>
        </div>
      </div>
    </footer>
  );
}

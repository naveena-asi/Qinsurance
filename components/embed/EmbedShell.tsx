import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export function EmbedShell({
  title,
  deepLink,
  children,
}: {
  title: string;
  deepLink: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      {/* Minimal embed header */}
      <header className="h-12 px-4 flex items-center justify-between border-b border-brand-100 bg-white/80 backdrop-blur">
        <Link href="/" className="flex items-center gap-2" target="_blank">
          <Logo compact />
          <span className="text-[13px] font-semibold text-ink">{title}</span>
        </Link>
        <Link
          href={deepLink}
          target="_blank"
          className="inline-flex items-center gap-1 text-[11px] text-brand-700 font-semibold hover:text-brand-900"
        >
          Open in app <ExternalLink className="w-3 h-3" />
        </Link>
      </header>

      <main className="flex-1 overflow-auto">{children}</main>

      {/* Tiny footer */}
      <footer className="h-9 px-4 flex items-center justify-between border-t border-brand-100 text-[10px] text-ink-mute">
        <span>Embedded · Qinsurance Atlas</span>
        <span>qinsurance.co</span>
      </footer>
    </div>
  );
}

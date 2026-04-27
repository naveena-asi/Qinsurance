import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ShieldCheck } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid md:grid-cols-[5fr_6fr]">
      {/* Left brand pane */}
      <div
        className="hidden md:flex flex-col justify-between p-10"
        style={{
          background:
            "radial-gradient(800px 600px at 0% 0%, #F5F3FF 0%, transparent 60%), radial-gradient(600px 400px at 100% 100%, #FDF4FF 0%, transparent 60%), #FBF9FF",
        }}
      >
        <Link href="/"><Logo /></Link>

        <div className="flex flex-col items-center text-center gap-6">
          <div
            className="relative w-32 h-32 rounded-3xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg,#EDE9FE,#FDF4FF)",
              boxShadow: "0 20px 60px rgba(106,27,154,0.18)",
            }}
          >
            <Logo compact />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-2xl bg-white shadow-card flex items-center justify-center text-brand-700">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold tracking-tight text-ink">QINSURANCE</div>
            <div className="text-[10px] font-semibold tracking-[0.22em] text-brand-700 mt-1">
              THE VISUAL OPERATING PICTURE
            </div>
          </div>
          <p className="text-ink-soft max-w-xs text-sm">
            An interactive, persona-aware map of the US insurance industry — value chain,
            policy lifecycle, reinsurance, and the insurtech overlay.
          </p>
        </div>

        <div className="text-[11px] text-ink-mute flex items-center justify-between">
          <span>© {new Date().getFullYear()} Quantana</span>
          <span>v0.1 · US market</span>
        </div>
      </div>

      {/* Right content pane */}
      <div className="flex items-center justify-center p-6 md:p-10 bg-white/40">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

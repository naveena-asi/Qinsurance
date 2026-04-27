"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Home,
  Boxes,
  Layers,
  Activity,
  Shield,
  BookOpen,
  Settings,
  Lock,
  LogOut,
  ChevronDown,
  Users as UsersIcon,
  Building2,
  UserPlus,
  Bell,
  Sparkles,
  FileText,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { useSession } from "@/lib/session";
import { personaById } from "@/lib/personas";
import { CommandPalette } from "@/components/app/CommandPalette";
import { WorkspaceSwitcher } from "@/components/app/WorkspaceSwitcher";
import { Search } from "lucide-react";

const NAV = [
  { id: "dashboard",   href: "/dashboard",   label: "Dashboard",   icon: Home,      locked: false },
  { id: "chain",       href: "/chain",       label: "Value Chain", icon: Boxes,     locked: false },
  { id: "sectors",     href: "/sectors",     label: "Sub-sectors", icon: Layers,    locked: false },
  { id: "flow",        href: "/flow",        label: "Lifecycle",   icon: Activity,  locked: false },
  { id: "directory",   href: "/directory",   label: "Directory",   icon: Building2, locked: false },
  { id: "leads",       href: "/leads",       label: "Leads",       icon: UserPlus,  locked: false },
  { id: "reinsurance", href: "/reinsurance", label: "Reinsurance", icon: Shield,    locked: false },
  { id: "glossary",    href: "/glossary",    label: "Glossary",    icon: BookOpen,  locked: false },
  { id: "workspace",   href: "/workspace",   label: "Workspace",   icon: UsersIcon, locked: false },
  { id: "templates",   href: "/templates",   label: "Templates",   icon: FileText,  locked: false },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useSession((s) => s.user);
  const onboarding = useSession((s) => s.onboarding);
  const signOut = useSession((s) => s.signOut);
  const persona = personaById(onboarding.persona);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // M0: if the user has no mocked session, bounce to login on mount
  useEffect(() => {
    if (!mounted) return;
    if (!user) router.replace("/login");
    else if (!onboarding.completedAt) router.replace("/onboarding/persona");
  }, [mounted, user, onboarding.completedAt, router]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="h-16 border-b border-brand-100/60 bg-white/80 backdrop-blur sticky top-0 z-30">
        <div className="h-full px-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard"><Logo /></Link>
            <WorkspaceSwitcher />
            {persona && (
              <span className="qi-chip !h-7 hidden lg:inline-flex">
                {persona.title}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <CommandPaletteLauncher />
            <Link
              href="/copilot"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-white text-[12px] font-semibold transition shadow-[0_4px_12px_rgba(106,27,154,0.22)] hover:shadow-[0_6px_18px_rgba(106,27,154,0.3)]"
              style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
              aria-label="Open AI copilot"
              title="AI copilot"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Copilot</span>
            </Link>
            <Link
              href="/notifications"
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-ink-line text-ink-soft hover:border-brand-300 hover:text-brand-700 transition"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </Link>
            <UserMenu
              name={user?.name ?? "You"}
              email={user?.email ?? ""}
              onSignOut={() => { signOut(); router.push("/login"); }}
            />
          </div>
        </div>
      </header>
      <CommandPalette />

      <div className="flex-1 flex">
        {/* Left rail */}
        <aside className="hidden md:flex w-60 shrink-0 border-r border-brand-100/60 bg-white/60 backdrop-blur flex-col justify-between">
          <nav className="p-3 space-y-1">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <NavItem
                  key={item.id}
                  href={item.locked ? "#" : item.href}
                  icon={<item.icon className="w-4 h-4" />}
                  label={item.label}
                  active={active}
                  locked={item.locked}
                />
              );
            })}
          </nav>
          <div className="p-3 border-t border-brand-100/60">
            <NavItem
              href="/settings"
              icon={<Settings className="w-4 h-4" />}
              label="Settings"
            />
            <div className="mt-2 px-3 py-2 text-[11px] text-ink-mute">
              Qinsurance v0.1
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}

function CommandPaletteLauncher() {
  function open() {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
  }
  return (
    <button
      onClick={open}
      className="hidden sm:inline-flex items-center gap-2 h-9 pl-3 pr-2 rounded-full bg-white border border-ink-line text-ink-soft hover:border-brand-300 hover:text-brand-700 transition text-[12px]"
      aria-label="Open command palette"
      title="Search (⌘K)"
    >
      <Search className="w-3.5 h-3.5" />
      <span className="hidden md:inline">Jump to…</span>
      <kbd className="text-[10px] font-semibold border border-ink-line rounded px-1 py-0.5">⌘K</kbd>
    </button>
  );
}

function NavItem({
  href, icon, label, active, locked,
}: {
  href: string; icon: React.ReactNode; label: string; active?: boolean; locked?: boolean;
}) {
  const content = (
    <div className={cn(
      "group flex items-center gap-2.5 h-10 px-3 rounded-btn text-sm transition",
      active ? "bg-brand-50 text-brand-800 font-semibold" : "text-ink-soft hover:bg-brand-50/70 hover:text-brand-700",
      locked && "cursor-not-allowed opacity-70 hover:bg-transparent hover:text-ink-soft",
    )}>
      <span className={cn("w-4 h-4", active ? "text-brand-700" : "text-ink-mute group-hover:text-brand-700")}>
        {icon}
      </span>
      <span className="flex-1">{label}</span>
      {locked && <Lock className="w-3 h-3 text-ink-mute" />}
    </div>
  );
  if (locked) return <div title="Coming in the next milestone">{content}</div>;
  return <Link href={href}>{content}</Link>;
}

function UserMenu({ name, email, onSignOut }: { name: string; email: string; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const initial = (name?.[0] ?? "?").toUpperCase();
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full hover:bg-brand-50/70 pl-1 pr-2 h-10 transition"
      >
        <span
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold"
          style={{ background: "linear-gradient(135deg,#6a1b9a,#9c4dcc)" }}
        >
          {initial}
        </span>
        <span className="hidden sm:block text-sm font-medium text-ink">{name}</span>
        <ChevronDown className="w-4 h-4 text-ink-mute" />
      </button>
      {open && (
        <div
          className="absolute right-0 mt-2 w-64 qi-card p-2 z-40"
          onBlur={() => setOpen(false)}
        >
          <div className="px-3 py-2">
            <div className="text-sm font-semibold text-ink truncate">{name}</div>
            <div className="text-xs text-ink-mute truncate">{email}</div>
          </div>
          <div className="my-1 h-px bg-brand-100/70" />
          <Link href="/settings" className="w-full flex items-center gap-2 px-3 h-9 rounded-btn text-sm text-ink-soft hover:bg-brand-50 hover:text-brand-700 transition">
            <Settings className="w-4 h-4" /> Settings
          </Link>
          <Link href="/notifications" className="w-full flex items-center gap-2 px-3 h-9 rounded-btn text-sm text-ink-soft hover:bg-brand-50 hover:text-brand-700 transition">
            <Bell className="w-4 h-4" /> Notifications
          </Link>
          <button
            onClick={onSignOut}
            className="w-full flex items-center gap-2 px-3 h-9 rounded-btn text-sm text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

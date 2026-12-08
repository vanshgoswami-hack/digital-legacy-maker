"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Boxes,
  Users,
  ShieldAlert,
  Repeat,
  Siren,
  Hexagon,
  ScrollText,
  Bell,
  LogOut,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/assets", label: "Assets", icon: Boxes },
  { href: "/plans", label: "AI Legacy Plans", icon: Sparkles },
  { href: "/nominees", label: "Nominees", icon: Users },
  { href: "/risks", label: "Risk Scanner", icon: ShieldAlert },
  { href: "/subscriptions", label: "Subscriptions", icon: Repeat },
  { href: "/emergency", label: "Emergency Plan", icon: Siren },
  { href: "/web3", label: "Web3 Safeguard", icon: Hexagon },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/prd", label: "PRD / About", icon: ScrollText },
];

export function Sidebar() {
  const pathname = usePathname();
  const { state, logout } = useStore();
  const unread = state.notifications.filter((n) => !n.read).length;

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col bg-white">
      <div className="border-b-4 border-black px-5 py-5 bg-neo-primary">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-white border-2 border-black text-lg shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            💀
          </div>
          <div>
            <p className="text-sm font-black uppercase text-black">VAULT</p>
            <p className="text-[11px] font-bold text-black/80">HACKATHON BUILD</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {NAV.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm font-bold uppercase transition border-b-2 border-black/10 hover:border-black",
                active
                  ? "bg-neo-secondary text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] translate-x-1"
                  : "text-black hover:bg-neo-tertiary hover:text-black hover:translate-x-1 hover:border-black hover:border-2"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.href === "/notifications" && unread > 0 ? (
                <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {unread}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t-4 border-black p-4 bg-neo-bg">
        {state.profile ? (
          <div className="mb-3 border-2 border-black bg-white px-3 py-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            <p className="truncate text-sm font-black text-black uppercase">
              {state.profile.name}
            </p>
            <p className="truncate text-[11px] font-bold text-black/60">
              {state.profile.email}
            </p>
          </div>
        ) : null}
        <button
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 border-2 border-black bg-neo-primary px-3 py-2 text-sm font-black uppercase text-white shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          <LogOut className="h-4 w-4" />
          EXIT
        </button>
      </div>
    </aside>
  );
}

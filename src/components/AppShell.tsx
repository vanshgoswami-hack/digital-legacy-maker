"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { useStore } from "@/lib/store";
import { Shield } from "lucide-react";

const PUBLIC = ["/", "/login"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, hydrated } = useStore();
  const isPublic = PUBLIC.includes(pathname);

  useEffect(() => {
    if (!hydrated) return;
    if (!state.profile && !isPublic) {
      router.replace("/login");
    }
    if (state.profile && (pathname === "/login" || pathname === "/")) {
      router.replace("/dashboard");
    }
  }, [hydrated, state.profile, isPublic, pathname, router]);

  if (isPublic) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-neo-bg text-black">
      <div className="sticky top-0 hidden h-screen md:flex border-r-4 border-black">
        <Sidebar />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-50 flex items-center justify-between border-b-4 border-black bg-neo-secondary px-4 py-3 md:px-8 shadow-neo">
          <div className="flex items-center gap-2 md:hidden">
            <span className="text-lg">🔐</span>
            <span className="text-sm font-bold uppercase tracking-widest">Vault</span>
          </div>
          <div className="hidden items-center gap-2 text-xs font-bold md:flex">
            <Shield className="h-4 w-4 text-black" />
            ZERO-KNOWLEDGE
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white px-3 py-1 text-xs font-bold border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              SCORE: {state.readinessScore}/100
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden px-4 py-6 pb-24 md:px-8 md:pb-6">
          {children}
        </main>
        {/* Mobile nav — uses Next.js Link for client-side navigation (no hard reload) */}
        <nav aria-label="Mobile navigation" className="fixed bottom-0 left-0 right-0 z-50 flex gap-1 overflow-x-auto border-t-4 border-black bg-white p-2 md:hidden">
          {[
            ["/dashboard", "Home"],
            ["/assets", "Assets"],
            ["/plans", "AI Plans"],
            ["/nominees", "Nominees"],
            ["/risks", "Risks"],
            ["/subscriptions", "Subs"],
            ["/emergency", "Emergency"],
            ["/web3", "Web3"],
            ["/notifications", "Alerts"],
            ["/prd", "PRD"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`shrink-0 border-2 border-black font-bold uppercase px-3 py-2 text-xs transition ${
                pathname === href
                  ? "bg-neo-primary text-white shadow-neo"
                  : "bg-white text-black hover:bg-neo-secondary"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

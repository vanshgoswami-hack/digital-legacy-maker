"use client";

import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Sparkles,
  Users,
  Hexagon,
  AlertTriangle,
  Gauge,
} from "lucide-react";
import { Button } from "@/components/ui";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Legacy Plans",
    desc: "Personalized instructions per asset — banking, social, cloud, crypto, and more.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Scanner",
    desc: "Detect missing nominees, unmanaged subscriptions, and incomplete emergency plans.",
  },
  {
    icon: Gauge,
    title: "Readiness Score",
    desc: "0–100 score that rises as you catalog assets, assign contacts, and close risks.",
  },
  {
    icon: Users,
    title: "Trusted Contacts",
    desc: "Assign family or nominees with notify / view / handover style workflows.",
  },
  {
    icon: Hexagon,
    title: "Web3 Dead-Man Switch",
    desc: "Polygon testnet safeguard simulation for crypto — never stores seed phrases.",
  },
  {
    icon: Shield,
    title: "Privacy-first",
    desc: "We don't manage passwords. We manage instructions for your digital life.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <nav className="mb-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border-4 border-black bg-white text-xl shadow-[4px_4px_0px_rgba(0,0,0,1)]">
              🔐
            </div>
            <div>
              <p className="font-black uppercase text-black">Digital Legacy Manager</p>
              <p className="text-xs font-bold uppercase text-black/60">AI + Web3 · Hackathon MVP</p>
            </div>
          </div>
          <Link href="/login">
            <Button>
              Open app <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 border-2 border-black bg-white px-3 py-1 text-xs font-bold uppercase text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              <Shield className="h-3.5 w-3.5" />
              Passwords & private keys never stored
            </div>
            <h1 className="text-balance text-4xl font-black uppercase tracking-tight text-black md:text-5xl">
              Organize your digital life.
              <span className="text-neo-primary">
                {" "}
                Plan what happens next.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-bold leading-relaxed text-black/70">
              Catalog banking metadata, social accounts, subscriptions, cloud,
              domains, and crypto. AI builds legacy instructions, risk alerts,
              emergency playbooks — plus an optional Polygon testnet dead-man
              switch for crypto safeguards.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login">
                <Button size="lg">
                  Launch demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/prd">
                <Button size="lg" variant="outline">
                  View PRD
                </Button>
              </Link>
            </div>
            <p className="mt-6 text-sm font-bold italic text-black/50">
              “We don&apos;t manage your passwords. We manage the instructions
              for what should happen to your digital life.”
            </p>
          </div>

          <div className="relative">
            <div className="relative border-4 border-black bg-neo-tertiary p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-wider text-black">
                  Live readiness
                </p>
                <span className="border-2 border-black bg-emerald-400 px-2 py-0.5 text-xs font-black uppercase text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                  Demo ready
                </span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-black text-black">78</span>
                <span className="mb-2 font-bold text-black/60">/100</span>
              </div>
              <div className="mt-3 h-4 overflow-hidden border-2 border-black bg-white">
                <div className="h-full w-[78%] border-r-2 border-black bg-neo-primary" />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                {[
                  ["Assets catalogued", "8"],
                  ["Nominees assigned", "5"],
                  ["Open risks", "3"],
                  ["Web3 status", "Testnet"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="border-2 border-black bg-white p-3 shadow-[2px_2px_0px_rgba(0,0,0,1)]"
                  >
                    <p className="text-[11px] font-black uppercase text-black/60">{k}</p>
                    <p className="mt-1 font-black text-black">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="mt-24">
          <h2 className="text-center text-3xl font-black uppercase text-black">
            Everything in one privacy-first dashboard
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-bold text-black/70">
            Built for a 36-hour hackathon MVP — AI planning, risk detection,
            trusted contacts, subscriptions, emergency planning, and Web3
            safeguard.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="border-4 border-black bg-white p-5 shadow-[4px_4px_0px_rgba(0,0,0,1)] transition hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)]"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center border-2 border-black bg-neo-primary text-white shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-black uppercase text-black">{f.title}</h3>
                  <p className="mt-2 text-sm font-bold text-black/70">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

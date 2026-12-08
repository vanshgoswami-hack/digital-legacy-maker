"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import {
  Badge,
  Button,
  Card,
  CardHeader,
  ProgressRing,
  Stat,
} from "@/components/ui";
import { readinessLabel, riskBadgeClass } from "@/lib/ai-engine";
import {
  ASSET_CATEGORY_LABELS,
  CATEGORY_ICONS,
} from "@/lib/types";
import {
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Users,
  Hexagon,
  Repeat,
  Siren,
  RefreshCw,
  Printer,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { usePageTitle } from "@/lib/usePageTitle";

export default function DashboardPage() {
  usePageTitle("Dashboard");
  const { state, runRiskScan, generateAllPlans, loadDemoData } = useStore();
  const { label, color } = readinessLabel(state.readinessScore);
  const openRisks = state.risks.filter((r) => !r.resolved);
  const assigned = state.assets.filter((a) => a.nomineeId).length;
  const pendingActions =
    openRisks.length +
    state.assets.filter((a) => !a.instructions).length +
    state.assets.filter(
      (a) => a.category === "subscription" && a.subscriptionAction === "review"
    ).length;
  const subs = state.assets.filter((a) => a.category === "subscription");
  const monthlyEst = subs.reduce((sum, s) => {
    const c = s.estimatedCost ?? 0;
    if (s.billingCycle === "yearly") return sum + c / 12;
    if (s.billingCycle === "weekly") return sum + c * 4;
    return sum + c;
  }, 0);

  const highRisks = openRisks.filter(
    (r) => r.level === "critical" || r.level === "high"
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase text-black">
            Hello, {state.profile?.name?.split(" ")[0] ?? "there"} 👋
          </h1>
          <p className="mt-2 text-sm font-bold text-black/70 uppercase">
            Your unified digital legacy command center
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="h-3.5 w-3.5" />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={runRiskScan}>
            <ShieldAlert className="h-3.5 w-3.5" />
            Rescan risks
          </Button>
          <Button variant="secondary" size="sm" onClick={generateAllPlans}>
            <Sparkles className="h-3.5 w-3.5" />
            Generate all AI plans
          </Button>
          <Button variant="ghost" size="sm" onClick={loadDemoData}>
            <RefreshCw className="h-3.5 w-3.5" />
            Reload demo
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total assets" value={state.assets.length} hint="Catalogued metadata only" />
        <Stat
          label="Assigned nominees"
          value={`${assigned}/${state.assets.length || 0}`}
          hint={`${state.contacts.length} trusted contacts`}
        />
        <Stat
          label="Pending actions"
          value={pendingActions}
          hint="Risks + missing plans"
          accent={pendingActions > 0 ? "text-amber-600" : "text-emerald-600"}
        />
        <Stat
          label="Risk level"
          value={
            highRisks.length
              ? highRisks[0].level.toUpperCase()
              : openRisks.length
                ? "MEDIUM"
                : "CLEAR"
          }
          accent={
            highRisks.length
              ? "text-neo-primary"
              : openRisks.length
                ? "text-neo-secondary"
                : "text-neo-tertiary"
          }
          hint={`${openRisks.length} open findings`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader title="Legacy Readiness" subtitle="0–100 preparation score" />
          <div className="flex flex-col items-center px-5 py-6">
            <div className="relative">
              <ProgressRing value={state.readinessScore} size={140} stroke={12} />
              <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0">
                <span className="text-3xl font-black text-black">
                  {state.readinessScore}
                </span>
                <span className="text-[10px] font-black uppercase text-black/60">/ 100</span>
              </div>
            </div>
            <p className={`mt-4 text-sm font-black uppercase ${color}`}>{label}</p>
            <ul className="mt-4 w-full space-y-1.5 text-xs text-black/60">
              <li className="flex justify-between border-b-2 border-black/10 pb-1">
                <span className="font-bold text-black">Assets with plans</span>
                <span className="font-black text-black">
                  {state.assets.filter((a) => a.instructions).length}/
                  {state.assets.length}
                </span>
              </li>
              <li className="flex justify-between border-b-2 border-black/10 pb-1">
                <span className="font-bold text-black">Emergency plan</span>
                <span className="font-black text-black">
                  {state.emergencyPlan?.enabled ? "On" : "Off"}
                </span>
              </li>
              <li className="flex justify-between border-b-2 border-black/10 pb-1">
                <span className="font-bold text-black">Web3 safeguard</span>
                <span className="font-black text-black">
                  {state.web3.enabled ? state.web3.status : "Off"}
                </span>
              </li>
            </ul>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Top risks"
            subtitle="AI risk scanner highlights"
            action={
              <Link href="/risks">
                <Button variant="ghost" size="sm">
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
          <div className="divide-y-2 divide-black/10 px-2 py-2">
            {openRisks.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm font-bold text-black/60">
                No open risks — great job. Keep reviewing periodically.
              </p>
            ) : (
              openRisks.slice(0, 5).map((r) => (
                <div
                  key={r.id}
                  className="flex items-start gap-3 px-3 py-3 hover:bg-black/5"
                >
                  <Badge className={riskBadgeClass(r.level)}>
                    {r.level}
                  </Badge>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-black uppercase text-black">{r.title}</p>
                    <p className="truncate text-xs font-bold text-black/60">
                      {r.description}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Asset catalog"
            subtitle="Recent digital assets"
            action={
              <Link href="/assets">
                <Button variant="ghost" size="sm">
                  Manage <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-bold">
              <thead>
                <tr className="border-b-4 border-black bg-neo-tertiary text-xs uppercase text-black">
                  <th className="px-5 py-3 font-black">Asset</th>
                  <th className="px-3 py-3 font-black">Category</th>
                  <th className="px-3 py-3 font-black">Nominee</th>
                  <th className="px-3 py-3 font-black">Plan</th>
                </tr>
              </thead>
              <tbody>
                {state.assets.slice(0, 6).map((a) => {
                  const contact = state.contacts.find(
                    (c) => c.id === a.nomineeId
                  );
                  return (
                    <tr
                      key={a.id}
                      className="border-b-2 border-black/10 last:border-0 hover:bg-black/5"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{CATEGORY_ICONS[a.category]}</span>
                          <div>
                            <p className="font-black uppercase text-black">{a.name}</p>
                            <p className="text-[11px] text-black/60">
                              {a.provider || a.accountHint || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-black/80">
                        {ASSET_CATEGORY_LABELS[a.category]}
                      </td>
                      <td className="px-3 py-3">
                        {contact ? (
                          <span className="font-black text-black">{contact.name}</span>
                        ) : (
                          <span className="text-black/50">Unassigned</span>
                        )}
                      </td>
                      <td className="px-3 py-3">
                        {a.instructions ? (
                          <Badge className="bg-neo-tertiary text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                            Ready
                          </Badge>
                        ) : (
                          <Badge className="bg-neo-secondary text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                            Missing
                          </Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {state.assets.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm font-bold text-black/60">
                No assets yet.{" "}
                <Link href="/assets" className="text-neo-primary underline">
                  Add your first asset
                </Link>
              </p>
            ) : null}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-black uppercase text-black">
              <Repeat className="h-4 w-4 text-black" />
              Subscriptions
            </div>
            <p className="text-4xl font-black text-black">
              {subs.length}
              <span className="ml-2 text-sm font-bold text-black/60">
                · ~{formatCurrency(Math.round(monthlyEst))}/mo
              </span>
            </p>
            <Link href="/subscriptions">
              <Button variant="outline" size="sm" className="mt-4 w-full">
                Open tracker
              </Button>
            </Link>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-black uppercase text-black">
              <Hexagon className="h-4 w-4 text-black" />
              Crypto safeguard
            </div>
            <p className="text-sm font-bold text-black/80">
              Status:{" "}
              <span className="font-black uppercase text-black">
                {state.web3.enabled ? state.web3.status : "disabled"}
              </span>
            </p>
            <p className="mt-1 text-xs font-bold text-black/60 uppercase">
              Network: {state.web3.network}
            </p>
            <Link href="/web3">
              <Button variant="outline" size="sm" className="mt-4 w-full">
                Web3 module
              </Button>
            </Link>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-black uppercase text-black">
              <Siren className="h-4 w-4 text-black" />
              Emergency plan
            </div>
            <p className="text-sm font-bold text-black/80">
              {state.emergencyPlan?.enabled
                ? `${state.emergencyPlan.steps.length} steps configured`
                : "Not configured"}
            </p>
            <Link href="/emergency">
              <Button variant="outline" size="sm" className="mt-4 w-full">
                View plan
              </Button>
            </Link>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-black uppercase text-black">
              <Users className="h-4 w-4 text-black" />
              Trusted contacts
            </div>
            <p className="text-4xl font-black text-black">
              {state.contacts.length}
            </p>
            <Link href="/nominees">
              <Button variant="outline" size="sm" className="mt-4 w-full">
                Manage nominees
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}

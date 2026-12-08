"use client";

import { useStore } from "@/lib/store";
import { Badge, Button, Card, EmptyState, Stat } from "@/components/ui";
import { riskBadgeClass } from "@/lib/ai-engine";
import { Check, ShieldAlert, RefreshCw } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { usePageTitle } from "@/lib/usePageTitle";

export default function RisksPage() {
  usePageTitle("AI Risk Scanner");
  const { state, runRiskScan, resolveRisk } = useStore();
  const open = state.risks.filter((r) => !r.resolved);
  const resolved = state.risks.filter((r) => r.resolved);
  const critical = open.filter((r) => r.level === "critical").length;
  const high = open.filter((r) => r.level === "high").length;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase text-black">AI Risk Scanner</h1>
          <p className="mt-1 text-sm font-bold uppercase text-black/60">
            Missing nominees, instructions, subscriptions, emergency & Web3 gaps
          </p>
        </div>
        <Button onClick={runRiskScan}>
          <RefreshCw className="h-4 w-4" /> Run scan
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Open risks" value={open.length} />
        <Stat
          label="Critical"
          value={critical}
          accent={critical ? "text-rose-600" : "text-emerald-600"}
        />
        <Stat
          label="High"
          value={high}
          accent={high ? "text-orange-600" : undefined}
        />
      </div>

      {open.length === 0 ? (
        <EmptyState
          title="All clear"
          description="No open risks. Re-scan after adding assets or changing nominees."
          action={
            <Button variant="secondary" onClick={runRiskScan}>
              <ShieldAlert className="h-4 w-4" /> Rescan
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {open.map((r) => (
            <Card key={r.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 items-center justify-center border-2 border-black bg-rose-500 text-white shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={riskBadgeClass(r.level)}>
                        {r.level}
                      </Badge>
                      <Badge className="bg-white text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase">
                        {r.category}
                      </Badge>
                    </div>
                    <h3 className="mt-3 text-lg font-black uppercase text-black">{r.title}</h3>
                    <p className="mt-1 text-sm font-bold text-black/70">{r.description}</p>
                    <p className="mt-2 text-[11px] font-black uppercase text-black/40">
                      Detected {formatDate(r.createdAt)}
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => resolveRisk(r.id)}
                >
                  <Check className="h-3.5 w-3.5" /> Mark resolved
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {resolved.length > 0 ? (
        <div>
          <h2 className="mb-3 text-sm font-black uppercase text-black/60">
            Resolved ({resolved.length})
          </h2>
          <div className="space-y-3 opacity-60">
            {resolved.map((r) => (
              <Card key={r.id} className="px-5 py-3">
                <div className="flex items-center gap-2 text-sm font-bold text-black">
                  <Check className="h-5 w-5 text-emerald-600" />
                  {r.title}
                </div>
              </Card>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

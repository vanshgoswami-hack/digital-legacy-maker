"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
import { generateLegacySummaries } from "@/lib/ai-engine";
import {
  ASSET_CATEGORY_LABELS,
  CATEGORY_ICONS,
} from "@/lib/types";
import { Sparkles } from "lucide-react";
import { usePageTitle } from "@/lib/usePageTitle";

export default function PlansPage() {
  usePageTitle("AI Legacy Plans");
  const { state, generateAllPlans, generatePlanForAsset } = useStore();
  const summaries = useMemo(
    () => generateLegacySummaries(state.assets),
    [state.assets]
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Print only header */}
      <div className="hidden print:block mb-8 border-4 border-black p-6 bg-white">
        <h1 className="text-4xl font-black uppercase text-black">Digital Legacy Vault Plan</h1>
        <p className="mt-2 text-sm font-bold uppercase text-black">Generated for: {state.profile?.name || "Vault Owner"}</p>
        <p className="mt-1 text-sm font-bold uppercase text-black/60">Keep this document in a secure physical location. Do not share digitally.</p>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase text-black">AI Legacy Plans</h1>
          <p className="mt-1 text-sm font-bold uppercase text-black/60">
            Asset-specific instructions, priorities, and missing-info checks
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => window.print()} className="bg-neo-accent hover:bg-neo-accent/90">
            Export PDF
          </Button>
          <Button onClick={generateAllPlans}>
            <Sparkles className="h-4 w-4" /> Generate all plans
          </Button>
        </div>
      </div>

      {summaries.length === 0 ? (
        <EmptyState
          title="No assets to plan"
          description="Add assets first, then let AI generate legacy instructions."
        />
      ) : (
        <div className="space-y-4">
          {summaries.map((s) => (
            <Card key={s.assetId} className="p-5 print:break-inside-avoid print:shadow-none print:border-4 print:mb-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {CATEGORY_ICONS[s.category]}
                  </span>
                  <div>
                    <h3 className="font-black uppercase text-black">{s.assetName}</h3>
                    <p className="text-xs font-bold text-black/60">
                      {ASSET_CATEGORY_LABELS[s.category]} · suggested:{" "}
                      {s.suggestedAction}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={
                      s.priority === "critical"
                        ? "bg-rose-400 border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase"
                        : s.priority === "high"
                          ? "bg-orange-400 border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase"
                          : "bg-white border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase"
                    }
                  >
                    {s.priority}
                  </Badge>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => generatePlanForAsset(s.assetId)}
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Refresh
                  </Button>
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="md:col-span-2">
                  <p className="mb-2 text-xs font-black uppercase tracking-wider text-black/60">
                    Action checklist
                  </p>
                  <ol className="list-decimal space-y-1.5 pl-4 text-sm font-bold text-black/80">
                    {s.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="mb-2 text-xs font-black uppercase tracking-wider text-black/60">
                    Missing information
                  </p>
                  {s.missingInfo.length ? (
                    <ul className="space-y-1.5">
                      {s.missingInfo.map((m, i) => (
                        <li
                          key={i}
                          className="border-2 border-black bg-amber-400 px-2.5 py-1.5 text-xs font-bold text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs font-black uppercase text-emerald-600">
                      Looking complete ✓
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

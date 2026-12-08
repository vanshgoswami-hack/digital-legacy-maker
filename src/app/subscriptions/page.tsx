"use client";

import { useStore } from "@/lib/store";
import { Badge, Button, Card, EmptyState, Stat } from "@/components/ui";
import { suggestSubscriptionAction } from "@/lib/ai-engine";
import type { SubscriptionAction } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { Repeat } from "lucide-react";
import { usePageTitle } from "@/lib/usePageTitle";

const ACTIONS: SubscriptionAction[] = ["keep", "transfer", "cancel", "review"];

const ACTION_STYLE: Record<SubscriptionAction, string> = {
  keep: "bg-emerald-400 text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase",
  transfer: "bg-sky-400 text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase",
  cancel: "bg-rose-400 text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase",
  review: "bg-amber-400 text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase",
};

export default function SubscriptionsPage() {
  usePageTitle("Subscription Tracker");
  const { state, setSubscriptionAction } = useStore();
  const subs = state.assets.filter((a) => a.category === "subscription");

  const monthlyEst = subs.reduce((sum, s) => {
    const c = s.estimatedCost ?? 0;
    if (s.billingCycle === "yearly") return sum + c / 12;
    if (s.billingCycle === "weekly") return sum + c * 4;
    return sum + c;
  }, 0);

  const counts = ACTIONS.reduce(
    (acc, a) => {
      acc[a] = subs.filter((s) => s.subscriptionAction === a).length;
      return acc;
    },
    {} as Record<SubscriptionAction, number>
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-4xl font-black uppercase text-black">Subscription Tracker</h1>
        <p className="mt-1 text-sm font-bold uppercase text-black/60">
          AI classifies Keep · Transfer · Cancel · Review for legacy handling
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Stat
          label="Subscriptions"
          value={subs.length}
          hint={`~${formatCurrency(Math.round(monthlyEst))}/mo est.`}
        />
        {ACTIONS.map((a) => (
          <Stat
            key={a}
            label={a}
            value={counts[a]}
            accent={
              a === "cancel"
                ? "text-rose-600"
                : a === "keep"
                  ? "text-emerald-600"
                  : undefined
            }
          />
        ))}
      </div>

      {subs.length === 0 ? (
        <EmptyState
          title="No subscriptions catalogued"
          description="Add assets with category “Subscription” to track recurring services."
        />
      ) : (
        <div className="grid gap-4">
          {subs.map((s) => {
            const suggestion = suggestSubscriptionAction(s);
            return (
              <Card key={s.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center border-2 border-black bg-cyan-400 text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                      <Repeat className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-black uppercase text-black">{s.name}</h3>
                      <p className="text-xs font-bold text-black/60">
                        {s.provider ?? "Unknown provider"}
                        {s.billingCycle ? ` · ${s.billingCycle}` : ""}
                        {s.estimatedCost != null
                          ? ` · ${formatCurrency(s.estimatedCost, s.currency ?? "INR")}`
                          : ""}
                      </p>
                      <p className="mt-2 max-w-xl text-xs font-bold uppercase text-black/40">
                        AI hint: {suggestion.reason}
                      </p>
                    </div>
                  </div>
                  <Badge
                    className={
                      ACTION_STYLE[s.subscriptionAction ?? "review"]
                    }
                  >
                    {(s.subscriptionAction ?? "review").toUpperCase()}
                  </Badge>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ACTIONS.map((action) => (
                    <Button
                      key={action}
                      size="sm"
                      variant={
                        s.subscriptionAction === action
                          ? "primary"
                          : "outline"
                      }
                      onClick={() => setSubscriptionAction(s.id, action)}
                    >
                      {action}
                    </Button>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

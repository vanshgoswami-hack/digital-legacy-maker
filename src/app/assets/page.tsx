"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Label,
  Select,
  TextArea,
} from "@/components/ui";
import {
  ASSET_CATEGORY_LABELS,
  CATEGORY_ICONS,
  type AssetCategory,
  type AssetPriority,
} from "@/lib/types";
import { Plus, Trash2, Sparkles, X } from "lucide-react";
import { usePageTitle } from "@/lib/usePageTitle";

const CATEGORIES: AssetCategory[] = [
  "banking",
  "social",
  "email",
  "cloud",
  "subscription",
  "domain",
  "crypto",
  "other",
];

const PRIORITIES: AssetPriority[] = ["critical", "high", "medium", "low"];

export default function AssetsPage() {
  usePageTitle("Digital Assets");
  const {
    state,
    addAsset,
    deleteAsset,
    generatePlanForAsset,
    assignNominee,
  } = useStore();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<AssetCategory | "all">("all");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    category: "cloud" as AssetCategory,
    provider: "",
    accountHint: "",
    description: "",
    priority: "medium" as AssetPriority,
    url: "",
    billingCycle: "monthly" as "monthly" | "yearly" | "weekly" | "other",
    estimatedCost: "",
    network: "Polygon Amoy",
    walletLabel: "",
  });

  const filtered = useMemo(
    () =>
      filter === "all"
        ? state.assets
        : state.assets.filter((a) => a.category === filter),
    [state.assets, filter]
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addAsset({
      name: form.name.trim(),
      category: form.category,
      provider: form.provider || undefined,
      accountHint: form.accountHint || undefined,
      description: form.description || undefined,
      priority: form.priority,
      url: form.url || undefined,
      billingCycle:
        form.category === "subscription" ? form.billingCycle : undefined,
      estimatedCost:
        form.category === "subscription" && form.estimatedCost
          ? Number(form.estimatedCost)
          : undefined,
      network: form.category === "crypto" ? form.network : undefined,
      walletLabel: form.category === "crypto" ? form.walletLabel : undefined,
    });
    setForm({
      name: "",
      category: "cloud",
      provider: "",
      accountHint: "",
      description: "",
      priority: "medium",
      url: "",
      billingCycle: "monthly",
      estimatedCost: "",
      network: "Polygon Amoy",
      walletLabel: "",
    });
    setOpen(false);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase text-black">Digital assets</h1>
          <p className="mt-1 text-sm font-bold text-black/60">
            Metadata only — never enter passwords, seeds, or private keys
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> Add asset
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`border-2 border-black px-3 py-1 text-xs font-bold uppercase transition ${
            filter === "all"
              ? "bg-neo-primary text-white shadow-neo"
              : "bg-white text-black hover:bg-neo-secondary"
          }`}
        >
          All ({state.assets.length})
        </button>
        {CATEGORIES.map((c) => {
          const n = state.assets.filter((a) => a.category === c).length;
          if (!n && filter !== c) return null;
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`border-2 border-black px-3 py-1 text-xs font-bold uppercase transition ${
                filter === c
                  ? "bg-neo-primary text-white shadow-neo"
                  : "bg-white text-black hover:bg-neo-secondary"
              }`}
            >
              {CATEGORY_ICONS[c]} {ASSET_CATEGORY_LABELS[c]} ({n})
            </button>
          );
        })}
      </div>

      {open ? (
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between border-b-4 border-black pb-4">
            <h2 className="text-xl font-black uppercase text-black">Add asset metadata</h2>
            <button onClick={() => setOpen(false)} className="text-black hover:text-rose-500">
              <X className="h-6 w-6" />
            </button>
          </div>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label>Name *</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Google Drive, HDFC Savings"
                required
              />
            </div>
            <div>
              <Label>Category</Label>
              <Select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as AssetCategory,
                  })
                }
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {ASSET_CATEGORY_LABELS[c]}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Priority</Label>
              <Select
                value={form.priority}
                onChange={(e) =>
                  setForm({
                    ...form,
                    priority: e.target.value as AssetPriority,
                  })
                }
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Provider</Label>
              <Input
                value={form.provider}
                onChange={(e) =>
                  setForm({ ...form, provider: e.target.value })
                }
                placeholder="Bank / platform name"
              />
            </div>
            <div>
              <Label>Account hint (non-sensitive)</Label>
              <Input
                value={form.accountHint}
                onChange={(e) =>
                  setForm({ ...form, accountHint: e.target.value })
                }
                placeholder="Last 4 digits, @handle, label…"
              />
            </div>
            {form.category === "subscription" ? (
              <>
                <div>
                  <Label>Billing cycle</Label>
                  <Select
                    value={form.billingCycle}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        billingCycle: e.target.value as typeof form.billingCycle,
                      })
                    }
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="weekly">Weekly</option>
                    <option value="other">Other</option>
                  </Select>
                </div>
                <div>
                  <Label>Estimated cost</Label>
                  <Input
                    type="number"
                    value={form.estimatedCost}
                    onChange={(e) =>
                      setForm({ ...form, estimatedCost: e.target.value })
                    }
                    placeholder="649"
                  />
                </div>
              </>
            ) : null}
            {form.category === "crypto" ? (
              <>
                <div>
                  <Label>Network</Label>
                  <Input
                    value={form.network}
                    onChange={(e) =>
                      setForm({ ...form, network: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Wallet label</Label>
                  <Input
                    value={form.walletLabel}
                    onChange={(e) =>
                      setForm({ ...form, walletLabel: e.target.value })
                    }
                    placeholder="Cold storage note — NO seed phrase"
                  />
                </div>
              </>
            ) : null}
            <div className="sm:col-span-2">
              <Label>Notes / description</Label>
              <TextArea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="What should a nominee know? (no secrets)"
              />
            </div>
            <div className="sm:col-span-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-200/90">
              ⚠️ Do not enter passwords, seed phrases, private keys, OTPs, or
              recovery codes. This demo cannot detect or block secrets in free-text
              fields. Saved details stay in this browser&apos;s local storage; optional
              AI plan generation sends asset metadata to Google.
            </div>
            <div className="sm:col-span-2 flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Save asset + AI plan</Button>
            </div>
          </form>
        </Card>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          title="No assets in this view"
          description="Add banking, social, cloud, subscriptions, domains, or crypto wallet metadata."
          action={
            <Button onClick={() => setOpen(true)}>
              <Plus className="h-4 w-4" /> Add asset
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((a) => {
            const contact = state.contacts.find((c) => c.id === a.nomineeId);
            return (
              <Card key={a.id} className="overflow-hidden">
                <div className="flex items-start justify-between gap-3 border-b-4 border-black bg-white px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{CATEGORY_ICONS[a.category]}</span>
                    <div>
                      <h3 className="font-bold uppercase text-black">{a.name}</h3>
                      <p className="text-xs font-bold text-black/60">
                        {ASSET_CATEGORY_LABELS[a.category]}
                        {a.provider ? ` · ${a.provider}` : ""}
                        {a.accountHint ? ` · ${a.accountHint}` : ""}
                      </p>
                    </div>
                  </div>
                  <Badge
                    className={
                      a.priority === "critical"
                        ? "bg-rose-500/15 text-rose-300 ring-rose-500/30"
                        : a.priority === "high"
                          ? "bg-orange-500/15 text-orange-300 ring-orange-500/30"
                          : "bg-slate-500/15 text-slate-300 ring-slate-500/30"
                    }
                  >
                    {a.priority}
                  </Badge>
                </div>
                <div className="space-y-3 bg-white px-5 py-4 text-sm">
                  {a.description ? (
                    <p className="font-medium text-black/80">{a.description}</p>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="uppercase text-black/60">Nominee:</span>
                    <Select
                      className="w-auto min-w-[160px] py-1"
                      value={a.nomineeId ?? ""}
                      onChange={(e) =>
                        assignNominee(a.id, e.target.value || null)
                      }
                    >
                      <option value="">Unassigned</option>
                      {state.contacts.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </Select>
                    {contact ? (
                      <span className="text-emerald-600">{contact.relationship}</span>
                    ) : null}
                  </div>
                  <div className="mt-4 border-t-2 border-black/10 pt-4">
                    <p className="mb-2 text-xs font-black uppercase tracking-wider text-black">
                      AI instructions
                    </p>
                    {a.instructions ? (
                      <ol className="list-decimal space-y-1 pl-4 text-xs font-bold text-black/70">
                        {a.instructions.steps.slice(0, 3).map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                        {a.instructions.steps.length > 3 ? (
                          <li className="text-black/50">
                            +{a.instructions.steps.length - 3} more…
                          </li>
                        ) : null}
                      </ol>
                    ) : (
                      <p className="text-xs font-bold text-rose-500">No plan yet</p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => generatePlanForAsset(a.id)}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Regenerate AI plan
                    </Button>
                    {confirmDelete === a.id ? (
                      <>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => { deleteAsset(a.id); setConfirmDelete(null); }}
                        >
                          Confirm delete
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setConfirmDelete(null)}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setConfirmDelete(a.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

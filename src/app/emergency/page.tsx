"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import {
  Button,
  Card,
  CardHeader,
  EmptyState,
  Select,
  TextArea,
  Label,
} from "@/components/ui";
import { Siren, Sparkles } from "lucide-react";
import { usePageTitle } from "@/lib/usePageTitle";

export default function EmergencyPage() {
  usePageTitle("Emergency Plan");
  const { state, buildEmergencyPlan, updateEmergencyPlan } = useStore();
  const plan = state.emergencyPlan;
  // Buffer notes locally; only persist to store on blur to avoid recalc on every keystroke
  const [notesBuffer, setNotesBuffer] = useState(plan?.notes ?? "");

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase text-black">AI Emergency Plan</h1>
          <p className="mt-1 text-sm font-bold uppercase text-black/60">
            What should happen if you are temporarily unavailable
          </p>
        </div>
        <Button
          onClick={() =>
            buildEmergencyPlan(plan?.primaryContactId ?? state.contacts[0]?.id)
          }
        >
          <Sparkles className="h-4 w-4" /> Generate with AI
        </Button>
      </div>

      {!plan ? (
        <EmptyState
          title="No emergency plan yet"
          description="Generate a structured playbook from your assets and trusted contacts."
          action={
            <Button onClick={() => buildEmergencyPlan()}>
              <Siren className="h-4 w-4" /> Create emergency plan
            </Button>
          }
        />
      ) : (
        <>
          <Card className="p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Primary trusted contact</Label>
                <Select
                  value={plan.primaryContactId ?? ""}
                  onChange={(e) =>
                    updateEmergencyPlan({
                      primaryContactId: e.target.value || null,
                    })
                  }
                >
                  <option value="">— Select —</option>
                  {state.contacts.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.relationship})
                    </option>
                  ))}
                </Select>
              </div>
              <div className="flex items-end">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-bold uppercase text-black">
                  <input
                    type="checkbox"
                    checked={plan.enabled}
                    onChange={(e) =>
                      updateEmergencyPlan({ enabled: e.target.checked })
                    }
                    className="h-5 w-5 rounded-none border-2 border-black bg-white checked:bg-neo-primary focus:ring-0"
                  />
                  Emergency plan enabled
                </label>
              </div>
              <div className="sm:col-span-2">
                <Label>Notes</Label>
                <TextArea
                  value={notesBuffer}
                  onChange={(e) => setNotesBuffer(e.target.value)}
                  onBlur={() => updateEmergencyPlan({ notes: notesBuffer })}
                  placeholder="Add any custom instructions for your nominees…"
                />
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Playbook steps"
              subtitle={
                plan.generatedByAI
                  ? "AI-generated · review and customize"
                  : "Custom plan"
              }
            />
            <ol className="space-y-3 px-5 py-5">
              {plan.steps.map((step, i) => (
                <li
                  key={i}
                  className="flex gap-4 border-4 border-black bg-white p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-neo-primary text-lg font-black text-white shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    {i + 1}
                  </span>
                  <p className="text-base font-bold leading-relaxed text-black/90">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="border-4 border-black bg-rose-400 p-5 text-sm text-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            <div className="flex gap-3">
              <Siren className="h-6 w-6 shrink-0 text-black" />
              <div>
                <p className="font-black uppercase text-black">
                  How nominees should use this
                </p>
                <p className="mt-1 text-xs font-bold text-black/70 uppercase">
                  Trusted contacts receive a handover notification (demo:
                  in-app). They follow these steps and per-asset AI
                  instructions. They should never be asked to paste passwords
                  into this product — credentials stay offline / with the
                  owner&apos;s existing vault.
                </p>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Label,
  Select,
} from "@/components/ui";
import { ASSET_CATEGORY_LABELS, CATEGORY_ICONS } from "@/lib/types";
import { Plus, Trash2, UserPlus } from "lucide-react";
import { usePageTitle } from "@/lib/usePageTitle";

export default function NomineesPage() {
  usePageTitle("Nominees & Contacts");
  const { state, addContact, deleteContact, assignNominee } = useStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    relationship: "Family",
    phone: "",
  });
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addContact({
      name: form.name.trim(),
      email: form.email.trim(),
      relationship: form.relationship,
      phone: form.phone || undefined,
    });
    setForm({ name: "", email: "", relationship: "Family", phone: "" });
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-4xl font-black uppercase text-black">
          Nominees & trusted contacts
        </h1>
        <p className="mt-1 text-sm font-bold text-black/60">
          Permissions model: Notify · View instructions · Handover
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-1">
          <div className="mb-4 flex items-center gap-2 font-black uppercase text-black border-b-4 border-black pb-2">
            <UserPlus className="h-5 w-5 text-black" />
            Add contact
          </div>
          <form onSubmit={submit} className="space-y-3">
            <div>
              <Label>Name *</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label>Email *</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <Label>Relationship</Label>
              <Select
                value={form.relationship}
                onChange={(e) =>
                  setForm({ ...form, relationship: e.target.value })
                }
              >
                <option>Family</option>
                <option>Spouse</option>
                <option>Sibling</option>
                <option>Parent</option>
                <option>Close friend</option>
                <option>Lawyer</option>
                <option>Colleague</option>
                <option>Other</option>
              </Select>
            </div>
            <div>
              <Label>Phone (optional)</Label>
              <Input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <Button type="submit" className="w-full">
              <Plus className="h-4 w-4" /> Save contact
            </Button>
          </form>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="border-b-4 border-black bg-white px-5 py-4">
              <h2 className="text-xl font-black uppercase text-black">
                Contacts ({state.contacts.length})
              </h2>
            </div>
            {state.contacts.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  title="No trusted contacts yet"
                  description="Add a family member or nominee to enable handover workflows."
                />
              </div>
            ) : (
              <div className="divide-y-4 divide-black">
                {state.contacts.map((c) => {
                  const assigned = state.assets.filter(
                    (a) => a.nomineeId === c.id
                  );
                  return (
                    <div
                      key={c.id}
                      className="flex flex-wrap items-start justify-between gap-3 bg-white px-5 py-4"
                    >
                      <div>
                        <p className="font-bold uppercase text-black">{c.name}</p>
                        <p className="text-xs font-bold text-black/60">
                          {c.email}
                          {c.phone ? ` · ${c.phone}` : ""}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <Badge className="bg-neo-primary text-white">
                            {c.relationship}
                          </Badge>
                          <Badge className="bg-white text-black">
                            Notify
                          </Badge>
                          <Badge className="bg-white text-black">
                            View instructions
                          </Badge>
                          <Badge className="bg-emerald-400 text-black">
                            Handover
                          </Badge>
                        </div>
                        {assigned.length ? (
                          <p className="mt-3 text-xs font-bold text-black/50 uppercase">
                            Assigned to:{" "}
                            {assigned.map((a) => a.name).join(", ")}
                          </p>
                        ) : (
                          <p className="mt-3 text-xs font-bold text-rose-500 uppercase">
                            Not assigned to any asset yet
                          </p>
                        )}
                      </div>
                      {confirmDelete === c.id ? (
                        <>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => { deleteContact(c.id); setConfirmDelete(null); }}
                          >
                            Confirm remove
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
                          onClick={() => setConfirmDelete(c.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          <Card className="overflow-hidden">
            <div className="border-b-4 border-black bg-white px-5 py-4">
              <h2 className="text-xl font-black uppercase text-black">
                Asset → trusted contact matrix
              </h2>
              <p className="text-xs font-bold text-black/60 mt-1 uppercase">
                Assign who should be notified for each asset
              </p>
            </div>
            <div className="overflow-x-auto bg-white">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b-4 border-black bg-neo-tertiary text-xs font-black uppercase text-black">
                    <th className="px-5 py-3 border-r-4 border-black">Asset</th>
                    <th className="px-3 py-3 border-r-4 border-black">Trusted contact</th>
                    <th className="px-3 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {state.assets.map((a) => (
                    <tr key={a.id} className="border-b-4 border-black font-bold uppercase text-black">
                      <td className="px-5 py-3 border-r-4 border-black">
                        <span className="mr-2 text-xl">{CATEGORY_ICONS[a.category]}</span>
                        {a.name}
                        <span className="ml-2 text-[11px] text-black/50">
                          {ASSET_CATEGORY_LABELS[a.category]}
                        </span>
                      </td>
                      <td className="px-3 py-3 border-r-4 border-black">
                        <Select
                          className="max-w-xs py-1.5"
                          value={a.nomineeId ?? ""}
                          onChange={(e) =>
                            assignNominee(a.id, e.target.value || null)
                          }
                        >
                          <option value="">— Select —</option>
                          {state.contacts.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </Select>
                      </td>
                      <td className="px-3 py-3">
                        <Badge
                          className={
                            a.nomineeId
                              ? "bg-emerald-400 text-black"
                              : "bg-amber-400 text-black"
                          }
                        >
                          {a.nomineeId ? "Assigned" : "Pending"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {state.assets.length === 0 ? (
                <p className="px-5 py-6 text-center text-sm font-bold uppercase text-black/60">
                  Add assets to assign nominees.
                </p>
              ) : null}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

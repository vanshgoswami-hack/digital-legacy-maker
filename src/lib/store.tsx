"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  AppNotification,
  AppState,
  Asset,
  AssetCategory,
  AssetPriority,
  EmergencyPlan,
  SubscriptionAction,
  TrustedContact,
  Web3Safeguard,
} from "./types";
import {
  computeReadinessScore,
  generateAssetPlan,
  generateEmergencyPlan,
  scanRisks,
  suggestSubscriptionAction,
} from "./ai-engine";
import { createDemoState, createEmptyState } from "./demo-data";
import { uid } from "./utils";

// Tracks titles of risks the user explicitly resolved — persists across recalc
type ResolvedSet = Set<string>;
const resolvedTitles: ResolvedSet = new Set();

const STORAGE_KEY = "dlm_state_v1";

type StoreContextValue = {
  state: AppState;
  hydrated: boolean;
  loginDemo: (profile?: { name: string; email: string }) => void;
  logout: () => void;
  loadDemoData: () => void;
  resetAll: () => void;
  addAsset: (input: {
    name: string;
    category: AssetCategory;
    provider?: string;
    accountHint?: string;
    description?: string;
    priority: AssetPriority;
    url?: string;
    billingCycle?: Asset["billingCycle"];
    estimatedCost?: number;
    currency?: string;
    network?: string;
    walletLabel?: string;
  }) => Asset;
  updateAsset: (id: string, patch: Partial<Asset>) => void;
  deleteAsset: (id: string) => void;
  generatePlanForAsset: (id: string) => Promise<void>;
  generateAllPlans: () => Promise<void>;
  addContact: (input: Omit<TrustedContact, "id" | "createdAt">) => TrustedContact;
  updateContact: (id: string, patch: Partial<TrustedContact>) => void;
  deleteContact: (id: string) => void;
  assignNominee: (assetId: string, contactId: string | null) => void;
  setSubscriptionAction: (assetId: string, action: SubscriptionAction) => void;
  runRiskScan: () => void;
  resolveRisk: (riskId: string) => void;
  buildEmergencyPlan: (primaryContactId?: string | null) => void;
  updateEmergencyPlan: (patch: Partial<EmergencyPlan>) => void;
  enableWeb3: (opts?: Partial<Web3Safeguard>) => void;
  disableWeb3: () => void;
  web3CheckIn: () => void;
  simulateWeb3Inactivity: (days: number) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  pushNotification: (n: Omit<AppNotification, "id" | "createdAt" | "read">) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function recalc(state: AppState): AppState {
  const risks = scanRisks(
    state.assets,
    state.contacts,
    state.emergencyPlan,
    state.web3
  );
  // Preserve manually-resolved risks by title (module-level Set survives re-renders)
  const merged = risks.map((r) =>
    resolvedTitles.has(r.title) ? { ...r, resolved: true } : r
  );
  const readinessScore = computeReadinessScore({
    assets: state.assets,
    contacts: state.contacts,
    risks: merged,
    emergencyPlan: state.emergencyPlan,
    web3: state.web3,
  });
  return { ...state, risks: merged, readinessScore };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(createEmptyState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        setState(recalc(parsed));
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota
    }
  }, [state, hydrated]);

  const setAndRecalc = useCallback((updater: (s: AppState) => AppState) => {
    setState((prev) => recalc(updater(prev)));
  }, []);

  const pushNotification = useCallback(
    (n: Omit<AppNotification, "id" | "createdAt" | "read">) => {
      setState((prev) => ({
        ...prev,
        notifications: [
          {
            ...n,
            id: uid("notif"),
            createdAt: new Date().toISOString(),
            read: false,
          },
          ...prev.notifications,
        ].slice(0, 50),
      }));
    },
    []
  );

  const value = useMemo<StoreContextValue>(() => {
    return {
      state,
      hydrated,
      loginDemo: (profile) => {
        const demo = createDemoState();
        if (profile) {
          demo.profile = {
            ...demo.profile!,
            name: profile.name || demo.profile!.name,
            email: profile.email || demo.profile!.email,
          };
        }
        setState(recalc(demo));
      },
      logout: () => {
        setState(createEmptyState());
        localStorage.removeItem(STORAGE_KEY);
      },
      loadDemoData: () => {
        setState(recalc(createDemoState()));
        pushNotification({
          type: "system",
          title: "Demo data loaded",
          message: "Sample assets, contacts, and AI plans are ready for the pitch.",
        });
      },
      resetAll: () => {
        const empty = createEmptyState();
        empty.profile = state.profile;
        empty.onboardingComplete = !!state.profile;
        setState(empty);
      },
      addAsset: (input) => {
        const now = new Date().toISOString();
        const base: Asset = {
          id: uid("asset"),
          name: input.name,
          category: input.category,
          provider: input.provider,
          accountHint: input.accountHint,
          description: input.description,
          priority: input.priority,
          url: input.url,
          billingCycle: input.billingCycle,
          estimatedCost: input.estimatedCost,
          currency: input.currency ?? "INR",
          network: input.network,
          walletLabel: input.walletLabel,
          nomineeId: null,
          nominationStatus: "none",
          instructions: null,
          hasWeb3Safeguard: false,
          createdAt: now,
          updatedAt: now,
        };
        const withSub: Asset =
          base.category === "subscription"
            ? {
                ...base,
                subscriptionAction: suggestSubscriptionAction(base).action,
              }
            : base;
        const asset: Asset = {
          ...withSub,
          instructions: generateAssetPlan(withSub),
        };
        setAndRecalc((s) => ({ ...s, assets: [asset, ...s.assets] }));
        return asset;
      },
      updateAsset: (id, patch) => {
        setAndRecalc((s) => ({
          ...s,
          assets: s.assets.map((a) =>
            a.id === id
              ? { ...a, ...patch, updatedAt: new Date().toISOString() }
              : a
          ),
        }));
      },
      deleteAsset: (id) => {
        setAndRecalc((s) => ({
          ...s,
          assets: s.assets.filter((a) => a.id !== id),
        }));
      },
      generatePlanForAsset: async (id) => {
        const asset = state.assets.find(a => a.id === id);
        if (!asset) return;

        let instructions;
        try {
          const res = await fetch("/api/generate-plan", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ asset }),
          });
          if (!res.ok) throw new Error("API failed");
          instructions = await res.json();
          instructions.id = uid("instr");
          instructions.generatedByAI = true;
          instructions.updatedAt = new Date().toISOString();
        } catch {
          // fallback to local engine if API fails or no key
          instructions = generateAssetPlan(asset);
        }

        setAndRecalc((s) => ({
          ...s,
          assets: s.assets.map((a) =>
            a.id === id ? { ...a, instructions, updatedAt: new Date().toISOString() } : a
          ),
        }));
        pushNotification({
          type: "system",
          title: "AI legacy plan generated",
          message: "Asset-specific instructions are ready. No secrets were requested.",
        });
      },
      generateAllPlans: async () => {
        const targetAssets = state.assets.filter(a => !a.instructions);
        for (const asset of targetAssets) {
           // We could Promise.all here, but sequential avoids rate limits on free tiers
           let instructions;
           try {
             const res = await fetch("/api/generate-plan", {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify({ asset }),
             });
             if (!res.ok) throw new Error("API failed");
             instructions = await res.json();
             instructions.id = uid("instr");
             instructions.generatedByAI = true;
             instructions.updatedAt = new Date().toISOString();
           } catch {
             instructions = generateAssetPlan(asset);
           }

           setAndRecalc((s) => ({
             ...s,
             assets: s.assets.map((a) =>
               a.id === asset.id ? { ...a, instructions, updatedAt: new Date().toISOString() } : a
             ),
           }));
        }
        pushNotification({
          type: "system",
          title: "AI generated plans for all assets",
          message: "Review each plan and assign trusted contacts where missing.",
        });
      },
      addContact: (input) => {
        const c: TrustedContact = {
          ...input,
          id: uid("contact"),
          createdAt: new Date().toISOString(),
        };
        setAndRecalc((s) => ({ ...s, contacts: [...s.contacts, c] }));
        return c;
      },
      updateContact: (id, patch) => {
        setAndRecalc((s) => ({
          ...s,
          contacts: s.contacts.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        }));
      },
      deleteContact: (id) => {
        setAndRecalc((s) => ({
          ...s,
          contacts: s.contacts.filter((c) => c.id !== id),
          assets: s.assets.map((a) =>
            a.nomineeId === id
              ? {
                  ...a,
                  nomineeId: null,
                  nominationStatus: "none" as const,
                }
              : a
          ),
          emergencyPlan:
            s.emergencyPlan?.primaryContactId === id
              ? { ...s.emergencyPlan, primaryContactId: null }
              : s.emergencyPlan,
        }));
      },
      assignNominee: (assetId, contactId) => {
        setAndRecalc((s) => ({
          ...s,
          assets: s.assets.map((a) =>
            a.id === assetId
              ? {
                  ...a,
                  nomineeId: contactId,
                  nominationStatus: contactId
                    ? ("assigned" as const)
                    : ("none" as const),
                  updatedAt: new Date().toISOString(),
                }
              : a
          ),
        }));
      },
      setSubscriptionAction: (assetId, action) => {
        setAndRecalc((s) => ({
          ...s,
          assets: s.assets.map((a) =>
            a.id === assetId
              ? {
                  ...a,
                  subscriptionAction: action,
                  updatedAt: new Date().toISOString(),
                }
              : a
          ),
        }));
      },
      runRiskScan: () => {
        setState((s) => {
          const freshRisks = scanRisks(
            s.assets,
            s.contacts,
            s.emergencyPlan,
            s.web3
          );
          const readinessScore = computeReadinessScore({
            assets: s.assets,
            contacts: s.contacts,
            risks: freshRisks,
            emergencyPlan: s.emergencyPlan,
            web3: s.web3,
          });
          return { ...s, risks: freshRisks, readinessScore };
        });
        pushNotification({
          type: "risk",
          title: "AI risk scan finished",
          message: "Open risks updated on your dashboard.",
        });
      },
      resolveRisk: (riskId) => {
        setState((s) => {
          const risk = s.risks.find((r) => r.id === riskId);
          // Persist resolution across recalc by remembering the risk title
          if (risk) resolvedTitles.add(risk.title);
          return recalc({
            ...s,
            risks: s.risks.map((r) =>
              r.id === riskId ? { ...r, resolved: true } : r
            ),
          });
        });
      },
      buildEmergencyPlan: (primaryContactId) => {
        setAndRecalc((s) => {
          const plan = generateEmergencyPlan(
            s.assets,
            s.contacts,
            primaryContactId ?? s.emergencyPlan?.primaryContactId
          );
          return { ...s, emergencyPlan: plan };
        });
        pushNotification({
          type: "system",
          title: "Emergency plan ready",
          message: "AI structured your temporary-unavailability playbook.",
        });
      },
      updateEmergencyPlan: (patch) => {
        setAndRecalc((s) => ({
          ...s,
          emergencyPlan: s.emergencyPlan
            ? {
                ...s.emergencyPlan,
                ...patch,
                updatedAt: new Date().toISOString(),
              }
            : s.emergencyPlan,
        }));
      },
      enableWeb3: (opts) => {
        setAndRecalc((s) => {
          const web3: Web3Safeguard = {
            ...s.web3,
            ...opts,
            enabled: true,
            status: "active",
            lastCheckIn: new Date().toISOString(),
            simulatedDaysInactive: 0,
            contractAddress:
              opts?.contractAddress ??
              s.web3.contractAddress ??
              `0xDLM${Math.random().toString(16).slice(2, 10)}Test`,
            network: opts?.network ?? "polygon-amoy",
          };
          const assets = s.assets.map((a) =>
            a.category === "crypto"
              ? { ...a, hasWeb3Safeguard: true }
              : a
          );
          return { ...s, web3, assets };
        });
        pushNotification({
          type: "web3",
          title: "Web3 safeguard enabled (Polygon Amoy testnet)",
          message:
            "Dead-man switch armed for demo. Check in periodically. No private keys stored.",
        });
      },
      disableWeb3: () => {
        setAndRecalc((s) => ({
          ...s,
          web3: {
            ...s.web3,
            enabled: false,
            status: "disabled",
            simulatedDaysInactive: 0,
          },
          assets: s.assets.map((a) =>
            a.category === "crypto" ? { ...a, hasWeb3Safeguard: false } : a
          ),
        }));
      },
      web3CheckIn: () => {
        setAndRecalc((s) => ({
          ...s,
          web3: {
            ...s.web3,
            lastCheckIn: new Date().toISOString(),
            simulatedDaysInactive: 0,
            status: s.web3.enabled ? "active" : "disabled",
          },
        }));
        pushNotification({
          type: "web3",
          title: "Check-in recorded",
          message: "Inactivity timer reset on the simulated smart contract.",
        });
      },
      simulateWeb3Inactivity: (days) => {
        setAndRecalc((s) => {
          if (!s.web3.enabled) return s;
          const simulatedDaysInactive = days;
          let status: Web3Safeguard["status"] = "active";
          if (days >= s.web3.inactivityDays) status = "triggered";
          else if (days >= s.web3.inactivityDays * 0.7) status = "warning";

          const next = {
            ...s,
            web3: { ...s.web3, simulatedDaysInactive, status },
          };

          if (status === "triggered") {
            const nominee = s.contacts.find(
              (c) =>
                c.id ===
                s.assets.find((a) => a.category === "crypto")?.nomineeId
            );
            next.notifications = [
              {
                id: uid("notif"),
                type: "handover",
                title: "Legacy handover workflow requires attention",
                message: nominee
                  ? `${nominee.name} should review crypto safeguard instructions. Testnet trigger fired after ${days} days inactivity.`
                  : `Crypto dead-man switch triggered after ${days} days. Assign a nominee if missing.`,
                read: false,
                createdAt: new Date().toISOString(),
                meta: { days: String(days) },
              },
              ...s.notifications,
            ];
          }
          return next;
        });
      },
      markNotificationRead: (id) => {
        setState((s) => ({
          ...s,
          notifications: s.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }));
      },
      markAllNotificationsRead: () => {
        setState((s) => ({
          ...s,
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        }));
      },
      pushNotification,
    };
  }, [state, hydrated, setAndRecalc, pushNotification]);

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

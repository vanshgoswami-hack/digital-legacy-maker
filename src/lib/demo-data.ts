import type { AppState, Asset, TrustedContact } from "./types";
import { uid } from "./utils";
import {
  computeReadinessScore,
  generateAssetPlan,
  generateEmergencyPlan,
  scanRisks,
  suggestSubscriptionAction,
} from "./ai-engine";

export function createDemoState(): AppState {
  const now = new Date().toISOString();

  const contacts: TrustedContact[] = [
    {
      id: uid("contact"),
      name: "Trusted Contact One",
      email: "contact-one@example.invalid",
      relationship: "Family contact",
      createdAt: now,
    },
    {
      id: uid("contact"),
      name: "Trusted Contact Two",
      email: "contact-two@example.invalid",
      relationship: "Friend",
      createdAt: now,
    },
  ];

  const rawAssets: Omit<Asset, "instructions" | "updatedAt">[] = [
    {
      id: uid("asset"),
      name: "Example Bank Account",
      category: "banking",
      provider: "Example Bank",
      description: "Sample banking entry; do not enter real account information.",
      priority: "critical",
      nominationStatus: "assigned",
      nomineeId: contacts[0].id,
      createdAt: now,
    },
    {
      id: uid("asset"),
      name: "Primary Email",
      category: "email",
      provider: "Example Email Provider",
      description: "Sample recovery email entry; no real address is included.",
      priority: "critical",
      nominationStatus: "assigned",
      nomineeId: contacts[0].id,
      createdAt: now,
    },
    {
      id: uid("asset"),
      name: "Cloud Storage",
      category: "cloud",
      provider: "Example Cloud Provider",
      description: "Sample cloud storage entry.",
      priority: "high",
      nominationStatus: "pending",
      nomineeId: null,
      createdAt: now,
    },
    {
      id: uid("asset"),
      name: "Social Profile",
      category: "social",
      provider: "Example Social Provider",
      description: "Sample preference: memorialize the profile.",
      priority: "medium",
      nominationStatus: "none",
      nomineeId: null,
      createdAt: now,
    },
    {
      id: uid("asset"),
      name: "Streaming Subscription",
      category: "subscription",
      provider: "Example Streaming Provider",
      billingCycle: "monthly",
      priority: "low",
      nominationStatus: "none",
      nomineeId: null,
      createdAt: now,
    },
    {
      id: uid("asset"),
      name: "Software Subscription",
      category: "subscription",
      provider: "Example Software Provider",
      billingCycle: "monthly",
      priority: "medium",
      nominationStatus: "assigned",
      nomineeId: contacts[1].id,
      description: "Work repositories",
      createdAt: now,
    },
    {
      id: uid("asset"),
      name: "example.invalid domain",
      category: "domain",
      provider: "Example Registrar",
      priority: "high",
      nominationStatus: "pending",
      nomineeId: contacts[1].id,
      createdAt: now,
    },
    {
      id: uid("asset"),
      name: "Testnet Wallet",
      category: "crypto",
      provider: "Example Wallet Provider",
      network: "Example Testnet",
      walletLabel: "Demo wallet label; no address included",
      description: "Sample testnet entry without wallet identifiers.",
      priority: "critical",
      nominationStatus: "assigned",
      nomineeId: contacts[0].id,
      hasWeb3Safeguard: false,
      createdAt: now,
    },
  ];

  const assets: Asset[] = rawAssets.map((a) => {
    const withSub =
      a.category === "subscription"
        ? {
            ...a,
            subscriptionAction: suggestSubscriptionAction(a as Asset).action,
          }
        : a;
    const instructions = generateAssetPlan(withSub as Asset);
    return {
      ...withSub,
      instructions,
      updatedAt: now,
    } as Asset;
  });

  // leave Instagram without instructions to show risk scanner value
  const instagram = assets.find((a) => a.name === "Instagram");
  if (instagram) instagram.instructions = null;

  const drive = assets.find((a) => a.name === "Google Drive");
  if (drive) drive.instructions = null;

  const emergencyPlan = generateEmergencyPlan(assets, contacts, contacts[0].id);

  const web3 = {
    enabled: false,
    network: "polygon-amoy" as const,
    inactivityDays: 30,
    lastCheckIn: now,
    status: "disabled" as const,
    simulatedDaysInactive: 0,
  };

  const risks = scanRisks(assets, contacts, emergencyPlan, web3);
  const readinessScore = computeReadinessScore({
    assets,
    contacts,
    risks,
    emergencyPlan,
    web3,
  });

  return {
    profile: {
      id: "user_demo",
      name: "Demo User",
      email: "demo@example.invalid",
      createdAt: now,
    },
    assets,
    contacts,
    risks,
    emergencyPlan,
    web3,
    notifications: [
      {
        id: uid("notif"),
        type: "system",
        title: "Welcome to Digital Legacy Maker",
        message:
          "Demo profile loaded. We never store passwords, seed phrases, or private keys.",
        read: false,
        createdAt: now,
      },
      {
        id: uid("notif"),
        type: "risk",
        title: "Risk scan complete",
        message: `${risks.filter((r) => !r.resolved).length} open risks found. Improve your readiness score by assigning nominees.`,
        read: false,
        createdAt: now,
      },
    ],
    readinessScore,
    onboardingComplete: true,
  };
}

export function createEmptyState(): AppState {
  const now = new Date().toISOString();
  return {
    profile: null,
    assets: [],
    contacts: [],
    risks: [],
    emergencyPlan: null,
    web3: {
      enabled: false,
      network: "polygon-amoy",
      inactivityDays: 30,
      lastCheckIn: now,
      status: "disabled",
      simulatedDaysInactive: 0,
    },
    notifications: [],
    readinessScore: 0,
    onboardingComplete: false,
  };
}

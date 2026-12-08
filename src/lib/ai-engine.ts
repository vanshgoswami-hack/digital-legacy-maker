import type {
  Asset,
  AssetCategory,
  EmergencyPlan,
  LegacyInstruction,
  LegacyPlanSummary,
  RiskItem,
  SubscriptionAction,
  TrustedContact,
  Web3Safeguard,
} from "./types";
import { uid } from "./utils";

/** Privacy-first rule templates — never ask for / store secrets */
const PLAN_TEMPLATES: Record<
  AssetCategory,
  { steps: string[]; missingHints: string[]; action: string }
> = {
  banking: {
    steps: [
      "Document bank name, account type, and branch/city (no account passwords).",
      "Confirm nominee already registered with the bank, or note who should be informed.",
      "List any standing instructions / auto-debits that need review.",
      "Store location of physical documents (passbook, cheque book) separately offline.",
      "Schedule a yearly review of banking nominees and instructions.",
    ],
    missingHints: [
      "Bank nominee registration status",
      "Standing instruction list",
    ],
    action: "Verify bank nominee + document handover contact",
  },
  social: {
    steps: [
      "Decide memorialization vs. deletion preference for this platform.",
      "Assign a trusted contact who knows your wishes (no password sharing in-app).",
      "Note any public content that should be preserved or removed.",
      "Disable login alerts redirect if account is inactive long-term (platform settings).",
      "Review connected apps that may keep posting after inactivity.",
    ],
    missingHints: ["Memorial vs delete preference", "Content to preserve"],
    action: "Set memorialization preference + trusted contact",
  },
  email: {
    steps: [
      "Identify this inbox as primary / secondary / archival.",
      "List recovery contacts who should be notified (not credentials).",
      "Note critical services that use this email for 2FA/recovery.",
      "Define whether inbox should be monitored, forwarded, or closed.",
      "Export important threads offline if needed before any closure.",
    ],
    missingHints: ["Primary vs secondary role", "Linked critical services"],
    action: "Map email role + linked service recovery plan",
  },
  cloud: {
    steps: [
      "Identify folders with legal, financial, or family-critical files.",
      "Select a trusted contact for access/transfer instructions.",
      "Define what should be shared, archived, or deleted.",
      "Ensure important files have an offline/encrypted backup outside this app.",
      "Review sharing links that may expire or remain public.",
    ],
    missingHints: ["Critical folder list", "Retention vs deletion policy"],
    action: "Tag critical folders + assign handover contact",
  },
  subscription: {
    steps: [
      "Confirm billing cycle and approximate cost (metadata only).",
      "Classify: Keep / Transfer / Cancel / Review after unavailability.",
      "Note cancellation URL or support channel (no login secrets).",
      "If family-shared, name who should inherit or cancel the plan.",
      "Add a calendar reminder to re-evaluate unused subscriptions quarterly.",
    ],
    missingHints: ["Keep/Transfer/Cancel decision", "Shared family users"],
    action: "Classify subscription outcome + cancellation path",
  },
  domain: {
    steps: [
      "Record registrar name and renewal date (no registrar password).",
      "Decide: renew, transfer, or let expire under legacy instructions.",
      "List DNS / hosting dependencies tied to this domain.",
      "Assign a technical contact who can handle transfer paperwork.",
      "Enable registrar lock + renewal reminders outside this system.",
    ],
    missingHints: ["Renewal date", "Transfer vs expire decision"],
    action: "Set domain fate + technical contact",
  },
  crypto: {
    steps: [
      "Record wallet label and network only — never seed phrases or private keys here.",
      "Document where offline recovery materials are stored (physical location note).",
      "Assign a crypto-aware nominee and optional on-chain safeguard.",
      "Define inactivity threshold for dead-man switch (testnet demo).",
      "Separate hot vs cold wallet instructions; keep keys offline always.",
    ],
    missingHints: [
      "Offline recovery location note",
      "Nominee wallet / safeguard",
    ],
    action: "Enable Web3 safeguard + nominee without storing keys",
  },
  other: {
    steps: [
      "Describe what this digital asset is and why it matters.",
      "Assign a trusted contact if access or closure is needed.",
      "Write clear do / don't instructions for your nominee.",
      "Note any legal or contractual constraints.",
      "Review this entry during your next legacy checkup.",
    ],
    missingHints: ["Why this asset matters", "Clear do/don't list"],
    action: "Clarify purpose + assign contact",
  },
};

const SUBSCRIPTION_RULES: {
  match: RegExp;
  action: SubscriptionAction;
  reason: string;
}[] = [
  {
    match: /netflix|spotify|youtube|prime|disney|hotstar|apple music/i,
    action: "review",
    reason: "Entertainment — confirm if family should keep or cancel.",
  },
  {
    match: /github|aws|azure|gcp|vercel|netlify|digitalocean|openai|claude/i,
    action: "transfer",
    reason: "Work/infra — may need transfer to a colleague or wind-down.",
  },
  {
    match: /gym|fitness|newsletter|magazine/i,
    action: "cancel",
    reason: "Likely personal lifestyle — default cancel unless marked keep.",
  },
  {
    match: /icloud|google one|dropbox|onedrive|notion|1password|bitwarden/i,
    action: "keep",
    reason: "Core productivity/storage — keep until handover completes.",
  },
];

export function suggestSubscriptionAction(asset: Asset): {
  action: SubscriptionAction;
  reason: string;
} {
  const hay = `${asset.name} ${asset.provider ?? ""} ${asset.description ?? ""}`;
  for (const rule of SUBSCRIPTION_RULES) {
    if (rule.match.test(hay)) return { action: rule.action, reason: rule.reason };
  }
  return {
    action: "review",
    reason: "No strong signal — review billing need with trusted contact.",
  };
}

export function generateAssetPlan(asset: Asset): LegacyInstruction {
  const tpl = PLAN_TEMPLATES[asset.category];
  const steps = [...tpl.steps];

  if (asset.category === "subscription") {
    const sug = suggestSubscriptionAction(asset);
    steps.unshift(
      `AI suggestion: mark this subscription as “${sug.action.toUpperCase()}”. ${sug.reason}`
    );
  }

  if (asset.category === "crypto" && !asset.hasWeb3Safeguard) {
    steps.push(
      "Optional: enable Polygon testnet dead-man switch for demo safeguard workflow."
    );
  }

  if (!asset.nomineeId) {
    steps.push(
      "Assign a trusted contact / nominee for this asset before marking plan complete."
    );
  }

  return {
    id: uid("instr"),
    steps,
    notes: `Personalized for “${asset.name}” (${asset.category}). No passwords or keys required.`,
    generatedByAI: true,
    updatedAt: new Date().toISOString(),
  };
}

export function generateLegacySummaries(assets: Asset[]): LegacyPlanSummary[] {
  return assets.map((asset) => {
    const tpl = PLAN_TEMPLATES[asset.category];
    const missing: string[] = [];
    if (!asset.nomineeId) missing.push("Trusted contact not assigned");
    if (!asset.instructions) missing.push("Legacy instructions missing");
    if (asset.category === "subscription" && !asset.subscriptionAction) {
      missing.push("Keep/Transfer/Cancel decision pending");
    }
    if (asset.category === "crypto" && !asset.hasWeb3Safeguard) {
      missing.push("Web3 safeguard not enabled");
    }
    missing.push(...tpl.missingHints.filter((h) => !asset.description?.includes(h)));

    const plan = asset.instructions ?? generateAssetPlan(asset);
    return {
      assetId: asset.id,
      assetName: asset.name,
      category: asset.category,
      priority: asset.priority,
      steps: plan.steps,
      missingInfo: Array.from(new Set(missing)).slice(0, 4),
      suggestedAction: tpl.action,
    };
  });
}

export function scanRisks(
  assets: Asset[],
  contacts: TrustedContact[],
  emergencyPlan: EmergencyPlan | null,
  web3: Web3Safeguard
): RiskItem[] {
  const now = new Date().toISOString();
  const risks: RiskItem[] = [];

  const criticalWithoutNominee = assets.filter(
    (a) =>
      (a.priority === "critical" || a.priority === "high") && !a.nomineeId
  );
  if (criticalWithoutNominee.length) {
    risks.push({
      id: uid("risk"),
      title: `${criticalWithoutNominee.length} important asset(s) lack a trusted contact`,
      description: criticalWithoutNominee
        .map((a) => a.name)
        .slice(0, 5)
        .join(", "),
      level: criticalWithoutNominee.some((a) => a.priority === "critical")
        ? "critical"
        : "high",
      category: "nominee",
      resolved: false,
      createdAt: now,
    });
  }

  const withoutPlan = assets.filter((a) => !a.instructions);
  if (withoutPlan.length) {
    risks.push({
      id: uid("risk"),
      title: `${withoutPlan.length} asset(s) missing legacy instructions`,
      description: "Run AI Legacy Plan Generator to fill gaps.",
      level: withoutPlan.length >= 3 ? "high" : "medium",
      category: "instructions",
      resolved: false,
      createdAt: now,
    });
  }

  const unmanagedSubs = assets.filter(
    (a) =>
      a.category === "subscription" &&
      (!a.subscriptionAction || a.subscriptionAction === "review")
  );
  if (unmanagedSubs.length) {
    risks.push({
      id: uid("risk"),
      title: `${unmanagedSubs.length} subscription(s) need Keep/Transfer/Cancel decision`,
      description: unmanagedSubs.map((a) => a.name).join(", "),
      level: "medium",
      category: "subscription",
      resolved: false,
      createdAt: now,
    });
  }

  const cryptoAssets = assets.filter((a) => a.category === "crypto");
  const cryptoNoSafeguard = cryptoAssets.filter((a) => !a.hasWeb3Safeguard);
  if (cryptoNoSafeguard.length) {
    risks.push({
      id: uid("risk"),
      assetId: cryptoNoSafeguard[0]?.id,
      title: "Crypto assets without Web3 safeguard",
      description:
        "Enable Polygon testnet dead-man switch for demo handover workflow. Never store seed phrases here.",
      level: "high",
      category: "crypto",
      resolved: false,
      createdAt: now,
    });
  }

  if (contacts.length === 0) {
    risks.push({
      id: uid("risk"),
      title: "No trusted contacts added",
      description: "Add at least one family member or nominee to enable handover.",
      level: "critical",
      category: "nominee",
      resolved: false,
      createdAt: now,
    });
  }

  if (!emergencyPlan?.enabled || !emergencyPlan.steps.length) {
    risks.push({
      id: uid("risk"),
      title: "Emergency plan incomplete",
      description:
        "Define what should happen if you are temporarily unavailable.",
      level: "high",
      category: "emergency",
      resolved: false,
      createdAt: now,
    });
  }

  if (web3.enabled && web3.status === "warning") {
    risks.push({
      id: uid("risk"),
      title: "Web3 inactivity approaching threshold",
      description: `Simulated inactivity ${web3.simulatedDaysInactive ?? 0}/${web3.inactivityDays} days.`,
      level: "high",
      category: "web3",
      resolved: false,
      createdAt: now,
    });
  }

  if (web3.enabled && web3.status === "triggered") {
    risks.push({
      id: uid("risk"),
      title: "Dead-man switch TRIGGERED (testnet demo)",
      description: "Nominee workflow should be notified for crypto safeguard.",
      level: "critical",
      category: "web3",
      resolved: false,
      createdAt: now,
    });
  }

  if (assets.length === 0) {
    risks.push({
      id: uid("risk"),
      title: "No digital assets catalogued",
      description: "Add banking, social, cloud, subscriptions, or crypto metadata.",
      level: "high",
      category: "catalog",
      resolved: false,
      createdAt: now,
    });
  }

  return risks;
}

export function computeReadinessScore(input: {
  assets: Asset[];
  contacts: TrustedContact[];
  risks: RiskItem[];
  emergencyPlan: EmergencyPlan | null;
  web3: Web3Safeguard;
}): number {
  const { assets, contacts, risks, emergencyPlan, web3 } = input;
  if (assets.length === 0 && contacts.length === 0) return 0;

  let score = 0;
  const weights = {
    catalog: 20,
    nominees: 25,
    instructions: 25,
    emergency: 15,
    risks: 10,
    web3: 5,
  };

  // Catalog completeness
  const cats = new Set(assets.map((a) => a.category));
  score += Math.min(weights.catalog, (cats.size / 5) * weights.catalog);
  if (assets.length >= 3) score += 2;
  if (assets.length >= 6) score += 3;

  // Nominees
  if (contacts.length > 0) score += 8;
  const withNominee = assets.filter((a) => a.nomineeId).length;
  if (assets.length > 0) {
    score += (withNominee / assets.length) * (weights.nominees - 8);
  }

  // Instructions
  const withInstr = assets.filter((a) => a.instructions).length;
  if (assets.length > 0) {
    score += (withInstr / assets.length) * weights.instructions;
  }

  // Emergency
  if (emergencyPlan?.enabled && emergencyPlan.steps.length >= 3) {
    score += weights.emergency;
  } else if (emergencyPlan?.steps.length) {
    score += weights.emergency * 0.4;
  }

  // Risk penalty / bonus
  const open = risks.filter((r) => !r.resolved);
  const critical = open.filter((r) => r.level === "critical").length;
  const high = open.filter((r) => r.level === "high").length;
  let riskPts = weights.risks;
  riskPts -= critical * 4 + high * 2 + open.length * 0.5;
  score += Math.max(0, riskPts);

  // Web3 optional bonus
  const hasCrypto = assets.some((a) => a.category === "crypto");
  if (!hasCrypto) {
    score += weights.web3; // N/A full marks
  } else if (web3.enabled && web3.status === "active") {
    score += weights.web3;
  } else if (web3.enabled) {
    score += weights.web3 * 0.4;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function generateEmergencyPlan(
  assets: Asset[],
  contacts: TrustedContact[],
  primaryContactId?: string | null
): EmergencyPlan {
  const primary =
    contacts.find((c) => c.id === primaryContactId) ?? contacts[0];
  const critical = assets.filter(
    (a) => a.priority === "critical" || a.priority === "high"
  );
  const subs = assets.filter((a) => a.category === "subscription");
  const crypto = assets.filter((a) => a.category === "crypto");

  const steps = [
    primary
      ? `Contact primary trusted person: ${primary.name} (${primary.email}).`
      : "Add and contact a primary trusted person immediately.",
    "Confirm the user is temporarily unavailable and begin the emergency checklist (do not request passwords in chat).",
    critical.length
      ? `Review critical assets first: ${critical
          .map((a) => a.name)
          .slice(0, 5)
          .join(", ")}.`
      : "Review the asset catalog and identify critical accounts.",
    "Follow asset-specific legacy instructions on the dashboard for each item.",
    subs.length
      ? `Handle subscriptions (${subs.length}): pause/cancel/transfer per AI classification — avoid surprise charges.`
      : "Check for any recurring subscriptions that should be paused.",
    crypto.length
      ? "Follow crypto safeguard rules: check dead-man switch status; never enter seed phrases into this app."
      : "If crypto wallets exist offline, follow offline recovery location notes only.",
    "Log actions taken and notify other nominees of progress.",
    "When the owner returns, require a check-in to reset timers and review the plan.",
  ];

  return {
    id: uid("emerg"),
    enabled: true,
    primaryContactId: primary?.id ?? null,
    steps,
    notes:
      "AI-generated emergency plan. Privacy-first: no credentials are stored or requested by the platform.",
    generatedByAI: true,
    updatedAt: new Date().toISOString(),
  };
}

export function readinessLabel(score: number): {
  label: string;
  color: string;
} {
  if (score >= 85) return { label: "Excellent", color: "text-emerald-600" };
  if (score >= 70) return { label: "Strong", color: "text-cyan-600" };
  if (score >= 50) return { label: "Getting there", color: "text-amber-600" };
  if (score >= 25) return { label: "At risk", color: "text-orange-600" };
  return { label: "Critical gaps", color: "text-rose-600" };
}

export function riskBadgeClass(level: string): string {
  switch (level) {
    case "critical":
      return "bg-rose-400 border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase";
    case "high":
      return "bg-orange-400 border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase";
    case "medium":
      return "bg-amber-400 border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase";
    case "low":
      return "bg-sky-400 border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase";
    default:
      return "bg-white border-2 border-black text-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase";
  }
}

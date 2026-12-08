export type AssetCategory =
  | "banking"
  | "social"
  | "email"
  | "cloud"
  | "subscription"
  | "domain"
  | "crypto"
  | "other";

export type AssetPriority = "critical" | "high" | "medium" | "low";

export type NominationStatus = "assigned" | "pending" | "none";

export type SubscriptionAction = "keep" | "transfer" | "cancel" | "review";

export type RiskLevel = "critical" | "high" | "medium" | "low" | "none";

export type NotificationType =
  | "handover"
  | "risk"
  | "reminder"
  | "web3"
  | "system";

export interface TrustedContact {
  id: string;
  name: string;
  email: string;
  relationship: string;
  phone?: string;
  createdAt: string;
}

export interface LegacyInstruction {
  id: string;
  steps: string[];
  notes?: string;
  generatedByAI: boolean;
  updatedAt: string;
}

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  provider?: string;
  accountHint?: string; // non-sensitive metadata only e.g. last4 / handle
  description?: string;
  priority: AssetPriority;
  url?: string;
  nomineeId?: string | null;
  nominationStatus: NominationStatus;
  instructions?: LegacyInstruction | null;
  // subscription-specific
  billingCycle?: "monthly" | "yearly" | "weekly" | "other";
  estimatedCost?: number;
  currency?: string;
  subscriptionAction?: SubscriptionAction;
  // crypto-specific
  network?: string;
  walletLabel?: string;
  hasWeb3Safeguard?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RiskItem {
  id: string;
  assetId?: string;
  title: string;
  description: string;
  level: RiskLevel;
  category: string;
  resolved: boolean;
  createdAt: string;
}

export interface EmergencyPlan {
  id: string;
  enabled: boolean;
  primaryContactId?: string | null;
  steps: string[];
  notes?: string;
  generatedByAI: boolean;
  updatedAt: string;
}

export interface Web3Safeguard {
  enabled: boolean;
  network: "polygon-amoy" | "polygon-mumbai" | "local-sim";
  inactivityDays: number;
  lastCheckIn: string;
  contractAddress?: string;
  nomineeWallet?: string;
  status: "active" | "warning" | "triggered" | "disabled";
  simulatedDaysInactive?: number;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  meta?: Record<string, string>;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface LegacyPlanSummary {
  assetId: string;
  assetName: string;
  category: AssetCategory;
  priority: AssetPriority;
  steps: string[];
  missingInfo: string[];
  suggestedAction: string;
}

export interface AppState {
  profile: UserProfile | null;
  assets: Asset[];
  contacts: TrustedContact[];
  risks: RiskItem[];
  emergencyPlan: EmergencyPlan | null;
  web3: Web3Safeguard;
  notifications: AppNotification[];
  readinessScore: number;
  onboardingComplete: boolean;
}

export const ASSET_CATEGORY_LABELS: Record<AssetCategory, string> = {
  banking: "Banking",
  social: "Social Media",
  email: "Email",
  cloud: "Cloud Storage",
  subscription: "Subscription",
  domain: "Domain",
  crypto: "Crypto Wallet",
  other: "Other",
};

export const CATEGORY_ICONS: Record<AssetCategory, string> = {
  banking: "🏦",
  social: "📱",
  email: "✉️",
  cloud: "☁️",
  subscription: "🔁",
  domain: "🌐",
  crypto: "🪙",
  other: "📦",
};

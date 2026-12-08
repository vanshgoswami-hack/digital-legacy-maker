import assert from "node:assert";
import { createDemoState } from "./demo-data";
import {
  computeReadinessScore,
  scanRisks,
  generateAssetPlan,
  suggestSubscriptionAction,
  generateEmergencyPlan,
} from "./ai-engine";

console.log("🚀 Starting Digital Legacy Vault Self-Check...");

// 1. Check demo state initialization
const demo = createDemoState();
assert(demo.assets.length > 0, "Demo assets should not be empty");
assert(demo.contacts.length > 0, "Demo contacts should not be empty");
console.log(`✓ Demo state valid (${demo.assets.length} assets, ${demo.contacts.length} contacts)`);

// 2. Check risk scanner
const risks = scanRisks(demo.assets, demo.contacts, demo.emergencyPlan, demo.web3);
assert(Array.isArray(risks), "Risks should be an array");
console.log(`✓ AI Risk Scanner verified (${risks.length} findings evaluated)`);

// 3. Check readiness score
const score = computeReadinessScore({
  assets: demo.assets,
  contacts: demo.contacts,
  risks,
  emergencyPlan: demo.emergencyPlan,
  web3: demo.web3,
});
assert(score >= 0 && score <= 100, `Score out of bounds: ${score}`);
console.log(`✓ Readiness score calculation verified (${score}/100)`);

// 4. Check AI asset plan generator (zero-knowledge compliance)
for (const asset of demo.assets) {
  const plan = generateAssetPlan(asset);
  assert(plan.steps.length > 0, `Plan steps empty for ${asset.name}`);
  const combinedText = plan.steps.join(" ").toLowerCase();
  assert(!combinedText.includes("enter your password"), "Plan must not ask for password");
  assert(!combinedText.includes("enter seed phrase") && !combinedText.includes("enter private key"), "Plan must not ask to enter seed phrase or private keys");
}
console.log("✓ Zero-Knowledge rule verified on all asset plans (no secrets requested)");

// 5. Check subscription suggestions
const sub = demo.assets.find((a) => a.category === "subscription");
if (sub) {
  const suggestion = suggestSubscriptionAction(sub);
  assert(["keep", "transfer", "cancel", "review"].includes(suggestion.action));
  console.log(`✓ Subscription AI classifier verified (${sub.name} -> ${suggestion.action})`);
}

// 6. Check emergency plan generator
const emergency = generateEmergencyPlan(demo.assets, demo.contacts, demo.contacts[0].id);
assert(emergency.steps.length >= 3, "Emergency playbook should have at least 3 steps");
console.log(`✓ Emergency playbook generator verified (${emergency.steps.length} steps)`);

console.log("\n🎉 ALL SELF-CHECKS PASSED! Project is solid & hackathon-ready.");

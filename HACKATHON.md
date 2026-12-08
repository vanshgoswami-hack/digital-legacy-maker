# Digital Legacy Manager · Hackathon Guide 💀🔐

> **USP:** We don't manage your passwords. We manage the instructions for what should happen to your digital life.

---

## ⚡ Quick Start (30 seconds)

```bash
npm install
npm run dev        # → http://localhost:3000 (or http://localhost:3002)
```

Click **"Enter with sample data"** on the login screen — no real credentials required!

---

## 🧪 Run Automated Self-Checks

Verify the AI rules, score calculations, and Zero-Knowledge invariants:
```bash
npm test           # Runs src/lib/self-check.ts
```

All checks validate:
- ✅ Zero-Knowledge compliance (zero secrets stored / requested in prompts)
- ✅ AI Risk Scanner accuracy
- ✅ Dynamic Readiness Score boundaries (0–100)
- ✅ Subscription action recommendations
- ✅ Emergency Playbook generation

---

## 🎯 Demo Script (Judge Walkthrough — 5 minutes)

| Step | Action | What to see |
|------|--------|-------------|
| 1 | Open `http://localhost:3000` (or active dev port) | Dark landing page, privacy badge, feature grid, and live demo launch button |
| 2 | Click **Launch demo** | Login form pre-filled with demo credentials |
| 3 | Click **Enter with sample data** | Unified Command Center with **Readiness Score**, top risks, and quick action cards |
| 4 | Sidebar → **AI Legacy Plans** | Per-asset recovery instructions generated with AI, missing info checklist |
| 5 | Sidebar → **Nominees** | Contact directory + asset-to-contact assignment matrix; instant reassignment |
| 6 | Sidebar → **Subscriptions** | Netflix/GitHub/AWS classified by AI with Keep/Cancel/Transfer recommendations |
| 7 | Sidebar → **Risk Scanner** | Interactive risk audit; click **Mark resolved** → Readiness score rises dynamically |
| 8 | Sidebar → **Emergency Plan** | Click **Generate with AI** → prioritized 8-step emergency playbook |
| 9 | Sidebar → **Web3 Safeguard** | Enable → Set warning threshold (e.g., 75%) → **Trigger switch** → Notifications feed displays handover alert |
| 10 | Header | Readiness score and live status update seamlessly |

---

## 🏗 Architecture Overview

```
User Browser
  │
  ├── Next.js 14 App Router
  │     ├── /               — High-conversion landing page
  │     ├── /login          — Demo profile entry & sample data loader
  │     ├── /dashboard      — Unified command center & Readiness score
  │     ├── /assets         — Catalog metadata & asset manager
  │     ├── /plans          — AI legacy plan generator & instructions
  │     ├── /nominees       — Trusted contacts + assignment matrix
  │     ├── /subscriptions  — Keep / Transfer / Cancel tracker
  │     ├── /risks          — AI risk scanner + interactive resolver
  │     ├── /emergency      — AI emergency playbook generator
  │     ├── /web3           — Polygon dead-man switch simulation & controls
  │     ├── /notifications  — In-app alert feed & audit log
  │     └── /prd            — Built-in interactive PRD viewer
  │
  ├── State & AI Layer
  │     ├── store.tsx        — Reactive store with localStorage persistence
  │     ├── ai-engine.ts     — Rule-based fallback & readiness heuristics
  │     ├── demo-data.ts     — Realistic sample legacy portfolio
  │     └── /api/generate-plan — Google Gemini 1.5 Flash endpoint
  │
  └── Web3 Safeguard Layer
        ├── contracts/DeadManSwitch.sol  — Production Solidity smart contract
        └── Web3 UI simulates on-chain heartbeat → inactivity trigger → nominee handover
```

---

## 🔐 Privacy & Zero-Knowledge Model

| Category | Stored? | Enforcement |
|----------|---------|-------------|
| **Asset Metadata** (Bank name, service handle, URL) | ✅ | Non-sensitive identifiers only |
| **Legacy Instructions** (Claim procedures, documentation needed) | ✅ | What to do, not how to crack in |
| **Nominee Contact Info** (Name, email, relationship) | ✅ | Routing information for notifications |
| **Passwords** | ❌ **NEVER** | Data model and forms omit password fields |
| **Seed Phrases / Private Keys** | ❌ **NEVER** | Blocked structurally and validated by self-check assertions |
| **OTPs / Recovery Codes** | ❌ **NEVER** | Out of scope by design |

---

## 🛠 Tech Stack

| Component | Stack |
|-----------|-------|
| **Framework** | Next.js 14 (App Router) + TypeScript |
| **UI & Styling** | Tailwind CSS + Lucide React |
| **State Management** | React Context + LocalStorage |
| **AI Integration** | Google Gemini 1.5 Flash (`@ai-sdk/google`) + on-device heuristic engine |
| **Database & Schema** | Prisma ORM + SQLite (`prisma/schema.prisma`) |
| **Smart Contract** | Solidity 0.8.20 (`contracts/DeadManSwitch.sol`) |

---

## 🚀 Future Roadmap for Production

- [ ] **Decentralized Storage:** Encrypted IPFS / Filecoin / Arweave backup of sanitized metadata.
- [ ] **Live Contract Deployment:** Deploy `DeadManSwitch.sol` on Polygon PoS / Amoy with RainbowKit & Viem integration.
- [ ] **Multi-Signature Handover:** Require M-of-N nominees to confirm incapacitation before unlocking instructions.
- [ ] **Automated Alerts:** SendGrid / Twilio SMS and email dispatch on switch trigger.
- [ ] **Legal Document Export:** Auto-formatted legal addendums for wills and trusts.

---

*Built with ❤️ for the Hackathon. Privacy-first. Zero secrets stored.*

# Digital Legacy Maker — Demo Guide

Digital Legacy Maker is a prototype for cataloguing digital asset metadata, drafting handover plans, assigning trusted contacts, and exploring a simulated inactivity workflow.

> **Demo only:** there is no real authentication, account isolation, encrypted vault, or deployed Web3 safeguard. Data is stored in browser localStorage and can be read by anyone with access to that browser profile. Do not enter real personal, financial, account, or secret information. Optional AI planning sends asset metadata to Google's Gemini API.

## Run locally

Use Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000 and enter the demo. Sample data can be loaded from the login page.

Set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env.local` to enable Gemini plans. Without a key, plans use the local rule-based generator.

## Main demo flows

- Asset catalogue, trusted contacts, nominee assignment, and subscription suggestions.
- Local plan generation with optional Gemini generation.
- Risk scan, resolution, and readiness score.
- Emergency plan generation and notification feed.
- Web3 inactivity workflow simulation; it does not connect to a wallet or contract.

## Checks

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
npm audit
```

The self-check covers local planning rules, risk scoring, recommendations, and emergency-plan generation. It does not certify privacy, security, or production readiness.

## Architecture

- Next.js App Router and TypeScript UI in `src/app/`.
- React context store in `src/lib/store.tsx`, persisted to browser localStorage.
- Rule-based fallbacks in `src/lib/ai-engine.ts`.
- Optional Gemini endpoint at `src/app/api/generate-plan/route.ts`.
- Solidity reference contract under `contracts/`; it is not deployed or audited.

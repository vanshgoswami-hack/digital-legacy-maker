# Digital Legacy Maker

Digital Legacy Maker is a hackathon/demo app for recording digital asset metadata, planning handover instructions, assigning trusted contacts, and exploring an inactivity safeguard. It stores demo state in the browser's `localStorage` and includes sample data.

> **Prototype only:** this project has demo login, no real authentication, no account isolation, and no production security review. Do not enter real personal, financial, or account information. The app is not a secure vault and should not be used to manage real digital assets.

## Features

- Track digital asset metadata and handover preferences.
- Generate local rule-based plans and optional Gemini-generated plans.
- Assign trusted contacts and review readiness/risk summaries.
- Explore a simulated Web3 inactivity safeguard. The Solidity contract is a reference and has not been audited or deployed.

## Stack

- Next.js 16, React 19, TypeScript, and Tailwind CSS
- Browser `localStorage` for demo state
- Optional Gemini API route for generated plans
- A Solidity reference contract under `contracts/`

## Run locally

Use Node.js 22 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The login screen is a demo profile form, not authentication. You can also load sample data from inside the app.

Gemini plan generation is optional. To enable it, create `.env.local` in the project root:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your-api-key
```

Without a key, the app falls back to its local rule-based plan generator. When Gemini is enabled, asset metadata included in a plan request is sent to Google's API. Never include secrets or real personal data.

## Project layout

```text
contracts/            Solidity reference contract
src/app/              Next.js routes and pages
src/components/       Shared UI components
src/lib/              Demo state, plan generation, and utilities
```

## Checks

```bash
npm test
npm run lint
npx tsc --noEmit
```

## Data and privacy

Demo state is saved in the current browser profile's local storage. Clearing that browser storage removes the saved demo. There is no backend user account or access control. The optional Gemini endpoint receives submitted asset metadata; avoid personal or sensitive data.

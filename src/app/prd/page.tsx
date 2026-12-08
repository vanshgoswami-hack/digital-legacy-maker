"use client";

import { Card } from "@/components/ui";

export default function PrdPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-4xl font-black uppercase text-black">
          Product Requirements · About
        </h1>
        <p className="mt-1 text-sm font-bold text-black/60">
          Digital Legacy Manager — AI + Web3 hackathon MVP
        </p>
      </div>

      <Card className="space-y-6 bg-white p-6 text-sm font-medium leading-relaxed text-black/80">
        <section>
          <h2 className="text-xl font-black uppercase text-black border-b-4 border-black pb-2">One-line USP</h2>
          <p className="mt-3 text-lg font-bold italic text-neo-primary">
            “We don&apos;t manage your passwords. We manage the instructions for
            what should happen to your digital life.”
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase text-black border-b-4 border-black pb-2">Product goal</h2>
          <p className="mt-3 text-base">
            Help users organize their digital life and create clear instructions
            for what should happen to their digital assets — banking metadata,
            social, email, cloud, subscriptions, domains, and crypto. This demo
            stores data in browser localStorage and must not be used for real
            personal or secret information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase text-black border-b-4 border-black pb-2">MVP features shipped</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base font-bold text-black/70">
            <li>Demo login + sample profile</li>
            <li>Asset catalog (metadata-only input)</li>
            <li>AI legacy plan generator (rule/template engine)</li>
            <li>AI risk scanner + readiness score (0–100)</li>
            <li>Nominee / trusted contact assignment matrix</li>
            <li>Subscription tracker (Keep / Transfer / Cancel / Review)</li>
            <li>AI emergency plan</li>
            <li>Web3 dead-man switch simulation (Polygon Amoy semantics)</li>
            <li>Unified dashboard + in-app notifications</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase text-black border-b-4 border-black pb-2">Stack</h2>
          <p className="mt-3 text-base">
            Next.js 16 · React · TypeScript · Tailwind CSS · browser localStorage
            persistence · simulated Polygon testnet safeguard
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase text-black border-b-4 border-black pb-2">Security rules</h2>
          <p className="mt-3 text-base font-bold text-rose-600">
            This demo has no encrypted vault or account isolation. State is saved
            in browser localStorage, which is readable on this device. Do not enter
            passwords, seed phrases, private keys, OTPs, or recovery codes. If AI
            planning is configured, asset metadata is sent to Google for generation.
          </p>
          <p className="mt-2 text-base font-bold text-emerald-600">
            Stored demo data: asset metadata, instructions, nominee metadata,
            workflow status, and risk information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase text-black border-b-4 border-black pb-2">Positioning</h2>
          <p className="mt-3 text-base">
            Digital Legacy Manager = AI Planning + Risk Detection + Trusted
            Contacts + Subscription Management + Emergency Planning + Web3
            Safeguard + Unified Dashboard — a complete digital-life legacy
            platform, not just a crypto inheritance tool.
          </p>
        </section>
      </Card>
    </div>
  );
}

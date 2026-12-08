"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import {
  Badge,
  Button,
  Card,
  CardHeader,
  Input,
  Label,
  Stat,
} from "@/components/ui";
import { formatDate } from "@/lib/utils";
import {
  Hexagon,
  Play,
  RefreshCw,
  Shield,
  Zap,
} from "lucide-react";
import { usePageTitle } from "@/lib/usePageTitle";

export default function Web3Page() {
  usePageTitle("Web3 Safeguard");
  const {
    state,
    enableWeb3,
    disableWeb3,
    web3CheckIn,
    simulateWeb3Inactivity,
  } = useStore();
  const { web3 } = state;
  const [days, setDays] = useState(web3.inactivityDays);
  const [simDays, setSimDays] = useState(web3.simulatedDaysInactive ?? 0);
  const [nomineeWallet, setNomineeWallet] = useState(
    web3.nomineeWallet ?? "0xNomineeDemo00000000000000000000000001"
  );

  // Fix: sync simDays with store when inactivity threshold or simulated days change
  useEffect(() => {
    // The store can change after localStorage hydration or another page action.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSimDays(web3.simulatedDaysInactive ?? 0);
  }, [web3.simulatedDaysInactive]);

  useEffect(() => {
    // Keep the editable threshold aligned when persisted demo state is loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!web3.enabled) setDays(web3.inactivityDays);
  }, [web3.inactivityDays, web3.enabled]);

  const cryptoCount = state.assets.filter((a) => a.category === "crypto").length;
  const progress = Math.min(
    100,
    ((web3.simulatedDaysInactive ?? 0) / web3.inactivityDays) * 100
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-4xl font-black uppercase text-black">
          Web3 Dead-Man&apos;s Switch
        </h1>
        <p className="mt-1 text-sm font-bold uppercase text-black/60">
          Local Polygon Amoy workflow simulation — no blockchain connection or on-chain handover.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Crypto assets" value={cryptoCount} />
        <Stat
          label="Safeguard"
          value={web3.enabled ? "ON" : "OFF"}
          accent={web3.enabled ? "text-emerald-600" : "text-black/40"}
        />
        <Stat
          label="Status"
          value={web3.status}
          accent={
            web3.status === "triggered"
              ? "text-rose-600"
              : web3.status === "active"
                ? "text-emerald-600"
                : undefined
          }
        />
        <Stat
          label="Inactivity"
          value={`${web3.simulatedDaysInactive ?? 0}/${web3.inactivityDays}d`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Configure safeguard"
            subtitle="Hackathon: simulated contract on Polygon Amoy semantics"
            action={
              <Badge className="bg-white border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black font-black uppercase">{web3.status}</Badge>
            }
          />
          <div className="space-y-4 p-5">
            <div className="border-4 border-black bg-white p-4 font-mono text-xs font-bold text-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
              <p>
                <span className="text-black/50">network:</span>{" "}
                {web3.network}
              </p>
              <p className="mt-2 break-all">
                <span className="text-black/50">contract:</span>{" "}
                {web3.contractAddress ?? "— not deployed —"}
              </p>
              <p className="mt-2">
                <span className="text-black/50">lastCheckIn:</span>{" "}
                {formatDate(web3.lastCheckIn)}
              </p>
            </div>

            <div>
              <Label>Inactivity threshold (days)</Label>
              <Input
                type="number"
                min={1}
                max={365}
                value={days}
                onChange={(e) => setDays(Number(e.target.value) || 30)}
                disabled={web3.enabled}
              />
            </div>
            <div>
              <Label>Nominee wallet (address metadata only)</Label>
              <Input
                value={nomineeWallet}
                onChange={(e) => setNomineeWallet(e.target.value)}
                disabled={web3.enabled}
                placeholder="0x…"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {!web3.enabled ? (
                <Button
                  onClick={() =>
                    enableWeb3({
                      inactivityDays: days,
                      nomineeWallet,
                    })
                  }
                  disabled={cryptoCount === 0}
                >
                  <Hexagon className="h-4 w-4" />
                  Enable on testnet (sim)
                </Button>
              ) : (
                <>
                  <Button onClick={web3CheckIn} variant="secondary">
                    <RefreshCw className="h-4 w-4" /> Owner check-in
                  </Button>
                  <Button onClick={disableWeb3} variant="danger">
                    Disable
                  </Button>
                </>
              )}
            </div>
            {cryptoCount === 0 ? (
              <p className="text-xs font-black uppercase text-amber-500">
                Add at least one crypto asset before enabling the safeguard.
              </p>
            ) : null}
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Simulate inactivity"
            subtitle="Advance the dead-man timer for the live demo"
          />
          <div className="space-y-4 p-5">
            <div>
              <div className="mb-2 flex justify-between text-xs font-bold uppercase text-black/60">
                <span>Timer progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-4 overflow-hidden border-2 border-black bg-white">
                <div
                  className={`h-full border-r-2 border-black transition-all duration-500 ${
                    web3.status === "triggered"
                      ? "bg-rose-400"
                      : web3.status === "warning"
                        ? "bg-amber-400"
                        : "bg-neo-primary"
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div>
              <Label>Simulate days without check-in</Label>
              <Input
                type="number"
                min={0}
                value={simDays}
                onChange={(e) => setSimDays(Number(e.target.value) || 0)}
                disabled={!web3.enabled}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                disabled={!web3.enabled}
                onClick={() => simulateWeb3Inactivity(simDays)}
              >
                <Play className="h-4 w-4" /> Run simulation
              </Button>
              <Button
                disabled={!web3.enabled}
                variant="outline"
                onClick={() =>
                  simulateWeb3Inactivity(
                    Math.floor(web3.inactivityDays * 0.75)
                  )
                }
              >
                Set warning (~75%)
              </Button>
              <Button
                disabled={!web3.enabled}
                variant="danger"
                onClick={() => simulateWeb3Inactivity(web3.inactivityDays)}
              >
                <Zap className="h-4 w-4" /> Trigger switch
              </Button>
            </div>

            {web3.status === "triggered" ? (
              <div className="border-4 border-black bg-rose-400 p-4 text-sm text-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <p className="font-black uppercase">Dead-man switch TRIGGERED</p>
                <p className="mt-2 text-xs font-bold uppercase text-black/80">
                  Nominee workflow notification has been pushed. In a full
                  deployment the Polygon testnet contract would emit an event
                  and unlock the documented handover path — still without ever
                  holding keys inside this app.
                </p>
              </div>
            ) : null}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex gap-3">
          <Shield className="h-6 w-6 shrink-0 text-emerald-500" />
          <div className="text-sm text-black">
            <p className="font-black uppercase text-black">Architecture note</p>
            <p className="mt-2 text-xs font-bold uppercase leading-relaxed text-black/60">
              User → crypto asset metadata → Legacy Manager → smart contract
              (inactivity timer) → testnet trigger → nominee workflow. Solidity
              reference contract lives in{" "}
              <code className="bg-black/10 px-1 py-0.5 text-black">
                contracts/DeadManSwitch.sol
              </code>
              . This UI runs a faithful simulation so judges can trigger the
              full path without a wallet connect requirement.
            </p>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader title="Contract flow" subtitle="From the PRD" />
        <pre className="overflow-x-auto border-t-4 border-black bg-neo-tertiary p-5 text-xs font-bold leading-relaxed text-black">
{`User active  →  Timer continues
Inactivity threshold reached  →  Contract workflow triggers
        ↓
Nominee notification + instruction unlock (testnet demo)`}
        </pre>
      </Card>
    </div>
  );
}

"use client";

import { useStore } from "@/lib/store";
import { Button, Card, Input, Label } from "@/components/ui";
import { Shield, Sparkles, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const { loginDemo, state } = useStore();
  const router = useRouter();

  // Fix: move redirect out of render phase (React 18 strict mode compliance)
  useEffect(() => {
    if (state.profile) router.replace("/dashboard");
  }, [state.profile, router]);

  if (state.profile) return null;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border-4 border-black bg-white text-3xl shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            💀
          </div>
          <h1 className="text-4xl font-black uppercase tracking-widest text-black">Welcome to Vault</h1>
          <p className="mt-2 text-sm font-bold uppercase text-black/60">
            Hackathon Build — Enter Demo Data
          </p>
        </div>

        <Card className="p-6">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              loginDemo({
                name: (fd.get("name") as string).trim() || "Demo User",
                email: (fd.get("email") as string).trim() || "demo@example.invalid",
              });
              router.push("/dashboard");
            }}
          >
            <div>
              <Label htmlFor="name">Display name</Label>
              <Input id="name" name="name" defaultValue="Demo User" placeholder="Your name" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" defaultValue="demo@example.invalid" placeholder="you@example.com" />
            </div>

            <Button className="w-full" size="lg" type="submit">
              <Sparkles className="h-4 w-4" />
              Enter with sample data
              <ArrowRight className="h-4 w-4" />
            </Button>

            <p className="text-center text-[11px] font-bold uppercase leading-relaxed text-black/50">
              Sample data includes banking, email, cloud, social, subscriptions,
              domain, and crypto metadata plus AI plans — perfect for judges.
            </p>
          </form>
        </Card>

        <div className="mt-6 flex items-start gap-3 border-4 border-black bg-neo-tertiary px-5 py-4 text-xs font-bold uppercase text-black shadow-neo">
          <Shield className="mt-0.5 h-5 w-5 shrink-0" />
          <span>
              Demo reminder: never enter real passwords, seed phrases, private keys,
              OTPs, or recovery codes.
          </span>
        </div>

        <p className="mt-8 text-center text-xs font-black uppercase text-black">
          <Link href="/" className="hover:underline">
            ← Back to landing
          </Link>
        </p>
      </div>
    </div>
  );
}

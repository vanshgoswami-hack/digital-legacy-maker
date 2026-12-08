"use client";

import { useStore } from "@/lib/store";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import {
  Bell,
  CheckCheck,
  Hexagon,
  ShieldAlert,
  Siren,
  Sparkles,
} from "lucide-react";
import { usePageTitle } from "@/lib/usePageTitle";

const ICONS = {
  handover: Siren,
  risk: ShieldAlert,
  reminder: Bell,
  web3: Hexagon,
  system: Sparkles,
};

export default function NotificationsPage() {
  usePageTitle("Notifications");
  const {
    state,
    markNotificationRead,
    markAllNotificationsRead,
  } = useStore();
  const list = state.notifications;
  const unread = list.filter((n) => !n.read).length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black uppercase text-black">Notifications</h1>
          <p className="mt-1 text-sm font-bold uppercase text-black/60">
            In-app demo alerts for handover, risks, and Web3 triggers
            {unread ? ` · ${unread} unread` : ""}
          </p>
        </div>
        {unread > 0 ? (
          <Button variant="secondary" size="sm" onClick={markAllNotificationsRead}>
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </Button>
        ) : null}
      </div>

      {list.length === 0 ? (
        <EmptyState
          title="Inbox empty"
          description="Trigger a Web3 switch or run a risk scan to see demo notifications."
        />
      ) : (
        <div className="space-y-2">
          {list.map((n) => {
            const Icon = ICONS[n.type] ?? Bell;
            return (
              <Card
                key={n.id}
                className={`p-4 transition border-4 border-black ${
                  n.read ? "opacity-60 bg-white" : "bg-neo-tertiary shadow-[4px_4px_0px_rgba(0,0,0,1)]"
                }`}
              >
                <div className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-white text-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-black uppercase text-black">{n.title}</p>
                      <Badge className="bg-white text-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase">
                        {n.type}
                      </Badge>
                      {!n.read ? (
                        <span className="h-3 w-3 border-2 border-black bg-rose-500" />
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm font-bold text-black/70">{n.message}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <span className="text-[11px] font-black uppercase text-black/40">
                        {formatDate(n.createdAt)}
                      </span>
                      {!n.read ? (
                        <button
                          onClick={() => markNotificationRead(n.id)}
                          className="text-[11px] font-black uppercase text-neo-primary hover:underline"
                        >
                          Mark read
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

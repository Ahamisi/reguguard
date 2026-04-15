"use client";

import { ShieldCheck } from "lucide-react";

type SentinelMonitorProps = {
  label: string;
  live: boolean;
};

export function SentinelMonitor({ label, live }: SentinelMonitorProps) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm">
      <span className="relative flex h-3 w-3">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full ${
            live ? "bg-emerald-400/80" : "bg-amber-400/80"
          }`}
        />
        <span
          className={`relative inline-flex h-3 w-3 rounded-full ${
            live ? "bg-emerald-400" : "bg-amber-400"
          }`}
        />
      </span>
      <ShieldCheck className="h-4 w-4 text-primary" />
      <span>{label}</span>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

type Deadline = { label: string; date: string };

const deadlines: Deadline[] = [
  { label: "SEC Capitalization Plan", date: "2026-04-30T00:00:00Z" },
  { label: "CBN AML Roadmap", date: "2026-06-10T00:00:00Z" }
];

function getCountdown(target: string, now: number) {
  const diff = new Date(target).getTime() - now;
  if (diff <= 0) return "Deadline passed";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  return `${days}d ${hours}h remaining`;
}

export function DeadlineTimers() {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-200">Hard Deadline Widgets</h3>
      <div className="space-y-2">
        {deadlines.map((deadline) => (
          <div key={deadline.label} className="rounded-lg border border-slate-700 p-3">
            <p className="text-sm font-medium text-slate-100">{deadline.label}</p>
            <p className="text-xs text-slate-400">{new Date(deadline.date).toDateString()}</p>
            <p className="mt-1 text-sm text-urgent">{getCountdown(deadline.date, now)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

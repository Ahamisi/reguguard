"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const chartData = [
  { license: "DAX", before: 500_000_000, after: 2_000_000_000 },
  { license: "Broker-Dealer", before: 300_000_000, after: 2_000_000_000 }
];

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0
});

export function NairaImpactChart() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <h3 className="mb-2 text-sm font-semibold text-slate-200">Naira Impact Comparison (SEC 2026)</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="license" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" tickFormatter={(v) => `₦${(v / 1_000_000_000).toFixed(1)}B`} />
            <Tooltip formatter={(value: number) => naira.format(value)} />
            <Bar dataKey="before" fill="#0ea5e9" name="Before" />
            <Bar dataKey="after" fill="#D13438" name="After" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Search } from "lucide-react";
import { DeadlineTimers } from "@/components/deadline-timers";
import { IndustrySelector } from "@/components/industry-selector";
import { NairaImpactChart } from "@/components/naira-impact-chart";
import { SentinelMonitor } from "@/components/sentinel-monitor";
import { SurvivalAlertCard } from "@/components/survival-alert-card";
import { useApi } from "@/hooks/use-api";

type ToastState = {
  show: boolean;
  text: string;
};

export default function HomePage() {
  const { getHealth, generateAlert, chat } = useApi();
  const [industry, setIndustry] = useState("Fintech");
  const [query, setQuery] = useState("");
  const [healthLabel, setHealthLabel] = useState("Checking policy sentinels...");
  const [loading, setLoading] = useState(false);
  const [alertMarkdown, setAlertMarkdown] = useState(
    "Select an industry to receive your first Business Survival Alert."
  );
  const [toast, setToast] = useState<ToastState>({ show: false, text: "" });

  useEffect(() => {
    const boot = async () => {
      try {
        const health = await getHealth();
        setHealthLabel(health.status);
      } catch {
        setHealthLabel("Sentinel offline. Running in fallback mode.");
      }
    };
    void boot();
  }, [getHealth]);

  const showFallback = (message: string) => {
    setToast({ show: true, text: message });
    setTimeout(() => setToast({ show: false, text: "" }), 4500);
  };

  const handleIndustryAlert = async (value: string) => {
    setIndustry(value);
    setLoading(true);
    try {
      const response = await generateAlert({ industry: value });
      setAlertMarkdown(response.alert);
    } catch {
      showFallback("Fallback Mode: API unavailable. Use SEC 2026 Capital Base PDF.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const response = await chat({ industry, user_query: query.trim() });
      setAlertMarkdown(response.answer);
    } catch {
      showFallback("Fallback Mode: Live chat failed. Please retry shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <h1 className="text-xl font-semibold">ReguGuard</h1>
            <p className="mt-1 text-sm text-slate-400">
              Senior Regulatory Expert for Nigerian founders.
            </p>
          </div>
          <DeadlineTimers />
        </aside>

        <section className="space-y-4">
          <nav className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900 p-4">
            <SentinelMonitor label={healthLabel} live={!healthLabel.includes("offline")} />
          </nav>

          <IndustrySelector value={industry} onChange={handleIndustryAlert} />

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            <label htmlFor="query" className="mb-2 block text-sm font-medium text-slate-300">
              What do you want to know?
            </label>
            <div className="flex gap-2">
              <input
                id="query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="How does the new SEC capital requirement affect my license?"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none ring-primary/50 placeholder:text-slate-500 focus:ring-2"
              />
              <button
                onClick={handleSearch}
                className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-sky-600"
              >
                <Search className="h-4 w-4" />
                Ask
              </button>
            </div>
            {loading && (
              <p className="mt-3 text-sm text-slate-300">
                Synthesizing ISA 2025 and 2026 Circulars...
              </p>
            )}
          </div>

          <SurvivalAlertCard content={alertMarkdown} />
          <NairaImpactChart />
        </section>
      </div>

      {toast.show && (
        <a
          href="https://www.sec.gov.ng/wp-content/uploads/2025/06/New-Capital-Requirements-for-CMOS.pdf"
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-5 right-5 inline-flex items-center gap-2 rounded-lg border border-urgent bg-slate-900 px-4 py-3 text-sm text-rose-100 shadow-lg"
        >
          <AlertTriangle className="h-4 w-4 text-urgent" />
          {toast.text}
        </a>
      )}
    </main>
  );
}

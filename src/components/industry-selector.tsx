"use client";

const INDUSTRIES = [
  "Fintech",
  "Banking & Finance",
  "SMEs & Startups",
  "General Business"
] as const;

type IndustrySelectorProps = {
  value: string;
  onChange: (industry: string) => void;
};

export function IndustrySelector({ value, onChange }: IndustrySelectorProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <p className="mb-3 text-sm font-medium text-slate-300">Industry Guardrails</p>
      <div className="flex flex-wrap gap-2">
        {INDUSTRIES.map((industry) => (
          <button
            key={industry}
            onClick={() => onChange(industry)}
            className={`rounded-lg border px-3 py-2 text-sm transition ${
              value === industry
                ? "border-primary bg-primary/20 text-white"
                : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
            }`}
          >
            {industry}
          </button>
        ))}
      </div>
    </div>
  );
}

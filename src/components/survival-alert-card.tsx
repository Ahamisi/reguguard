"use client";

import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

type SurvivalAlertCardProps = {
  content: string;
};

function meaningfulChildren(children: ReactNode) {
  return Children.toArray(children).filter(
    (c) => c !== "\n" && !(typeof c === "string" && c.trim() === "")
  );
}

function firstChildOnlyStrong(children: ReactNode): boolean {
  const parts = meaningfulChildren(children);
  if (parts.length !== 1) return false;
  const only = parts[0];
  return isValidElement(only) && only.type === "strong";
}

function getStrongText(children: ReactNode): string {
  const parts = meaningfulChildren(children);
  if (parts.length !== 1 || !isValidElement(parts[0]) || parts[0].type !== "strong") {
    return "";
  }
  const inner = (parts[0] as React.ReactElement<{ children?: ReactNode }>).props.children;
  if (typeof inner === "string") return inner;
  if (Array.isArray(inner)) return inner.map((c) => (typeof c === "string" ? c : "")).join("");
  return String(inner ?? "");
}

const markdownComponents: Partial<Components> = {
  p: ({ children }) => {
    if (firstChildOnlyStrong(children)) {
      const text = getStrongText(children).trim();

      if (/SEC\)\s*ALERT|SEC\s+ALERT/i.test(text) && !text.startsWith("Subject")) {
        return (
          <p className="mb-2 text-xl font-bold leading-tight tracking-tight text-white">
            {children}
          </p>
        );
      }

      if (/^Subject:/i.test(text)) {
        return (
          <p className="mb-8 text-base font-medium leading-relaxed text-rose-100/90">{children}</p>
        );
      }

      if (/:\s*$/.test(text)) {
        return (
          <p className="mb-3 mt-10 border-b border-rose-500/25 pb-3 text-xs font-semibold uppercase tracking-[0.06em] text-rose-100 first:mt-0 [&+p]:mt-0">
            {children}
          </p>
        );
      }

      return <p className="mb-4 text-base font-semibold text-white">{children}</p>;
    }

    return (
      <p className="mb-6 text-[15px] leading-[1.75] text-slate-200/95 last:mb-0">{children}</p>
    );
  },

  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),

  ul: ({ children }) => (
    <ul className="my-5 list-disc space-y-3 pl-6 marker:text-rose-400/85 [&:first-child]:mt-0">
      {children}
    </ul>
  ),

  ol: ({ children }) => (
    <ol className="my-6 list-decimal space-y-4 pl-6 marker:font-semibold marker:text-rose-200/90">
      {children}
    </ol>
  ),

  li: ({ children }) => (
    <li className="text-[15px] leading-[1.7] text-slate-200/95 [&>p]:mb-0 [&>ul]:mt-3 [&>ul]:space-y-2">
      {children}
    </li>
  )
};

export function SurvivalAlertCard({ content }: SurvivalAlertCardProps) {
  return (
    <section className="rounded-xl border-2 border-urgent bg-gradient-to-b from-rose-950/40 to-slate-950/80 p-6 shadow-[0_0_40px_-12px_rgba(209,52,56,0.35)] sm:p-8">
      <h2 className="mb-8 border-b border-rose-500/20 pb-4 text-lg font-semibold tracking-tight text-rose-100">
        Survival Alert
      </h2>
      <div className="max-w-none [&_a]:text-sky-400 [&_a]:underline [&_a]:underline-offset-2">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {content}
        </ReactMarkdown>
      </div>
    </section>
  );
}

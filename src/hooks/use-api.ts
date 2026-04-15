"use client";

import { useCallback, useMemo } from "react";

const BASE_URL = "https://omoytom-regtech-api.hf.space";

type AlertResponse = {
  status: string;
  alert: string;
};

type ChatResponse = {
  status: string;
  answer: string;
};

type HealthResponse = {
  status: string;
};

type ApiRequest = {
  industry: string;
  user_query?: string;
};

export function useApi() {
  const headers = useMemo(() => ({ "Content-Type": "application/json" }), []);

  const getHealth = useCallback(async () => {
    const res = await fetch(`${BASE_URL}/`);
    if (!res.ok) throw new Error("Health check failed");
    return (await res.json()) as HealthResponse;
  }, []);

  const generateAlert = useCallback(
    async ({ industry }: ApiRequest) => {
      const res = await fetch(`${BASE_URL}/generate-alert`, {
        method: "POST",
        headers,
        body: JSON.stringify({ industry })
      });
      if (!res.ok) throw new Error("Failed to generate alert");
      return (await res.json()) as AlertResponse;
    },
    [headers]
  );

  const chat = useCallback(
    async ({ industry, user_query }: ApiRequest) => {
      const res = await fetch(`${BASE_URL}/chat`, {
        method: "POST",
        headers,
        body: JSON.stringify({ industry, user_query })
      });
      if (!res.ok) throw new Error("Failed to query policy assistant");
      return (await res.json()) as ChatResponse;
    },
    [headers]
  );

  return { getHealth, generateAlert, chat };
}

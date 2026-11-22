import { useEffect, useState } from "react";
import type { Currency } from "../types";

type RateResponse = {
  date: string;
  base: string;
  quote: string;
  rate: number;
};

export const useRate = (currency: Currency) => {
  const [data, setData] = useState<RateResponse | null>(null);
  const [failed, setFailed] = useState<Currency | null>(null);

  useEffect(() => {
    if (currency === "EUR") return;
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch(
          `https://api.frankfurter.dev/v2/rate/EUR/${currency}`,
          {
            signal: controller.signal,
          },
        );
        if (!response.ok) throw new Error(`Erreur ${response.status}`);
        setData(await response.json());
        setFailed(null);
      } catch {
        if (!controller.signal.aborted) {
          setFailed(currency);
        }
      }
    };
    load();
    return () => controller.abort();
  }, [currency]);

  if (currency === "EUR")
    return {
      rate: 1,
      loading: false,
      error: false,
    };

  const rate = data?.quote === currency ? data.rate : null;
  const error = failed === currency;

  return { rate, loading: rate === null && !error, error };
};

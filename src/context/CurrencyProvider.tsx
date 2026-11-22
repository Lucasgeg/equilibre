import { useState, type ReactNode } from "react";
import type { Currency } from "../types";
import { formatEUR, formatMoney } from "../lib/format";
import { CurrencyContext } from "./CurrencyContext";
import { useRate } from "../hooks/useRate";

type CurrencyProviderProps = { children: ReactNode };

export const CurrencyProvider = ({ children }: CurrencyProviderProps) => {
  const [currency, setCurrency] = useState<Currency>("EUR");
  const { rate, loading, error } = useRate(currency);

  const formatAmount = (cents: number) => {
    return rate === null
      ? formatEUR(cents)
      : formatMoney(cents, currency, rate);
  };

  return (
    <CurrencyContext
      value={{ currency, formatAmount, setCurrency, error, loading }}
    >
      {children}
    </CurrencyContext>
  );
};

import { skipToken, useQuery } from "@tanstack/react-query";
import { fetchRate, HttpError } from "../lib/rates";
import type { Currency } from "../types";

const HOUR = 60 * 60 * 1000;

export const useRate = (currency: Currency) => {
  const isEUR = currency === "EUR";
  const { data, isLoading, isLoadingError } = useQuery({
    queryKey: ["rate", "EUR", currency],
    queryFn: isEUR ? skipToken : ({ signal }) => fetchRate(currency, signal),
    // Taux de référence : il change au plus quelques fois par jour.
    staleTime: HOUR,
    gcTime: 24 * HOUR,
    // Une erreur 4xx ne se corrigera pas en réessayant.
    retry: (failureCount, error) => {
      const isClientError = error instanceof HttpError && error.status < 500;
      return !isClientError && failureCount < 2;
    },
    // Hors ligne : échouer (et l'afficher) plutôt que mettre la requête en pause.
    networkMode: "always",
    // Désactivé par défaut avec networkMode "always".
    refetchOnReconnect: true,
  });

  return {
    rate: isEUR ? 1 : (data?.rate ?? null),
    loading: isLoading,
    error: isLoadingError,
  };
};

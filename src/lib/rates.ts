import type { Currency } from "../types";

type RateResponse = {
  date: string;
  base: string;
  quote: string;
  rate: number;
};

export class HttpError extends Error {
  status: number;

  constructor(status: number) {
    super(`Erreur ${status}`);
    this.status = status;
  }
}

export const fetchRate = async (
  quote: Currency,
  signal: AbortSignal,
): Promise<RateResponse> => {
  const response = await fetch(
    `https://api.frankfurter.dev/v2/rate/EUR/${quote}`,
    { signal },
  );
  if (!response.ok) throw new HttpError(response.status);
  return response.json();
};

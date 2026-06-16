import { apiClient } from "@/src/shared/api/axios";

import { SignalResponse } from "../types/signal.types";

export async function getSignal(
  symbol: string,
  timeframe: string
): Promise<SignalResponse> {
  const response = await apiClient.get(
    "/signals/ema-crossover",
    {
      params: {
        symbol,
        timeframe,
      },
    }
  );

  return response.data;
}
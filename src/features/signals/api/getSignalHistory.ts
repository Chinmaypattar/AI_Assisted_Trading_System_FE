import { apiClient } from "@/src/shared/api/axios";

import {
  SignalHistoryItem,
} from "../types/signal.types";

export async function getSignalHistory(
  symbol: string,
  timeframe: string,
  limit = 20
): Promise<SignalHistoryItem[]> {
  const response =
    await apiClient.get(
      "/signals/history",
      {
        params: {
          symbol,
          timeframe,
          limit,
        },
      }
    );

  return response.data;
}
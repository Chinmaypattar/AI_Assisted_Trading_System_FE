import { useQuery } from "@tanstack/react-query";

import { getSignalHistory } from "../api/getSignalHistory";

export function useSignalHistory(
  symbol: string,
  timeframe: string
) {
  return useQuery({
    queryKey: [
      "signal-history",
      symbol,
      timeframe,
    ],

    queryFn: () =>
      getSignalHistory(
        symbol,
        timeframe
      ),

    refetchInterval: 15000,
  });
}
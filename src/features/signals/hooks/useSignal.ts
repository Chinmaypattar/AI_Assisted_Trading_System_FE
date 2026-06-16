import { useQuery } from "@tanstack/react-query";

import { getSignal } from "../api/getSignal";

export function useSignal(
  symbol: string,
  timeframe: string
) {
  return useQuery({
    queryKey: [
      "signal",
      symbol,
      timeframe,
    ],

    queryFn: () =>
      getSignal(symbol, timeframe),

    refetchInterval: 15000,

    staleTime: 10000,
  });
}
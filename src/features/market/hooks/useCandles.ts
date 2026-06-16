import { useQuery } from "@tanstack/react-query";

import { getCandles } from "../api/getCandles";

export function useCandles(
  symbol: string,
  timeframe: string
) {
  return useQuery({
    queryKey: ["candles", symbol, timeframe],

    queryFn: () =>
      getCandles({
        symbol,
        timeframe,
        limit: 200,
      }),

    refetchInterval: 15000,
  });
}
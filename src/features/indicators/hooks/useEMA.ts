import { useQuery } from "@tanstack/react-query";
import { getEMA } from "../api/getEMA";

export function useEMA(
  symbol: string,
  timeframe: string,
  period: number
) {
  return useQuery({
    queryKey: [
      "ema",
      symbol,
      timeframe,
      period,
    ],

    queryFn: () =>
      getEMA(symbol, timeframe, period),

    refetchInterval: 15000,
  });
}
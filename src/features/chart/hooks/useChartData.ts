import { useMemo } from "react";

import { useCandles } from "@/src/features/market/hooks/useCandles";
import { useEMA } from "@/src/features/indicators/hooks/useEMA";

export function useChartData(
  symbol: string,
  timeframe: string
) {
  const candlesQuery = useCandles(
    symbol,
    timeframe
  );

  const ema20Query = useEMA(
    symbol,
    timeframe,
    20
  );

  const ema50Query = useEMA(
    symbol,
    timeframe,
    50
  );

  const candles = useMemo(() => {
    if (!candlesQuery.data) return [];

    return [...candlesQuery.data]
      .sort(
        (a, b) =>
          new Date(a.timestamp).getTime() -
          new Date(b.timestamp).getTime()
      )
      .map((candle) => ({
        time: Math.floor(
          new Date(
            candle.timestamp
          ).getTime() / 1000
        ),

        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close,
      }));
  }, [candlesQuery.data]);

  const ema20 = useMemo(() => {
    if (!ema20Query.data) return [];

    return ema20Query.data.data.map(
      (item) => ({
        time: Math.floor(
          new Date(
            item.timestamp
          ).getTime() / 1000
        ),

        value: item.value,
      })
    );
  }, [ema20Query.data]);

  const ema50 = useMemo(() => {
    if (!ema50Query.data) return [];

    return ema50Query.data.data.map(
      (item) => ({
        time: Math.floor(
          new Date(
            item.timestamp
          ).getTime() / 1000
        ),

        value: item.value,
      })
    );
  }, [ema50Query.data]);

  return {
    candles,
    ema20,
    ema50,

    isLoading:
      candlesQuery.isLoading ||
      ema20Query.isLoading ||
      ema50Query.isLoading,
  };
}
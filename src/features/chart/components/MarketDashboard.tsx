"use client";

import { TradingChart } from "@/src/features/chart/components/TradingChart";
import { useChartData } from "@/src/features/chart/hooks/useChartData";

import { useWorkspaceStore } from "@/src/store/workspace.store";

export function MarketDashboard() {
  const symbol =
    useWorkspaceStore((s) => s.symbol);

  const timeframe =
    useWorkspaceStore(
      (s) => s.timeframe
    );

  const {
    candles,
    ema20,
    ema50,
    isLoading,
  } = useChartData(
    symbol,
    timeframe
  );

  if (isLoading) {
    return (
      <div className="p-4">
        Loading...
      </div>
    );
  }

  return (
    <div className="h-full p-4">
      <TradingChart
        candles={candles}
        ema20={ema20}
        ema50={ema50}
      />
    </div>
  );
}
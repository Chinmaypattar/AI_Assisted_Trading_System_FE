"use client";

import { useWorkspaceStore } from "@/src/store/workspace.store";
import { useSignal } from "../hooks/useSignal";
import { SignalHistory } from "./SignalHistory";

export function SignalPanel() {
  const symbol = useWorkspaceStore((state) => state.symbol);

  const timeframe = useWorkspaceStore((state) => state.timeframe);

  const { data, isLoading, error } = useSignal(symbol, timeframe);

  if (isLoading) {
    return <div className="p-4">Loading signal...</div>;
  }

  if (error || !data) {
    return <div className="p-4 text-red-500">Failed to load signal</div>;
  }

  const signalColors = {
    BUY: "text-green-400",
    SELL: "text-red-400",
    HOLD: "text-yellow-400",
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-6 p-4">
      <div>
        <p className="mb-2 text-xs uppercase text-zinc-500">Signal</p>

        <h2 className={`text-3xl font-bold ${signalColors[data.signal]}`}>
          {data.signal}
        </h2>
      </div>

      <div>
        <p className="mb-2 text-xs uppercase text-zinc-500">Confidence</p>

        <div className="h-2 rounded bg-zinc-800">
          <div
            className="h-2 rounded bg-blue-500"
            style={{
              width: `${data.confidence * 100}%`,
            }}
          />
        </div>

        <p className="mt-2 text-sm">{(data.confidence * 100).toFixed(0)}%</p>
      </div>

      <div>
        <p className="mb-2 text-xs uppercase text-zinc-500">Strength</p>

        <p className="text-lg">{data.strength}</p>
      </div>

      <div>
        <p className="mb-3 text-xs uppercase text-zinc-500">Indicators</p>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>EMA 20</span>

            <span>{data.ema_fast.toFixed(5)}</span>
          </div>

          <div className="flex justify-between">
            <span>EMA 50</span>

            <span>{data.ema_slow.toFixed(5)}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 pt-4 text-xs text-zinc-500">
        {symbol}
        {" • "}
        {timeframe}
      </div>
      <SignalHistory />
    </div>
  );
}

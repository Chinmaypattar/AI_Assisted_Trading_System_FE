"use client";

import { useWorkspaceStore } from "@/src/store/workspace.store";

import { useCandles } from "@/src/features/market/hooks/useCandles";

export function WorkspaceStatus() {
  const symbol =
    useWorkspaceStore(
      (state) => state.symbol
    );

  const timeframe =
    useWorkspaceStore(
      (state) => state.timeframe
    );

  const {
    dataUpdatedAt,
    isFetching,
    error,
  } = useCandles(
    symbol,
    timeframe
  );

  const secondsAgo = Math.floor(
    (Date.now() - dataUpdatedAt) / 1000
  );

  return (
    <div className="flex items-center gap-6">
      <div>
        <span className="text-zinc-500">
          Symbol:
        </span>{" "}
        {symbol}
      </div>

      <div>
        <span className="text-zinc-500">
          TF:
        </span>{" "}
        {timeframe}
      </div>

      <div>
        <span className="text-zinc-500">
          Updated:
        </span>{" "}
        {secondsAgo}s ago
      </div>

      <div>
        {error ? (
          <span className="text-red-400">
            Offline
          </span>
        ) : isFetching ? (
          <span className="text-yellow-400">
            Syncing
          </span>
        ) : (
          <span className="text-green-400">
            Connected
          </span>
        )}
      </div>
    </div>
  );
}
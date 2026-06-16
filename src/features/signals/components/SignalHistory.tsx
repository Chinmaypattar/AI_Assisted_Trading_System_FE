"use client";

import { useWorkspaceStore } from "@/src/store/workspace.store";

import { useSignalHistory }
from "../hooks/useSignalHistory";

export function SignalHistory() {
  const symbol =
    useWorkspaceStore(
      (state) => state.symbol
    );

  const timeframe =
    useWorkspaceStore(
      (state) => state.timeframe
    );

  const {
    data,
    isLoading,
  } = useSignalHistory(
    symbol,
    timeframe
  );

  if (isLoading) {
    return (
      <div className="p-4">
        Loading history...
      </div>
    );
  }

  if (!data?.length) {
    return null;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <h3 className="text-xs uppercase text-zinc-500">
        Signal History
      </h3>

      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
        {data.map((item) => (
          <div
            key={item.id}
            className="rounded border border-zinc-800 p-2"
          >
            <div className="flex justify-between">
              <span>
                {item.signal}
              </span>

              <span className="text-zinc-500 text-xs">
                {new Date(
                  item.created_at
                ).toLocaleTimeString()}
              </span>
            </div>

            <div className="mt-1 text-xs text-zinc-500">
              {item.strength}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { WorkspaceStatus } from "@/src/features/workspace/components/WorkspaceStatus";

import { TIMEFRAMES } from "@/src/features/workspace/constants/timeframes";

import { useWorkspaceStore } from "@/src/store/workspace.store";

export function Topbar() {
  const timeframe =
    useWorkspaceStore(
      (state) => state.timeframe
    );

  const setTimeframe =
    useWorkspaceStore(
      (state) => state.setTimeframe
    );

  return (
    <header className="h-14 border-b border-zinc-800 px-4 flex items-center justify-between">
      <WorkspaceStatus />

      <div className="flex gap-2">
        {TIMEFRAMES.map((item) => (
          <button
            key={item}
            onClick={() =>
              setTimeframe(item)
            }
            className={`rounded-md px-3 py-1 text-sm ${
              item === timeframe
                ? "bg-zinc-800 text-white"
                : "text-zinc-400"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </header>
  );
}
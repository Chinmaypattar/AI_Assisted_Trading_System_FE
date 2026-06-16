"use client";

import { FOREX_SYMBOLS } from "../constants/symbols";

import { useWorkspaceStore } from "@/src/store/workspace.store";

export function Watchlist() {
  const symbol =
    useWorkspaceStore((state) => state.symbol);

  const setSymbol =
    useWorkspaceStore(
      (state) => state.setSymbol
    );

  return (
    <div className="p-3">
      <h2 className="mb-4 text-sm font-semibold text-zinc-400">
        WATCHLIST
      </h2>

      <div className="space-y-2">
        {FOREX_SYMBOLS.map((item) => {
          const active =
            item === symbol;

          return (
            <button
              key={item}
              onClick={() =>
                setSymbol(item)
              }
              className={`
                w-full rounded-md px-3 py-2 text-left text-sm transition-colors
                ${
                  active
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }
              `}
            >
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}
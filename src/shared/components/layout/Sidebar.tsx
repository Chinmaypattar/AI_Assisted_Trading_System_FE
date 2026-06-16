import { Watchlist } from "@/src/features/watchlist/components/Watchlist";

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950">
      <Watchlist />
    </aside>
  );
}
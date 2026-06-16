import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

type Props = {
  children: React.ReactNode;
  rightPanel?: React.ReactNode;
};

export function DashboardLayout({
  children,
  rightPanel,
}: Props) {
  return (
    <div className="h-screen flex bg-zinc-950 text-zinc-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <div className="flex-1 flex overflow-hidden">
          <main className="flex-1 overflow-auto">
            {children}
          </main>

          {rightPanel && (
            <aside className="w-80 border-l border-zinc-800">
              {rightPanel}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
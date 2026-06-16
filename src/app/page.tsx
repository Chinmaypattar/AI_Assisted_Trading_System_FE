import { DashboardLayout } from "@/src/shared/components/layout/DashboardLayout";
import { MarketDashboard } from "../features/chart/components/MarketDashboard";
import { SignalPanel } from "../features/signals/components/SignalPanel";



export default function HomePage() {
  return (
    <DashboardLayout
     rightPanel={<SignalPanel />}
    >
      <MarketDashboard />
    </DashboardLayout>
  );
}
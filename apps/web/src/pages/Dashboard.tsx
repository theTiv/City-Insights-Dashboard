import Sidebar from "../components/Sidebar";
import SummaryCards from "../components/SummaryCards";
import DrilldownBar from "../components/charts/DrilldownBar";
import TrendLine from "../components/charts/TrendLine";
import BubbleCompare from "../components/charts/BubbleCompare";

export default function Dashboard() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 p-4 space-y-4 overflow-auto">
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DrilldownBar />
          <TrendLine />
        </div>
        <BubbleCompare />
      </main>
    </div>
  );
}

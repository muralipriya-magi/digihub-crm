import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatCards from "@/components/dashboard/StateCards";
import GrowthChart from "@/components/dashboard/GrowthChart";
import RecentActivity from "@/components/dashboard/RecentActivity";
import QuickActions from "@/components/dashboard/QuickActions";

export const metadata = {
  title: "Dashboard | Ragathisri Digihub",
  description: "Overview of your AI marketing workspace.",
};

export default function DashboardPage() {
  return (
    <div className="dashboard-page space-y-6">
      <WelcomeBanner />
      <StatCards />
      <QuickActions />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GrowthChart />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}

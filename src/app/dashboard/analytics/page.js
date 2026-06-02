export const metadata = {
  title: "Analytics | Ragathisri Digihub",
  description: "Campaign and growth analytics.",
};

import AnalyticsDashboard from "../../../components/dashboard/analytics/AnalyticsDashboard";

export default function AnalyticsPage() {
  return (
    <div className="dashboard-page">
      <AnalyticsDashboard />
    </div>
  );
}

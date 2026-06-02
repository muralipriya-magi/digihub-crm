"use client";

import AnalyticsStatsBar from "@/components/dashboard/analytics/AnalyticsStatsBar";
import RevenueChart from "@/components/dashboard/analytics/RevenueChart";
import TrafficSourcesCard from "@/components/dashboard/analytics/TrafficSourcesCard";
import TopPerformingCard from "@/components/dashboard/analytics/TopPerformingCard";

export default function AnalyticsPage() {
  return (
    <div
      className="min-h-screen w-full p-4 md:p-6 lg:p-8 space-y-6"
      style={{
        background: "linear-gradient(135deg, #F8E7E7 0%, #EEF4FF 100%)",
      }}
    >
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Analytics{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, #EC4899, #C084FC, #60A5FA)",
            }}
          >
            Overview
          </span>
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Track your growth, campaigns and revenue all in one place.
        </p>
      </div>

      {/* 1. Stats bar */}
      <AnalyticsStatsBar />

      {/* 2. Revenue chart — full width */}
      <RevenueChart />

      {/* 3. Traffic + Top Performing side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TrafficSourcesCard />
        <TopPerformingCard />
      </div>
    </div>
  );
}
"use client";

import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  {
    label: "Total Leads",
    value: 324,
    delta: "+12%",
    description: "Growth from last week",
    color: "#6366F1",
  },
  {
    label: "Converted Leads",
    value: 124,
    delta: "+18%",
    description: "Conversion growth",
    color: "#EC4899",
  },
  {
    label: "Lost Leads",
    value: 28,
    delta: "-4%",
    description: "Retention improvement",
    color: "#F59E0B",
  },
  {
    label: "Revenue",
    value: "₹12.4L",
    delta: "+22%",
    description: "Projected monthly revenue",
    color: "#34D399",
  },
];

const conversionData = [
  { name: "Mon", leads: 42, converted: 14 },
  { name: "Tue", leads: 55, converted: 18 },
  { name: "Wed", leads: 48, converted: 16 },
  { name: "Thu", leads: 62, converted: 22 },
  { name: "Fri", leads: 71, converted: 28 },
  { name: "Sat", leads: 58, converted: 20 },
  { name: "Sun", leads: 67, converted: 26 },
];

const activityData = [
  { time: "09:12", action: "New lead added", person: "Priya Sharma", status: "New" },
  { time: "10:05", action: "Lead converted", person: "Arjun Mehta", status: "Converted" },
  { time: "11:20", action: "Pipeline updated", person: "Nisha Rao", status: "In Progress" },
  { time: "13:35", action: "Lead marked lost", person: "Amit Singh", status: "Lost" },
  { time: "15:10", action: "Revenue target updated", person: "Marketing Team", status: "Update" },
];

const progressData = [
  { name: "Conversion", value: 38 },
  { name: "Open", value: 62 },
];

export default function AnalyticsDashboard() {
  const conversionRate = useMemo(() => {
    const total = conversionData.reduce((sum, item) => sum + item.leads, 0);
    const converted = conversionData.reduce((sum, item) => sum + item.converted, 0);
    return total ? Math.round((converted / total) * 100) : 0;
  }, []);

  return (
    <div className="space-y-6">
      <div className="page-intro">
        <h1 className="page-title">
          Analytics <span className="brand-gradient-text">Dashboard</span>
        </h1>
        <p>
          Analyze lead performance, conversion trends, and revenue movement in one
          unified workspace.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-4 lg:grid-cols-2">
        {stats.map((item) => (
          <div
            key={item.label}
            className="glass-panel-soft rounded-3xl p-6 shadow-sm"
            style={{
              border: "1px solid rgba(192,132,252,0.12)",
              background: "rgba(255,255,255,0.82)",
              backdropFilter: "blur(18px)",
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">
                  {item.label}
                </p>
                <p className="mt-4 text-3xl font-extrabold text-slate-900">
                  {item.value}
                </p>
              </div>
              <div
                className="rounded-3xl px-3 py-2 text-xs font-semibold text-white"
                style={{
                  background: item.color,
                  boxShadow: `0 10px 24px ${item.color}22`,
                }}
              >
                {item.delta}
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-500">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
        <div className="glass-panel-soft rounded-3xl p-6 xl:col-span-2" style={{ border: "1px solid rgba(192,132,252,0.12)", background: "rgba(255,255,255,0.88)", backdropFilter: "blur(18px)" }}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">
                Conversion Trend
              </p>
              <h2 className="mt-3 text-xl font-bold text-slate-900">Weekly Lead Performance</h2>
            </div>
            <div className="rounded-3xl bg-slate-900/5 px-4 py-3 text-sm font-semibold text-slate-700">
              Conversion rate: {conversionRate}%
            </div>
          </div>

          <div className="mt-6 h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={conversionData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.38} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid rgba(192,132,252,0.16)", boxShadow: "0 16px 48px rgba(15,23,42,0.08)" }} />
                <Area type="monotone" dataKey="converted" stroke="#6366F1" fill="url(#leadGrad)" strokeWidth={3} />
                <Area type="monotone" dataKey="leads" stroke="#EC4899" fillOpacity={0} strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel-soft rounded-3xl p-6" style={{ border: "1px solid rgba(192,132,252,0.12)", background: "rgba(255,255,255,0.88)", backdropFilter: "blur(18px)" }}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">
                Conversion rate
              </p>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">{conversionRate}%</h2>
            </div>
            <div className="rounded-2xl bg-fuchsia-50 px-3 py-2 text-sm font-semibold text-fuchsia-700">
              Live estimate
            </div>
          </div>
          <div className="mt-6 h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={progressData} dataKey="value" nameKey="name" innerRadius={56} outerRadius={88} paddingAngle={4}>
                  {progressData.map((entry, index) => (
                    <Cell key={entry.name} fill={index === 0 ? "#EC4899" : "#E0E7FF"} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid rgba(192,132,252,0.16)", boxShadow: "0 16px 48px rgba(15,23,42,0.08)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="glass-panel-soft rounded-3xl p-6" style={{ border: "1px solid rgba(192,132,252,0.12)", background: "rgba(255,255,255,0.88)", backdropFilter: "blur(18px)" }}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">Recent Activity</p>
              <h2 className="mt-3 text-xl font-bold text-slate-900">Latest CRM updates</h2>
            </div>
            <button className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
              View all
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {activityData.map((item) => (
              <div key={`${item.time}-${item.person}`} className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.action}</p>
                    <p className="text-xs text-slate-500">{item.person}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">{item.time}</span>
                </div>
                <div className="mt-3 text-xs text-slate-500">Status: {item.status}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel-soft rounded-3xl p-6" style={{ border: "1px solid rgba(192,132,252,0.12)", background: "rgba(255,255,255,0.88)", backdropFilter: "blur(18px)" }}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">Revenue</p>
              <h2 className="mt-3 text-xl font-bold text-slate-900">Revenue mix</h2>
            </div>
            <span className="rounded-2xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">₹12.4L / month</span>
          </div>
          <div className="mt-6 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid rgba(192,132,252,0.16)", boxShadow: "0 16px 48px rgba(15,23,42,0.08)" }} />
                <Bar dataKey="leads" radius={[12, 12, 0, 0]} fill="#6366F1" />
                <Bar dataKey="converted" radius={[12, 12, 0, 0]} fill="#EC4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

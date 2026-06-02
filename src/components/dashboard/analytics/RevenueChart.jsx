"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const monthlyData = [
  { period: "Jan", revenue: 8200,  leads: 420,  visitors: 3200 },
  { period: "Feb", revenue: 11500, leads: 580,  visitors: 4100 },
  { period: "Mar", revenue: 10800, leads: 510,  visitors: 3900 },
  { period: "Apr", revenue: 15200, leads: 730,  visitors: 5200 },
  { period: "May", revenue: 14100, leads: 690,  visitors: 4800 },
  { period: "Jun", revenue: 18400, leads: 870,  visitors: 6300 },
  { period: "Jul", revenue: 20100, leads: 940,  visitors: 7100 },
  { period: "Aug", revenue: 21800, leads: 1020, visitors: 7800 },
  { period: "Sep", revenue: 20500, leads: 980,  visitors: 7400 },
  { period: "Oct", revenue: 22900, leads: 1100, visitors: 8200 },
  { period: "Nov", revenue: 23600, leads: 1180, visitors: 8700 },
  { period: "Dec", revenue: 24000, leads: 1248, visitors: 9100 },
];

const weeklyData = [
  { period: "Mon", revenue: 3200, leads: 48,  visitors: 820  },
  { period: "Tue", revenue: 4100, leads: 62,  visitors: 1040 },
  { period: "Wed", revenue: 3800, leads: 55,  visitors: 960  },
  { period: "Thu", revenue: 5200, leads: 78,  visitors: 1320 },
  { period: "Fri", revenue: 4700, leads: 71,  visitors: 1180 },
  { period: "Sat", revenue: 3900, leads: 59,  visitors: 980  },
  { period: "Sun", revenue: 2800, leads: 42,  visitors: 710  },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-4 py-3 text-xs shadow-xl"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(192,132,252,0.2)",
        }}
      >
        <p className="font-bold text-gray-700 mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.dataKey} className="font-semibold" style={{ color: p.color }}>
            {p.dataKey === "revenue" ? `₹${p.value.toLocaleString()}` : p.value.toLocaleString()}
            <span className="text-gray-400 font-normal ml-1 capitalize">{p.dataKey}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const ranges = ["Weekly", "Monthly"];
const metrics = [
  { key: "revenue",  label: "Revenue",  color: "#EC4899" },
  { key: "leads",    label: "Leads",    color: "#C084FC" },
  { key: "visitors", label: "Visitors", color: "#60A5FA" },
];

export default function RevenueChart() {
  const [range, setRange]       = useState("Monthly");
  const [chartType, setChartType] = useState("area");
  const [activeMetrics, setActiveMetrics] = useState(["revenue", "leads"]);

  const data = range === "Monthly" ? monthlyData : weeklyData;

  const toggleMetric = (key) => {
    setActiveMetrics((prev) =>
      prev.includes(key)
        ? prev.length > 1 ? prev.filter((m) => m !== key) : prev
        : [...prev, key]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-base font-bold text-gray-800">Performance Overview</h2>
          <p className="text-xs text-gray-400 mt-0.5">Revenue, Leads & Visitors</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Metric toggles */}
          {metrics.map((m) => (
            <button
              key={m.key}
              onClick={() => toggleMetric(m.key)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={
                activeMetrics.includes(m.key)
                  ? { background: `${m.color}18`, color: m.color, border: `1px solid ${m.color}40` }
                  : { background: "rgba(255,255,255,0.5)", color: "#9CA3AF", border: "1px solid rgba(0,0,0,0.06)" }
              }
            >
              <span className="w-2 h-2 rounded-full" style={{ background: activeMetrics.includes(m.key) ? m.color : "#D1D5DB" }} />
              {m.label}
            </button>
          ))}

          {/* Range toggle */}
          <div
            className="flex rounded-xl overflow-hidden"
            style={{ border: "1px solid rgba(192,132,252,0.2)" }}
          >
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className="px-3 py-1.5 text-xs font-semibold transition-all"
                style={
                  range === r
                    ? { background: "linear-gradient(90deg,#EC4899,#C084FC)", color: "#fff" }
                    : { background: "transparent", color: "#6B7280" }
                }
              >
                {r}
              </button>
            ))}
          </div>

          {/* Chart type toggle */}
          <div
            className="flex rounded-xl overflow-hidden"
            style={{ border: "1px solid rgba(192,132,252,0.2)" }}
          >
            {[["area", "Area"], ["bar", "Bar"]].map(([type, label]) => (
              <button
                key={type}
                onClick={() => setChartType(type)}
                className="px-3 py-1.5 text-xs font-semibold transition-all"
                style={
                  chartType === type
                    ? { background: "linear-gradient(90deg,#C084FC,#60A5FA)", color: "#fff" }
                    : { background: "transparent", color: "#6B7280" }
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
        {chartType === "area" ? (
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              {metrics.map((m) => (
                <linearGradient key={m.key} id={`grad_${m.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={m.color} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={m.color} stopOpacity={0.01} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis dataKey="period" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            {metrics.filter((m) => activeMetrics.includes(m.key)).map((m) => (
              <Area
                key={m.key}
                type="monotone"
                dataKey={m.key}
                stroke={m.color}
                strokeWidth={2.5}
                fill={`url(#grad_${m.key})`}
                dot={{ r: 3, fill: m.color, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </AreaChart>
        ) : (
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis dataKey="period" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            {metrics.filter((m) => activeMetrics.includes(m.key)).map((m) => (
              <Bar key={m.key} dataKey={m.key} fill={m.color} radius={[4, 4, 0, 0]} opacity={0.85} />
            ))}
          </BarChart>
        )}
      </ResponsiveContainer>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  defs,
  linearGradient,
  stop,
} from "recharts";
import { BsArrowUpRight } from "react-icons/bs";

const data = [
  { month: "Jan", leads: 420, revenue: 8200 },
  { month: "Feb", leads: 580, revenue: 11500 },
  { month: "Mar", leads: 510, revenue: 10800 },
  { month: "Apr", leads: 730, revenue: 15200 },
  { month: "May", leads: 690, revenue: 14100 },
  { month: "Jun", leads: 870, revenue: 18400 },
  { month: "Jul", leads: 940, revenue: 20100 },
  { month: "Aug", leads: 1020, revenue: 21800 },
  { month: "Sep", leads: 980, revenue: 20500 },
  { month: "Oct", leads: 1100, revenue: 22900 },
  { month: "Nov", leads: 1180, revenue: 23600 },
  { month: "Dec", leads: 1248, revenue: 24000 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-4 py-3 text-sm"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(192,132,252,0.25)",
          boxShadow: "0 8px 24px rgba(192,132,252,0.15)",
        }}
      >
        <p className="font-bold text-gray-700 mb-1">{label}</p>
        <p className="text-pink-500 font-semibold">
          Leads:{" "}
          <span className="text-gray-800">{payload[0]?.value.toLocaleString()}</span>
        </p>
        <p className="text-purple-500 font-semibold">
          Revenue:{" "}
          <span className="text-gray-800">₹{payload[1]?.value.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function GrowthChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.85), rgba(255,255,255,0.6))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow:
          "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-bold text-gray-800">Growth Analytics</h2>
          <p className="text-xs text-gray-400 mt-0.5">Leads & Revenue — This Year</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Legend */}
          <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-pink-400 inline-block" />
              Leads
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-400 inline-block" />
              Revenue
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg text-white"
            style={{
              background: "linear-gradient(90deg, #EC4899, #C084FC)",
              boxShadow: "0 4px 12px rgba(192,132,252,0.35)",
            }}
          >
            Report <BsArrowUpRight />
          </motion.button>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EC4899" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#EC4899" stopOpacity={0.01} />
            </linearGradient>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C084FC" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#C084FC" stopOpacity={0.01} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip content={<CustomTooltip />} />

          <Area
            type="monotone"
            dataKey="leads"
            stroke="#EC4899"
            strokeWidth={2.5}
            fill="url(#leadsGrad)"
            dot={{ r: 3, fill: "#EC4899", strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#EC4899" }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#C084FC"
            strokeWidth={2.5}
            fill="url(#revenueGrad)"
            dot={{ r: 3, fill: "#C084FC", strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#C084FC" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

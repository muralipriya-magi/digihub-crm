"use client";

import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const sources = [
  { name: "Instagram", value: 38, color: "#EC4899" },
  { name: "Google",    value: 27, color: "#60A5FA" },
  { name: "Facebook",  value: 18, color: "#C084FC" },
  { name: "LinkedIn",  value: 10, color: "#34D399" },
  { name: "Referral",  value: 7,  color: "#F59E0B" },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-3 py-2 text-xs shadow-xl"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(192,132,252,0.2)",
        }}
      >
        <p className="font-bold" style={{ color: payload[0].payload.color }}>
          {payload[0].name}
        </p>
        <p className="text-gray-600 font-semibold">{payload[0].value}% of traffic</p>
      </div>
    );
  }
  return null;
};

export default function TrafficSourcesCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(236,72,153,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="mb-4">
        <h2 className="text-base font-bold text-gray-800">Traffic Sources</h2>
        <p className="text-xs text-gray-400 mt-0.5">Where your visitors come from</p>
      </div>

      {/* Donut chart */}
      <div className="relative">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={sources}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
              animationBegin={300}
              animationDuration={800}
            >
              {sources.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-black text-gray-800">48K</span>
          <span className="text-[10px] text-gray-400 font-medium">Visitors</span>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2.5 mt-2">
        {sources.map((source, i) => (
          <motion.div
            key={source.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.07 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ background: source.color }}
              />
              <span className="text-xs font-semibold text-gray-600">{source.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="h-1.5 rounded-full w-20 overflow-hidden"
                style={{ background: "rgba(0,0,0,0.06)" }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: source.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${source.value}%` }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: "easeOut" }}
                />
              </div>
              <span className="text-xs font-bold text-gray-700 w-8 text-right">
                {source.value}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

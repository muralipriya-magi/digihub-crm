"use client";

import { motion } from "framer-motion";
import { RiUserFollowLine, RiBarChartBoxLine, RiMoneyRupeeCircleLine, RiEyeLine } from "react-icons/ri";
import { BsArrowUp, BsArrowDown } from "react-icons/bs";

const stats = [
  {
    id: 1, label: "Total Visitors", value: "48,292",
    change: "+22%", trend: "up",
    icon: RiEyeLine,
    gradient: "linear-gradient(135deg, #EC4899, #F472B6)",
    glow: "rgba(236,72,153,0.12)", border: "rgba(236,72,153,0.2)",
  },
  {
    id: 2, label: "New Leads", value: "1,248",
    change: "+12%", trend: "up",
    icon: RiUserFollowLine,
    gradient: "linear-gradient(135deg, #C084FC, #A855F7)",
    glow: "rgba(192,132,252,0.12)", border: "rgba(192,132,252,0.2)",
  },
  {
    id: 3, label: "Campaigns Run", value: "28",
    change: "+3 new", trend: "up",
    icon: RiBarChartBoxLine,
    gradient: "linear-gradient(135deg, #60A5FA, #3B82F6)",
    glow: "rgba(96,165,250,0.12)", border: "rgba(96,165,250,0.2)",
  },
  {
    id: 4, label: "Total Revenue", value: "₹2.4L",
    change: "+18%", trend: "up",
    icon: RiMoneyRupeeCircleLine,
    gradient: "linear-gradient(135deg, #34D399, #10B981)",
    glow: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.2)",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function AnalyticsStatsBar() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            className="relative overflow-hidden rounded-2xl p-5"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: `1px solid ${stat.border}`,
              boxShadow: `0 4px 20px ${stat.glow}, inset 0 1px 0 rgba(255,255,255,0.9)`,
              transition: "transform 0.3s ease",
            }}
          >
            <div
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-25 pointer-events-none"
              style={{ background: stat.gradient, filter: "blur(20px)" }}
            />
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 shadow-sm"
              style={{ background: stat.gradient }}
            >
              <Icon className="text-white text-lg" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-gray-800 leading-none mb-2">
              {stat.value}
            </p>
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: stat.trend === "up" ? "rgba(52,211,153,0.12)" : "rgba(239,68,68,0.1)",
                color: stat.trend === "up" ? "#059669" : "#DC2626",
              }}
            >
              {stat.trend === "up" ? <BsArrowUp /> : <BsArrowDown />}
              {stat.change}
            </span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

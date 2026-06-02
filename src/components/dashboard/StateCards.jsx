"use client";

import { motion } from "framer-motion";
import { HiUsers } from "react-icons/hi";
import { MdOutlineCampaign } from "react-icons/md";
import { RiSeoLine } from "react-icons/ri";
import { BsCurrencyRupee } from "react-icons/bs";

const stats = [
  {
    id: 1,
    label: "Total Leads",
    value: "1,248",
    change: "+12%",
    changeType: "up",
    icon: HiUsers,
    gradient: "linear-gradient(135deg, #EC4899, #F472B6)",
    bgGlow: "rgba(236,72,153,0.12)",
    borderColor: "rgba(236,72,153,0.2)",
  },
  {
    id: 2,
    label: "SEO Score",
    value: "92%",
    change: "+5%",
    changeType: "up",
    icon: RiSeoLine,
    gradient: "linear-gradient(135deg, #C084FC, #A855F7)",
    bgGlow: "rgba(192,132,252,0.12)",
    borderColor: "rgba(192,132,252,0.2)",
  },
  {
    id: 3,
    label: "Campaigns",
    value: "28",
    change: "+3 new",
    changeType: "up",
    icon: MdOutlineCampaign,
    gradient: "linear-gradient(135deg, #60A5FA, #3B82F6)",
    bgGlow: "rgba(96,165,250,0.12)",
    borderColor: "rgba(96,165,250,0.2)",
  },
  {
    id: 4,
    label: "Revenue",
    value: "₹24K",
    change: "+18%",
    changeType: "up",
    icon: BsCurrencyRupee,
    gradient: "linear-gradient(135deg, #34D399, #10B981)",
    bgGlow: "rgba(52,211,153,0.12)",
    borderColor: "rgba(52,211,153,0.2)",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function StatCards() {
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
            whileHover={{ y: -4, boxShadow: `0 16px 40px ${stat.bgGlow}` }}
            className="relative overflow-hidden rounded-2xl p-5 cursor-default"
            style={{
              background: `linear-gradient(145deg, rgba(255,255,255,0.85), rgba(255,255,255,0.6))`,
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: `1px solid ${stat.borderColor}`,
              boxShadow: `0 4px 20px ${stat.bgGlow}, inset 0 1px 0 rgba(255,255,255,0.9)`,
              transition: "box-shadow 0.3s ease, transform 0.3s ease",
            }}
          >
            {/* Glow blob */}
            <div
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-30 pointer-events-none"
              style={{ background: stat.gradient, filter: "blur(20px)" }}
            />

            {/* Icon */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 shadow-sm"
              style={{ background: stat.gradient }}
            >
              <Icon className="text-white text-lg" />
            </div>

            {/* Label */}
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
              {stat.label}
            </p>

            {/* Value */}
            <p className="text-2xl md:text-3xl font-bold text-gray-800 leading-none mb-2">
              {stat.value}
            </p>

            {/* Change badge */}
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: stat.changeType === "up"
                  ? "rgba(52,211,153,0.15)"
                  : "rgba(239,68,68,0.12)",
                color: stat.changeType === "up" ? "#059669" : "#DC2626",
              }}
            >
              {stat.changeType === "up" ? "▲" : "▼"} {stat.change}
            </span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

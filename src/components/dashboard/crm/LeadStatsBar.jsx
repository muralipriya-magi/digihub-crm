"use client";

import { motion } from "framer-motion";
import { BsPersonCheckFill, BsPersonXFill } from "react-icons/bs";
import { HiUsers } from "react-icons/hi";
import { RiUserFollowLine } from "react-icons/ri";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function LeadStatsBar({ stats }) {
  const cards = [
    {
      id: 1,
      label: "Total Leads",
      value: stats.total,
      change: "Zoho sync",
      icon: HiUsers,
      gradient: "linear-gradient(135deg, #EC4899, #F472B6)",
      glow: "rgba(236,72,153,0.12)",
      border: "rgba(236,72,153,0.2)",
    },
    {
      id: 2,
      label: "Converted",
      value: stats.converted,
      change: "Won opportunities",
      icon: BsPersonCheckFill,
      gradient: "linear-gradient(135deg, #34D399, #10B981)",
      glow: "rgba(52,211,153,0.12)",
      border: "rgba(52,211,153,0.2)",
    },
    {
      id: 3,
      label: "In Progress",
      value: stats.inProgress,
      change: "Active follow-ups",
      icon: RiUserFollowLine,
      gradient: "linear-gradient(135deg, #C084FC, #A855F7)",
      glow: "rgba(192,132,252,0.12)",
      border: "rgba(192,132,252,0.2)",
    },
    {
      id: 4,
      label: "Lost Leads",
      value: stats.lost,
      change: "Needs re-engagement",
      icon: BsPersonXFill,
      gradient: "linear-gradient(135deg, #FB923C, #EF4444)",
      glow: "rgba(251,146,60,0.12)",
      border: "rgba(251,146,60,0.2)",
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            className="glass-panel-soft relative overflow-hidden rounded-2xl p-5"
            style={{
              borderColor: card.border,
              boxShadow: `0 4px 20px ${card.glow}, inset 0 1px 0 rgba(255,255,255,0.9)`,
            }}
          >
            <div
              className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-25"
              style={{ background: card.gradient, filter: "blur(20px)" }}
            />
            <div
              className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl shadow-sm"
              style={{ background: card.gradient }}
            >
              <Icon className="text-lg text-white" />
            </div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-gray-400">
              {card.label}
            </p>
            <p className="mb-2 text-2xl font-bold leading-none text-gray-800">{card.value}</p>
            <span className="text-[11px] font-medium text-gray-400">{card.change}</span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

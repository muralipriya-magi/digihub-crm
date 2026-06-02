"use client";

import { motion } from "framer-motion";
import { RiSeoLine, RiSparklingFill } from "react-icons/ri";
import { MdOutlineCampaign } from "react-icons/md";
import { HiUsers } from "react-icons/hi";
import { BsImageFill } from "react-icons/bs";
import { FiClock } from "react-icons/fi";

const activities = [
  {
    id: 1,
    icon: HiUsers,
    color: "#EC4899",
    bgColor: "rgba(236,72,153,0.1)",
    title: "New lead captured",
    subtitle: "Priya Sharma via Instagram DM",
    time: "2 min ago",
    badge: "CRM",
    badgeColor: "rgba(236,72,153,0.12)",
    badgeText: "#EC4899",
  },
  {
    id: 2,
    icon: RiSparklingFill,
    color: "#C084FC",
    bgColor: "rgba(192,132,252,0.1)",
    title: "AI Caption generated",
    subtitle: "Diwali sale post — 5 captions ready",
    time: "18 min ago",
    badge: "AI",
    badgeColor: "rgba(192,132,252,0.12)",
    badgeText: "#A855F7",
  },
  {
    id: 3,
    icon: RiSeoLine,
    color: "#60A5FA",
    bgColor: "rgba(96,165,250,0.1)",
    title: "SEO score improved",
    subtitle: "ragathisridigihub.com → 92 / 100",
    time: "1 hr ago",
    badge: "SEO",
    badgeColor: "rgba(96,165,250,0.12)",
    badgeText: "#3B82F6",
  },
  {
    id: 4,
    icon: BsImageFill,
    color: "#34D399",
    bgColor: "rgba(52,211,153,0.1)",
    title: "Poster exported",
    subtitle: "Festive Offer — 1080×1080 PNG",
    time: "3 hr ago",
    badge: "Poster",
    badgeColor: "rgba(52,211,153,0.12)",
    badgeText: "#059669",
  },
  {
    id: 5,
    icon: MdOutlineCampaign,
    color: "#F59E0B",
    bgColor: "rgba(245,158,11,0.1)",
    title: "Campaign launched",
    subtitle: "Meta Ads — Nov Festival Campaign",
    time: "Yesterday",
    badge: "Campaign",
    badgeColor: "rgba(245,158,11,0.12)",
    badgeText: "#D97706",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl p-5 md:p-6 h-full"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.85), rgba(255,255,255,0.6))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow:
          "0 8px 32px rgba(236,72,153,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-gray-800">Recent Activity</h2>
          <p className="text-xs text-gray-400 mt-0.5">Latest platform events</p>
        </div>
        <button className="text-xs font-semibold text-purple-500 hover:text-pink-500 transition-colors">
          View all →
        </button>
      </div>

      {/* Activity list */}
      <motion.ul
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {activities.map((item) => {
          const Icon = item.icon;
          return (
            <motion.li
              key={item.id}
              variants={itemVariants}
              whileHover={{ x: 4 }}
              className="flex items-center gap-3 p-3 rounded-xl cursor-default transition-all"
              style={{
                background: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(255,255,255,0.7)",
              }}
            >
              {/* Icon bubble */}
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: item.bgColor }}
              >
                <Icon style={{ color: item.color }} className="text-base" />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-700 truncate">
                  {item.title}
                </p>
                <p className="text-xs text-gray-400 truncate">{item.subtitle}</p>
              </div>

              {/* Right: badge + time */}
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: item.badgeColor,
                    color: item.badgeText,
                  }}
                >
                  {item.badge}
                </span>
                <span className="flex items-center gap-0.5 text-[10px] text-gray-400">
                  <FiClock className="text-[10px]" />
                  {item.time}
                </span>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </motion.div>
  );
}

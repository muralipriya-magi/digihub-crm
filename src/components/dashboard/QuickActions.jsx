"use client";

import { motion } from "framer-motion";
import { RiSparklingFill, RiSeoLine } from "react-icons/ri";
import { BsImageFill, BsPeopleFill } from "react-icons/bs";
import { MdOutlineCampaign } from "react-icons/md";

const actions = [
  {
    id: 1,
    label: "Generate Caption",
    icon: RiSparklingFill,
    gradient: "linear-gradient(135deg, #EC4899, #F472B6)",
    glow: "rgba(236,72,153,0.3)",
    href: "/dashboard/captions",
  },
  {
    id: 2,
    label: "Create Poster",
    icon: BsImageFill,
    gradient: "linear-gradient(135deg, #C084FC, #A855F7)",
    glow: "rgba(192,132,252,0.3)",
    href: "/dashboard/poster",
  },
  {
    id: 3,
    label: "New Campaign",
    icon: MdOutlineCampaign,
    gradient: "linear-gradient(135deg, #60A5FA, #3B82F6)",
    glow: "rgba(96,165,250,0.3)",
    href: "/dashboard/campaigns",
  },
  {
    id: 4,
    label: "SEO Analyze",
    icon: RiSeoLine,
    gradient: "linear-gradient(135deg, #34D399, #10B981)",
    glow: "rgba(52,211,153,0.3)",
    href: "/dashboard/seo",
  },
  {
    id: 5,
    label: "Add Lead",
    icon: BsPeopleFill,
    gradient: "linear-gradient(135deg, #F59E0B, #EF4444)",
    glow: "rgba(245,158,11,0.3)",
    href: "/dashboard/crm",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "backOut" } },
};

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.85), rgba(255,255,255,0.6))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow:
          "0 8px 32px rgba(96,165,250,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-gray-800">Quick Actions</h2>
          <p className="text-xs text-gray-400 mt-0.5">Jump into your tools</p>
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
      >
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <motion.a
              key={action.id}
              href={action.href}
              variants={cardVariants}
              whileHover={{
                y: -6,
                boxShadow: `0 12px 28px ${action.glow}`,
              }}
              whileTap={{ scale: 0.96 }}
              className="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer group"
              style={{
                background: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(255,255,255,0.8)",
                transition: "box-shadow 0.3s ease",
              }}
            >
              {/* Icon circle */}
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm"
                style={{ background: action.gradient }}
              >
                <Icon className="text-white text-base" />
              </div>

              {/* Label */}
              <span className="text-[11px] font-semibold text-gray-600 text-center leading-tight group-hover:text-gray-900 transition-colors">
                {action.label}
              </span>
            </motion.a>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

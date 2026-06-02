"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiInstagramLine, RiFacebookCircleLine, RiLinkedinBoxLine, RiGoogleLine } from "react-icons/ri";
import { BsArrowUp, BsArrowDown } from "react-icons/bs";

const campaigns = [
  { id: 1, name: "Diwali Mega Sale",      platform: "instagram", reach: "24.2K", leads: 182, roi: "+142%", trend: "up",   spend: "₹4,200" },
  { id: 2, name: "Nov Festival Campaign", platform: "facebook",  reach: "18.7K", leads: 134, roi: "+98%",  trend: "up",   spend: "₹3,100" },
  { id: 3, name: "SEO Package Launch",    platform: "linkedin",  reach: "9.4K",  leads: 86,  roi: "+76%",  trend: "up",   spend: "₹1,800" },
  { id: 4, name: "Google Ads — Brand",    platform: "google",    reach: "31.1K", leads: 210, roi: "+188%", trend: "up",   spend: "₹6,500" },
  { id: 5, name: "Jewellery Promotion",   platform: "instagram", reach: "12.3K", leads: 64,  roi: "+38%",  trend: "down", spend: "₹2,900" },
];

const posts = [
  { id: 1, title: "Diwali Caption Post",      platform: "instagram", likes: "4.2K", comments: 184, shares: 312, reach: "22K" },
  { id: 2, title: "SEO Tips Thread",          platform: "linkedin",  likes: "1.8K", comments: 96,  shares: 142, reach: "9K"  },
  { id: 3, title: "Before/After Client Post", platform: "instagram", likes: "6.1K", comments: 248, shares: 520, reach: "31K" },
  { id: 4, title: "Offer Banner Reel",        platform: "facebook",  likes: "3.4K", comments: 128, shares: 284, reach: "18K" },
  { id: 5, title: "Brand Story Video",        platform: "instagram", likes: "8.9K", comments: 412, shares: 780, reach: "44K" },
];

const platformConfig = {
  instagram: { icon: RiInstagramLine, color: "#EC4899", bg: "rgba(236,72,153,0.1)" },
  facebook:  { icon: RiFacebookCircleLine, color: "#3B82F6", bg: "rgba(59,130,246,0.1)" },
  linkedin:  { icon: RiLinkedinBoxLine, color: "#0A66C2", bg: "rgba(10,102,194,0.1)" },
  google:    { icon: RiGoogleLine, color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
};

const tabs = ["Top Campaigns", "Top Posts"];

export default function TopPerformingCard() {
  const [activeTab, setActiveTab] = useState("Top Campaigns");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(96,165,250,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-gray-800">Top Performing</h2>
          <p className="text-xs text-gray-400 mt-0.5">This month's best results</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={
              activeTab === tab
                ? { background: "linear-gradient(90deg,#EC4899,#C084FC)", color: "#fff", boxShadow: "0 3px 10px rgba(192,132,252,0.3)" }
                : { background: "rgba(255,255,255,0.5)", color: "#6B7280", border: "1px solid rgba(0,0,0,0.06)" }
            }
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === "Top Campaigns" ? (
          <motion.div
            key="campaigns"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-2"
          >
            {campaigns.map((c, i) => {
              const plt = platformConfig[c.platform];
              const Icon = plt.icon;
              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.8)" }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: plt.bg }}
                  >
                    <Icon style={{ color: plt.color }} className="text-base" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-700 truncate">{c.name}</p>
                    <p className="text-[10px] text-gray-400">
                      Reach: {c.reach} · Leads: {c.leads} · Spend: {c.spend}
                    </p>
                  </div>
                  <span
                    className="flex items-center gap-0.5 text-xs font-black shrink-0"
                    style={{ color: c.trend === "up" ? "#059669" : "#DC2626" }}
                  >
                    {c.trend === "up" ? <BsArrowUp /> : <BsArrowDown />}
                    {c.roi}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="posts"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-2"
          >
            {posts.map((p, i) => {
              const plt = platformConfig[p.platform];
              const Icon = plt.icon;
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.8)" }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: plt.bg }}
                  >
                    <Icon style={{ color: plt.color }} className="text-base" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-700 truncate">{p.title}</p>
                    <p className="text-[10px] text-gray-400">
                      ❤️ {p.likes} · 💬 {p.comments} · 🔁 {p.shares}
                    </p>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                    style={{ background: plt.bg, color: plt.color }}
                  >
                    {p.reach}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

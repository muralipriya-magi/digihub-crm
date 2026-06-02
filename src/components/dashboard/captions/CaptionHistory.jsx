"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiHistoryLine, RiFileCopyLine, RiCheckLine, RiDeleteBinLine } from "react-icons/ri";

const historyData = [
  {
    id: 1,
    platform: "Instagram",
    topic: "Diwali jewellery sale",
    tone: "Promotional",
    date: "Today, 10:42 AM",
    preview: "✨ This Diwali, shine brighter than ever! 🪔 Celebrate the festival of lights...",
    count: 3,
    platformColor: "#EC4899",
  },
  {
    id: 2,
    platform: "LinkedIn",
    topic: "New service launch — SEO packages",
    tone: "Professional",
    date: "Yesterday, 3:15 PM",
    preview: "Excited to announce our new SEO growth packages tailored for Indian small businesses...",
    count: 2,
    platformColor: "#0A66C2",
  },
  {
    id: 3,
    platform: "Facebook",
    topic: "Client success story",
    tone: "Storytelling",
    date: "22 May, 11:00 AM",
    preview: "From 0 to 10K followers in 3 months — here's how we helped Priya's boutique...",
    count: 3,
    platformColor: "#3B82F6",
  },
  {
    id: 4,
    platform: "Instagram",
    topic: "Monday motivation for entrepreneurs",
    tone: "Inspirational",
    date: "20 May, 9:30 AM",
    preview: "Every big brand started with one brave step. Your journey begins today 💪...",
    count: 5,
    platformColor: "#EC4899",
  },
];

function CopySnippet({ text }) {
  const [copied, setCopied] = useState(false);
  const handle = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      onClick={handle}
      className="p-1.5 rounded-lg transition-all"
      style={{ color: copied ? "#059669" : "#D1D5DB" }}
    >
      {copied ? <RiCheckLine className="text-sm" /> : <RiFileCopyLine className="text-sm" />}
    </button>
  );
}

export default function CaptionHistory() {
  const [items, setItems] = useState(historyData);

  const remove = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow:
          "0 8px 32px rgba(96,165,250,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <RiHistoryLine className="text-lg text-gray-400" />
          <div>
            <h2 className="text-base font-bold text-gray-800">Caption History</h2>
            <p className="text-xs text-gray-400 mt-0.5">Your recent generations</p>
          </div>
        </div>
        <span
          className="text-xs font-bold px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(192,132,252,0.1)",
            color: "#A855F7",
          }}
        >
          {items.length} saved
        </span>
      </div>

      {/* History list */}
      <div className="space-y-3">
        <AnimatePresence>
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12, height: 0, marginBottom: 0 }}
              transition={{ delay: i * 0.07, duration: 0.35 }}
              className="flex items-start gap-3 p-3 rounded-xl group"
              style={{
                background: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(255,255,255,0.8)",
              }}
            >
              {/* Platform dot */}
              <div
                className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                style={{ background: item.platformColor }}
              />

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background: `${item.platformColor}15`,
                      color: item.platformColor,
                    }}
                  >
                    {item.platform}
                  </span>
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: "rgba(192,132,252,0.1)",
                      color: "#A855F7",
                    }}
                  >
                    {item.tone}
                  </span>
                  <span className="text-[10px] text-gray-400">{item.count} captions</span>
                </div>

                <p className="text-xs font-semibold text-gray-700 truncate mb-0.5">
                  {item.topic}
                </p>
                <p className="text-[11px] text-gray-400 line-clamp-1">{item.preview}</p>
                <p className="text-[10px] text-gray-300 mt-1">{item.date}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <CopySnippet text={item.preview} />
                <button
                  onClick={() => remove(item.id)}
                  className="p-1.5 rounded-lg text-gray-300 hover:text-red-400 transition-colors"
                >
                  <RiDeleteBinLine className="text-sm" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {items.length === 0 && (
          <div className="text-center py-10 text-gray-400 text-sm">
            No caption history yet.
          </div>
        )}
      </div>
    </motion.div>
  );
}

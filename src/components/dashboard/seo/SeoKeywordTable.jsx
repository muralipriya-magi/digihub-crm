"use client";

import { motion } from "framer-motion";
import { BsArrowUp, BsArrowDown, BsDash } from "react-icons/bs";
import { RiSearchLine } from "react-icons/ri";

const keywords = [
  { id: 1, keyword: "digital marketing agency chennai", position: 3,  prev: 5,  volume: "2.4K", difficulty: 42, trend: "up"   },
  { id: 2, keyword: "social media management india",   position: 7,  prev: 7,  volume: "1.8K", difficulty: 55, trend: "same" },
  { id: 3, keyword: "ai caption generator free",       position: 12, prev: 18, volume: "5.1K", difficulty: 38, trend: "up"   },
  { id: 4, keyword: "seo services small business",     position: 9,  prev: 6,  volume: "3.2K", difficulty: 61, trend: "down" },
  { id: 5, keyword: "poster maker online india",       position: 5,  prev: 9,  volume: "4.7K", difficulty: 33, trend: "up"   },
  { id: 6, keyword: "lead management software saas",   position: 22, prev: 28, volume: "890",  difficulty: 48, trend: "up"   },
  { id: 7, keyword: "instagram marketing tools",       position: 14, prev: 11, volume: "6.3K", difficulty: 67, trend: "down" },
];

const difficultyLabel = (d) => {
  if (d < 40) return { label: "Easy",   color: "#34D399", bg: "rgba(52,211,153,0.1)"  };
  if (d < 60) return { label: "Medium", color: "#F59E0B", bg: "rgba(245,158,11,0.1)"  };
  return              { label: "Hard",  color: "#EF4444", bg: "rgba(239,68,68,0.1)"   };
};

const positionColor = (pos) => {
  if (pos <= 3)  return "#34D399";
  if (pos <= 10) return "#60A5FA";
  if (pos <= 20) return "#F59E0B";
  return "#EF4444";
};

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.055, duration: 0.35, ease: "easeOut" },
  }),
};

export default function SeoKeywordTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl overflow-hidden"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow:
          "0 8px 32px rgba(96,165,250,0.07), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100/80">
        <div>
          <h2 className="text-base font-bold text-gray-800">Keyword Rankings</h2>
          <p className="text-xs text-gray-400 mt-0.5">{keywords.length} keywords tracked</p>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(192,132,252,0.2)",
          }}
        >
          <RiSearchLine className="text-gray-400 text-xs" />
          <input
            placeholder="Search keyword..."
            className="bg-transparent outline-none text-xs text-gray-600 placeholder-gray-400 w-32"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100/60">
              {["Keyword", "Position", "Change", "Volume", "Difficulty"].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-widest text-gray-400"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {keywords.map((kw, i) => {
              const diff = difficultyLabel(kw.difficulty);
              const change = kw.prev - kw.position; // positive = improved
              return (
                <motion.tr
                  key={kw.id}
                  custom={i}
                  variants={rowVariants}
                  initial="hidden"
                  animate="visible"
                  className="border-b border-gray-50 hover:bg-purple-50/30 transition-colors"
                >
                  {/* Keyword */}
                  <td className="px-5 py-3.5">
                    <span className="text-sm font-medium text-gray-700">
                      {kw.keyword}
                    </span>
                  </td>

                  {/* Position */}
                  <td className="px-5 py-3.5">
                    <span
                      className="text-sm font-black"
                      style={{ color: positionColor(kw.position) }}
                    >
                      #{kw.position}
                    </span>
                  </td>

                  {/* Change */}
                  <td className="px-5 py-3.5">
                    <span
                      className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                      style={
                        kw.trend === "up"
                          ? { background: "rgba(52,211,153,0.12)", color: "#059669" }
                          : kw.trend === "down"
                          ? { background: "rgba(239,68,68,0.1)", color: "#DC2626" }
                          : { background: "rgba(107,114,128,0.1)", color: "#6B7280" }
                      }
                    >
                      {kw.trend === "up"   && <BsArrowUp />}
                      {kw.trend === "down" && <BsArrowDown />}
                      {kw.trend === "same" && <BsDash />}
                      {kw.trend === "same" ? "No change" : `${Math.abs(change)} pos`}
                    </span>
                  </td>

                  {/* Volume */}
                  <td className="px-5 py-3.5 text-sm font-semibold text-gray-600">
                    {kw.volume}
                  </td>

                  {/* Difficulty */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-1.5 w-16 rounded-full overflow-hidden"
                        style={{ background: "rgba(0,0,0,0.06)" }}
                      >
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: diff.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${kw.difficulty}%` }}
                          transition={{ delay: 0.4 + i * 0.07, duration: 0.6, ease: "easeOut" }}
                        />
                      </div>
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded-md"
                        style={{ background: diff.bg, color: diff.color }}
                      >
                        {diff.label}
                      </span>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RiCheckLine } from "react-icons/ri";

const templates = [
  { id: 1, name: "Festive Sale",    category: "Sale",        gradient: "linear-gradient(135deg, #EC4899 0%, #F97316 100%)", accent: "#fff"    },
  { id: 2, name: "Product Launch",  category: "Launch",      gradient: "linear-gradient(135deg, #6366F1 0%, #C084FC 100%)", accent: "#fff"    },
  { id: 3, name: "Quote Card",      category: "Inspiration", gradient: "linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%)", accent: "#60A5FA" },
  { id: 4, name: "Offer Banner",    category: "Sale",        gradient: "linear-gradient(135deg, #34D399 0%, #059669 100%)", accent: "#fff"    },
  { id: 5, name: "Event Invite",    category: "Event",       gradient: "linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)", accent: "#fff"    },
  { id: 6, name: "Minimal Clean",   category: "Minimal",     gradient: "linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)", accent: "#EC4899", dark: true },
  { id: 7, name: "Neon Glow",       category: "Trendy",      gradient: "linear-gradient(135deg, #0F0F1A 0%, #1A0533 100%)", accent: "#C084FC" },
  { id: 8, name: "Pastel Dream",    category: "Minimal",     gradient: "linear-gradient(135deg, #FDF2F8 0%, #EFF6FF 100%)", accent: "#C084FC", dark: true },
];

const categories = ["All", "Sale", "Launch", "Event", "Inspiration", "Minimal", "Trendy"];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const cardVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "backOut" } },
};

export default function PosterTemplateGrid({ selected, onSelect }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? templates
      : templates.filter((t) => t.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="mb-4">
        <h2 className="text-base font-bold text-gray-800">Choose Template</h2>
        <p className="text-xs text-gray-400 mt-0.5">Pick a style to start designing</p>
      </div>

      {/* Category filter */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto scrollbar-none pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={
              activeCategory === cat
                ? { background: "linear-gradient(90deg,#EC4899,#C084FC)", color: "#fff", boxShadow: "0 3px 10px rgba(192,132,252,0.3)" }
                : { background: "rgba(255,255,255,0.5)", color: "#6B7280", border: "1px solid rgba(0,0,0,0.06)" }
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Template grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {filtered.map((template) => {
          const isSelected = selected === template.id;
          return (
            <motion.button
              key={template.id}
              variants={cardVariants}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(template.id)}
              className="relative rounded-xl overflow-hidden cursor-pointer"
              style={{
                aspectRatio: "1",
                background: template.gradient,
                border: isSelected ? "2.5px solid #C084FC" : "2px solid transparent",
                boxShadow: isSelected ? "0 0 0 3px rgba(192,132,252,0.25)" : "0 4px 12px rgba(0,0,0,0.08)",
              }}
            >
              {/* Mock poster lines */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-3">
                <div className="h-1 w-10 rounded-full opacity-60" style={{ background: template.accent }} />
                <div className="h-2 w-14 rounded-full" style={{ background: template.accent }} />
                <div className="h-1 w-8 rounded-full opacity-40" style={{ background: template.accent }} />
                <div className="h-1 w-12 rounded-full opacity-30 mt-1" style={{ background: template.accent }} />
              </div>

              {/* Selected tick */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "#C084FC" }}
                >
                  <RiCheckLine className="text-white text-xs" />
                </motion.div>
              )}

              {/* Name label */}
              <div
                className="absolute bottom-0 left-0 right-0 px-2 py-1.5"
                style={{ background: "rgba(0,0,0,0.28)", backdropFilter: "blur(4px)" }}
              >
                <p className="text-[10px] font-bold text-white truncate">{template.name}</p>
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

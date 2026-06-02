"use client";

import { motion } from "framer-motion";
import { RiEyeLine } from "react-icons/ri";

const templateGradients = {
  1: "linear-gradient(135deg, #EC4899 0%, #F97316 100%)",
  2: "linear-gradient(135deg, #6366F1 0%, #C084FC 100%)",
  3: "linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%)",
  4: "linear-gradient(135deg, #34D399 0%, #059669 100%)",
  5: "linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)",
  6: "linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)",
  7: "linear-gradient(135deg, #0F0F1A 0%, #1A0533 100%)",
  8: "linear-gradient(135deg, #FDF2F8 0%, #EFF6FF 100%)",
};

const darkTemplates = [6, 8];

export default function PosterPreview({ templateId = 1, data }) {
  const bg = templateGradients[templateId] || templateGradients[1];
  const isDark = darkTemplates.includes(templateId);
  const textColor = isDark ? "#1E293B" : "#FFFFFF";
  const accentColor = data.accentColor || "#FFFFFF";

  const sizeLabel = {
    square:    "1080 × 1080",
    portrait:  "1080 × 1920",
    landscape: "1920 × 1080",
    a4:        "A4 Print",
  }[data.size] || "1080 × 1080";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <RiEyeLine className="text-purple-400 text-lg" />
          <div>
            <h2 className="text-base font-bold text-gray-800">Live Preview</h2>
            <p className="text-xs text-gray-400 mt-0.5">{sizeLabel}</p>
          </div>
        </div>
        <span
          className="text-[10px] font-bold px-2 py-1 rounded-full"
          style={{ background: "rgba(192,132,252,0.1)", color: "#A855F7" }}
        >
          Live
        </span>
      </div>

      {/* Poster preview canvas */}
      <motion.div
        key={templateId}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative w-full rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8"
        style={{
          background: bg,
          aspectRatio: data.size === "portrait" ? "9/16" : data.size === "landscape" ? "16/9" : "1",
          maxHeight: "420px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20"
          style={{ background: accentColor }}
        />
        <div
          className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full opacity-15"
          style={{ background: accentColor }}
        />

        {/* Brand name top */}
        {data.brand && (
          <div className="absolute top-5 left-0 right-0 flex justify-center">
            <span
              className="text-[11px] font-black uppercase tracking-widest opacity-80"
              style={{ color: textColor }}
            >
              {data.brand}
            </span>
          </div>
        )}

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
          {/* Headline */}
          <motion.h1
            key={data.headline}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-black leading-tight"
            style={{
              color: textColor,
              fontFamily: data.font || "Inter",
              textShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            {data.headline || "Your Headline Here"}
          </motion.h1>

          {/* Accent divider */}
          <div
            className="w-12 h-1 rounded-full"
            style={{ background: accentColor, opacity: 0.8 }}
          />

          {/* Subheadline */}
          {data.subheadline && (
            <motion.p
              key={data.subheadline}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-medium opacity-85 max-w-xs"
              style={{ color: textColor, fontFamily: data.font || "Inter" }}
            >
              {data.subheadline}
            </motion.p>
          )}

          {/* CTA Button */}
          {data.cta && (
            <motion.div
              key={data.cta}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-2 px-5 py-2 rounded-full text-xs font-black"
              style={{
                background: accentColor,
                color: isDark ? "#fff" : "#1E293B",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              }}
            >
              {data.cta}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Font info */}
      <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
        <span>Font: <span className="font-semibold text-gray-600">{data.font || "Inter"}</span></span>
        <span
          className="flex items-center gap-1.5"
        >
          Accent:
          <span
            className="w-4 h-4 rounded-md inline-block border border-gray-200"
            style={{ background: accentColor }}
          />
        </span>
      </div>
    </motion.div>
  );
}

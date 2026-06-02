"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiSearchEyeLine, RiGlobalLine, RiSparklingFill } from "react-icons/ri";
import { BsArrowRightShort } from "react-icons/bs";

export default function SeoCheckerForm({ onAnalyze, isAnalyzing }) {
  const [url, setUrl] = useState("");

  const handleSubmit = () => {
    if (!url.trim()) return;
    onAnalyze(url.trim());
  };

  const suggestions = [
    "ragathisridigihub.com",
    "yourbrand.in",
    "mystore.com",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl p-6 md:p-8"
      style={{
        background:
          "linear-gradient(135deg, rgba(236,72,153,0.1) 0%, rgba(192,132,252,0.1) 50%, rgba(96,165,250,0.1) 100%)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow:
          "0 8px 32px rgba(192,132,252,0.1), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute -top-12 -right-12 w-56 h-56 rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #C084FC, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #60A5FA, transparent 70%)" }}
      />

      <div className="relative">
        {/* Title */}
        <div className="flex items-center gap-2 mb-1">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #EC4899, #C084FC)" }}
          >
            <RiSearchEyeLine className="text-white text-sm" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
            SEO Analyzer
          </span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 mt-2">
          Analyze Your{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, #EC4899, #C084FC, #60A5FA)",
            }}
          >
            Website SEO
          </span>
        </h1>
        <p className="text-sm text-gray-400 mb-6">
          Enter your website URL to get a full SEO audit — score, issues, and keyword rankings.
        </p>

        {/* URL Input row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div
            className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.8)",
              border: "1px solid rgba(192,132,252,0.25)",
              boxShadow: "0 2px 8px rgba(192,132,252,0.08)",
            }}
          >
            <RiGlobalLine className="text-gray-400 text-base shrink-0" />
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="https://yourdomain.com"
              className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            disabled={isAnalyzing}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white shrink-0 disabled:opacity-70"
            style={{
              background: "linear-gradient(90deg, #EC4899, #C084FC)",
              boxShadow: "0 4px 14px rgba(192,132,252,0.4)",
            }}
          >
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                  />
                  Analyzing...
                </motion.div>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1"
                >
                  Analyze <BsArrowRightShort className="text-lg" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Quick suggestions */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="text-xs text-gray-400">Try:</span>
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setUrl(`https://${s}`)}
              className="text-xs font-medium px-2.5 py-1 rounded-lg transition-all hover:scale-105"
              style={{
                background: "rgba(192,132,252,0.1)",
                color: "#A855F7",
                border: "1px solid rgba(192,132,252,0.2)",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

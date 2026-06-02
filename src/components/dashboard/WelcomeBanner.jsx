"use client";

import { motion } from "framer-motion";
import { RiSparklingFill } from "react-icons/ri";
import { BsArrowRightShort } from "react-icons/bs";

export default function WelcomeBanner() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl p-6 md:p-8"
      style={{
        background:
          "linear-gradient(135deg, rgba(236,72,153,0.12) 0%, rgba(192,132,252,0.12) 50%, rgba(96,165,250,0.12) 100%)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow:
          "0 8px 32px rgba(236,72,153,0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #C084FC 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #60A5FA 0%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Left: greeting */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <motion.span
              animate={{ rotate: [0, 15, -10, 15, 0] }}
              transition={{ repeat: Infinity, repeatDelay: 3, duration: 0.6 }}
              className="text-xl"
            >
              👋
            </motion.span>
            <span className="text-sm font-medium text-gray-500">{today}</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
            Welcome back,{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #EC4899, #C084FC, #60A5FA)",
              }}
            >
              Ragathisri
            </span>{" "}
            ✨
          </h1>

          <p className="text-gray-500 text-sm md:text-base max-w-md">
            Your marketing campaigns are performing{" "}
            <span className="text-emerald-500 font-semibold">+18% better</span>{" "}
            than last month. Keep up the great work!
          </p>
        </div>

        {/* Right: AI tip card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="flex items-start gap-3 rounded-xl px-4 py-3 cursor-pointer shrink-0 max-w-xs"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(192,132,252,0.3)",
            boxShadow: "0 4px 12px rgba(192,132,252,0.1)",
          }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
            style={{
              background:
                "linear-gradient(135deg, #EC4899, #C084FC)",
            }}
          >
            <RiSparklingFill className="text-white text-sm" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-700 mb-0.5">
              AI Insight
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Best time to post today is{" "}
              <span className="text-purple-500 font-semibold">6–8 PM IST</span>.
              Engagement peaks on Thursdays.
            </p>
            <button className="mt-1.5 flex items-center gap-0.5 text-xs font-medium text-pink-500 hover:text-purple-500 transition-colors">
              View full report <BsArrowRightShort className="text-base" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

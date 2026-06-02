"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RiShieldCheckLine, RiSpeedLine, RiSmartphoneLine, RiSearchEyeLine } from "react-icons/ri";

const subScores = [
  { label: "Performance",   score: 88, icon: RiSpeedLine,        color: "#60A5FA" },
  { label: "Accessibility", score: 94, icon: RiShieldCheckLine,  color: "#34D399" },
  { label: "Mobile SEO",    score: 91, icon: RiSmartphoneLine,   color: "#C084FC" },
  { label: "On-Page SEO",   score: 86, icon: RiSearchEyeLine,    color: "#EC4899" },
];

function ScoreRing({ score, size = 140 }) {
  const [animated, setAnimated] = useState(0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(score), 300);
    return () => clearTimeout(timer);
  }, [score]);

  const grade =
    score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "D";
  const gradeColor =
    score >= 90 ? "#34D399" : score >= 75 ? "#60A5FA" : score >= 60 ? "#F59E0B" : "#EF4444";

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="10"
        />
        {/* Progress */}
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none"
          stroke="url(#scoreGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - strokeDash }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        />
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="50%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center text */}
      <div className="absolute flex flex-col items-center">
        <motion.span
          className="text-3xl font-black text-gray-800"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.4, type: "spring" }}
        >
          {score}
        </motion.span>
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-full mt-0.5"
          style={{
            background: `${gradeColor}18`,
            color: gradeColor,
          }}
        >
          Grade {grade}
        </span>
      </div>
    </div>
  );
}

export default function SeoScoreCard({ url = "ragathisridigihub.com", analysis = null, demo = false }) {
  const score = Number.isFinite(Number(analysis?.score)) ? Number(analysis.score) : 92;
  const displayUrl = url || analysis?.url || "Website";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow:
          "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-base font-bold text-gray-800">SEO Score</h2>
          {demo ? (
            <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-600">
              Demo SEO Analysis
            </span>
          ) : null}
        </div>
        <p className="text-xs text-gray-400 mt-0.5 truncate">{displayUrl}</p>
        {analysis?.summary ? (
          <p className="text-xs text-gray-500 mt-2 leading-relaxed">{analysis.summary}</p>
        ) : null}
      </div>

      {/* Score ring centered */}
      <div className="flex justify-center mb-6">
        <ScoreRing score={92} size={148} />
      </div>

      {/* Sub scores */}
      <div className="space-y-3">
        {subScores.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.35 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${item.color}18` }}
              >
                <Icon style={{ color: item.color }} className="text-sm" />
              </div>

              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-semibold text-gray-600">{item.label}</span>
                  <span className="text-xs font-bold text-gray-700">{item.score}</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.06)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.7, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Last scanned */}
      <div
        className="mt-5 text-center py-2 rounded-xl text-xs text-gray-400"
        style={{ background: "rgba(192,132,252,0.06)", border: "1px solid rgba(192,132,252,0.12)" }}
      >
        Last scanned: <span className="font-semibold text-gray-600">Today, 10:42 AM</span>
      </div>
    </motion.div>
  );
}

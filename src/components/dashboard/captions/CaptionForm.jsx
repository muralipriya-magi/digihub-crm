"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  RiInstagramLine, RiFacebookCircleLine,
  RiLinkedinBoxLine, RiTwitterXLine, RiSparklingFill,
} from "react-icons/ri";
import CaptionToneSelector from "./CaptionToneSelector";

const platforms = [
  { id: "instagram", label: "Instagram", icon: RiInstagramLine, color: "#EC4899" },
  { id: "facebook",  label: "Facebook",  icon: RiFacebookCircleLine, color: "#3B82F6" },
  { id: "linkedin",  label: "LinkedIn",  icon: RiLinkedinBoxLine, color: "#0A66C2" },
  { id: "twitter",   label: "Twitter/X", icon: RiTwitterXLine,   color: "#1D9BF0" },
];

const hashtagStyles = ["Minimal (3–5)", "Moderate (6–10)", "Maximum (11–15)"];

export default function CaptionForm({ onGenerate, isGenerating }) {
  const [form, setForm] = useState({
    platform: "instagram",
    topic: "",
    tone: "professional",
    hashtags: "Moderate (6–10)",
    extraContext: "",
    count: 3,
  });

  const set = (key, val) => setForm((p) => ({ ...p, [key]: val }));

  const handleGenerate = () => {
    if (!form.topic.trim()) return;
    onGenerate(form);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-5 md:p-6 space-y-5"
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
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #EC4899, #C084FC)" }}
        >
          <RiSparklingFill className="text-white text-base" />
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-800">Caption Generator</h2>
          <p className="text-xs text-gray-400">Fill in the details to generate AI captions</p>
        </div>
      </div>

      {/* Platform selector */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
          Platform
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {platforms.map((p) => {
            const Icon = p.icon;
            const isActive = form.platform === p.id;
            return (
              <motion.button
                key={p.id}
                onClick={() => set("platform", p.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={
                  isActive
                    ? {
                        background: `${p.color}18`,
                        color: p.color,
                        border: `1.5px solid ${p.color}40`,
                        boxShadow: `0 4px 12px ${p.color}20`,
                      }
                    : {
                        background: "rgba(255,255,255,0.5)",
                        color: "#9CA3AF",
                        border: "1px solid rgba(0,0,0,0.06)",
                      }
                }
              >
                <Icon className="text-lg shrink-0" />
                <span className="text-xs">{p.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Topic input */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
          Topic / Product *
        </label>
        <textarea
          rows={3}
          value={form.topic}
          onChange={(e) => set("topic", e.target.value)}
          placeholder="e.g. Diwali sale on handmade jewellery, 50% off, free shipping above ₹999..."
          className="w-full px-4 py-3 rounded-xl text-sm text-gray-700 outline-none placeholder-gray-400 resize-none"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(192,132,252,0.2)",
          }}
        />
      </div>

      {/* Tone selector */}
      <CaptionToneSelector
        selected={form.tone}
        onChange={(val) => set("tone", val)}
      />

      {/* Hashtags + Count row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            Hashtag Count
          </label>
          <select
            value={form.hashtags}
            onChange={(e) => set("hashtags", e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 outline-none"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(192,132,252,0.2)",
            }}
          >
            {hashtagStyles.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
            No. of Captions
          </label>
          <select
            value={form.count}
            onChange={(e) => set("count", Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 outline-none"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(192,132,252,0.2)",
            }}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n} caption{n > 1 ? "s" : ""}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Extra context */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
          Extra Context{" "}
          <span className="normal-case font-normal text-gray-400">(optional)</span>
        </label>
        <input
          type="text"
          value={form.extraContext}
          onChange={(e) => set("extraContext", e.target.value)}
          placeholder="e.g. Target audience: women 25–40, brand voice: warm and friendly"
          className="w-full px-4 py-2.5 rounded-xl text-sm text-gray-700 outline-none placeholder-gray-400"
          style={{
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(192,132,252,0.2)",
          }}
        />
      </div>

      {/* Generate button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleGenerate}
        disabled={isGenerating || !form.topic.trim()}
        className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 disabled:opacity-60"
        style={{
          background: "linear-gradient(90deg, #EC4899, #C084FC, #60A5FA)",
          boxShadow: "0 4px 16px rgba(192,132,252,0.4)",
        }}
      >
        {isGenerating ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
            />
            Generating Captions...
          </>
        ) : (
          <>
            <RiSparklingFill />
            Generate Captions
          </>
        )}
      </motion.button>
    </motion.div>
  );
}

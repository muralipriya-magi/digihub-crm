"use client";

import { motion } from "framer-motion";

const tones = [
  { id: "professional", label: "Professional", emoji: "💼" },
  { id: "funny",        label: "Funny",        emoji: "😄" },
  { id: "inspirational",label: "Inspirational",emoji: "✨" },
  { id: "casual",       label: "Casual",       emoji: "😎" },
  { id: "promotional",  label: "Promotional",  emoji: "🔥" },
  { id: "storytelling", label: "Storytelling", emoji: "📖" },
  { id: "educational",  label: "Educational",  emoji: "🎓" },
  { id: "emotional",    label: "Emotional",    emoji: "💖" },
];

export default function CaptionToneSelector({ selected, onChange }) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
        Select Tone
      </label>
      <div className="flex flex-wrap gap-2">
        {tones.map((tone) => {
          const isActive = selected === tone.id;
          return (
            <motion.button
              key={tone.id}
              onClick={() => onChange(tone.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all"
              style={
                isActive
                  ? {
                      background: "linear-gradient(90deg, #EC4899, #C084FC)",
                      color: "#fff",
                      boxShadow: "0 4px 12px rgba(192,132,252,0.35)",
                      border: "1px solid transparent",
                    }
                  : {
                      background: "rgba(255,255,255,0.6)",
                      color: "#6B7280",
                      border: "1px solid rgba(0,0,0,0.07)",
                    }
              }
            >
              <span>{tone.emoji}</span>
              <span>{tone.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

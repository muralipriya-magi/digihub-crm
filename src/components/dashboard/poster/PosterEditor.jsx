"use client";

import { motion } from "framer-motion";
import { RiText, RiPaletteLine, RiLayoutLine, RiImageLine } from "react-icons/ri";

const sizes = [
  { id: "square",    label: "Square",    sub: "1080×1080", icon: "⬛" },
  { id: "portrait",  label: "Story",     sub: "1080×1920", icon: "📱" },
  { id: "landscape", label: "Landscape", sub: "1920×1080", icon: "🖥️" },
  { id: "a4",        label: "A4 Print",  sub: "2480×3508", icon: "🖨️" },
];

const colorPresets = [
  "#EC4899", "#C084FC", "#60A5FA", "#34D399",
  "#F59E0B", "#EF4444", "#0F172A", "#FFFFFF",
];

const fontOptions = [
  "Inter", "Poppins", "Playfair Display", "Montserrat", "Roboto Slab",
];

function SectionLabel({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="text-base text-purple-400" />
      <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
        {label}
      </span>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4" />;
}

export default function PosterEditor({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-2xl p-5 md:p-6 space-y-1"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="mb-4">
        <h2 className="text-base font-bold text-gray-800">Customize Poster</h2>
        <p className="text-xs text-gray-400 mt-0.5">Edit text, colors, and layout</p>
      </div>

      {/* ── Text Section ── */}
      <SectionLabel icon={RiText} label="Text Content" />

      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Headline</label>
          <input
            value={data.headline}
            onChange={(e) => set("headline", e.target.value)}
            placeholder="e.g. Diwali Mega Sale"
            className="w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 outline-none"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(192,132,252,0.2)",
            }}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Subheadline</label>
          <input
            value={data.subheadline}
            onChange={(e) => set("subheadline", e.target.value)}
            placeholder="e.g. Up to 50% off on all products"
            className="w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 outline-none"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(192,132,252,0.2)",
            }}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">CTA Button Text</label>
          <input
            value={data.cta}
            onChange={(e) => set("cta", e.target.value)}
            placeholder="e.g. Shop Now →"
            className="w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 outline-none"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(192,132,252,0.2)",
            }}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1 block">Brand Name</label>
          <input
            value={data.brand}
            onChange={(e) => set("brand", e.target.value)}
            placeholder="e.g. Ragathisri Digihub"
            className="w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 outline-none"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(192,132,252,0.2)",
            }}
          />
        </div>
      </div>

      <Divider />

      {/* ── Font Section ── */}
      <SectionLabel icon={RiText} label="Font Style" />
      <select
        value={data.font}
        onChange={(e) => set("font", e.target.value)}
        className="w-full px-3 py-2.5 rounded-xl text-sm text-gray-700 outline-none mb-1"
        style={{
          background: "rgba(255,255,255,0.7)",
          border: "1px solid rgba(192,132,252,0.2)",
        }}
      >
        {fontOptions.map((f) => (
          <option key={f} value={f}>{f}</option>
        ))}
      </select>

      <Divider />

      {/* ── Colors Section ── */}
      <SectionLabel icon={RiPaletteLine} label="Accent Color" />
      <div className="flex items-center gap-2 flex-wrap mb-2">
        {colorPresets.map((color) => (
          <motion.button
            key={color}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => set("accentColor", color)}
            className="w-7 h-7 rounded-lg transition-all"
            style={{
              background: color,
              border: data.accentColor === color
                ? "2.5px solid #C084FC"
                : "2px solid rgba(0,0,0,0.1)",
              boxShadow: data.accentColor === color
                ? "0 0 0 2px rgba(192,132,252,0.3)"
                : "none",
            }}
          />
        ))}
        {/* Custom color picker */}
        <label className="w-7 h-7 rounded-lg cursor-pointer flex items-center justify-center overflow-hidden"
          style={{ border: "1.5px dashed rgba(192,132,252,0.4)", background: "rgba(192,132,252,0.06)" }}>
          <span className="text-[10px] text-purple-400 font-bold">+</span>
          <input
            type="color"
            className="opacity-0 absolute w-0 h-0"
            onChange={(e) => set("accentColor", e.target.value)}
          />
        </label>
      </div>

      <Divider />

      {/* ── Size Section ── */}
      <SectionLabel icon={RiLayoutLine} label="Poster Size" />
      <div className="grid grid-cols-2 gap-2">
        {sizes.map((size) => {
          const isActive = data.size === size.id;
          return (
            <motion.button
              key={size.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => set("size", size.id)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-left transition-all"
              style={
                isActive
                  ? {
                      background: "rgba(192,132,252,0.12)",
                      border: "1.5px solid rgba(192,132,252,0.4)",
                      color: "#A855F7",
                    }
                  : {
                      background: "rgba(255,255,255,0.5)",
                      border: "1px solid rgba(0,0,0,0.06)",
                      color: "#6B7280",
                    }
              }
            >
              <span className="text-base">{size.icon}</span>
              <div>
                <p className="text-xs font-bold leading-none">{size.label}</p>
                <p className="text-[10px] opacity-60 mt-0.5">{size.sub}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

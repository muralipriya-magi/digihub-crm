"use client";

import { motion } from "framer-motion";

export default function LeadPipelineCard({ pipeline = [], total = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-panel-soft rounded-2xl p-5 md:p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-800">Lead Pipeline</h2>
          <p className="mt-0.5 text-xs text-gray-400">Funnel overview by stage</p>
        </div>
        <span className="text-xs font-semibold text-purple-500">{total} total</span>
      </div>

      <div className="space-y-3">
        {pipeline.map((stage, index) => (
          <motion.div
            key={stage.label}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
          >
            <div className="mb-1.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: stage.color }} />
                <span className="text-xs font-semibold text-gray-600">{stage.label}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="font-bold text-gray-700">{stage.count} leads</span>
                <span
                  className="rounded-full px-2 py-0.5 font-semibold"
                  style={{ background: stage.bg, color: stage.color }}
                >
                  {stage.value}
                </span>
              </div>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-black/5">
              <motion.div
                className="h-full rounded-full"
                style={{ background: stage.color }}
                initial={{ width: 0 }}
                animate={{ width: stage.width }}
                transition={{ delay: 0.3 + index * 0.08, duration: 0.7, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div
        className="mt-5 flex items-center justify-between rounded-xl px-4 py-3"
        style={{
          background: "linear-gradient(90deg,rgba(236,72,153,0.07),rgba(192,132,252,0.07))",
          border: "1px solid rgba(192,132,252,0.15)",
        }}
      >
        <span className="text-xs font-semibold text-gray-500">Zoho Creator report sync</span>
        <span className="brand-gradient-text text-sm font-bold">Live</span>
      </div>
    </motion.div>
  );
}

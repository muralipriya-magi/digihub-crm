"use client";

import { AnimatePresence, motion } from "framer-motion";

const toastStyle = {
  success: {
    background: "rgba(52,211,153,0.12)",
    border: "1px solid rgba(52,211,153,0.2)",
    color: "#047857",
  },
  error: {
    background: "rgba(239,68,68,0.12)",
    border: "1px solid rgba(239,68,68,0.2)",
    color: "#B91C1C",
  },
  info: {
    background: "rgba(96,165,250,0.12)",
    border: "1px solid rgba(96,165,250,0.2)",
    color: "#1D4ED8",
  },
};

export default function Toast({ messages = [] }) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-3 p-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto rounded-2xl px-4 py-3 shadow-xl"
            style={toastStyle[message.type] || toastStyle.info}
          >
            <div className="flex items-start gap-3">
              <span className="min-w-[10px] text-sm font-semibold leading-tight">
                {message.type === "success" ? "Success" : message.type === "error" ? "Error" : "Info"}
              </span>
              <p className="text-sm leading-tight text-current">{message.text}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

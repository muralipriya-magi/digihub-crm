"use client";

import { motion } from "framer-motion";
import { RiWhatsappFill } from "react-icons/ri";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/YOUR_NUMBER"
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-400/30 transition-all duration-200 hover:bg-emerald-400 sm:bottom-8 sm:right-8"
    >
      <RiWhatsappFill className="h-6 w-6" />
    </motion.a>
  );
}

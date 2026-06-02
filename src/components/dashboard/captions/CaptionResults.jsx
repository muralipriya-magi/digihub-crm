"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiFileCopyLine, RiCheckLine, RiSparklingFill, RiRefreshLine } from "react-icons/ri";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";

const sampleCaptions = [
  {
    id: 1,
    text: `✨ This Diwali, shine brighter than ever! 🪔\n\nCelebrate the festival of lights with our exclusive handmade jewellery collection — crafted with love, designed to dazzle.\n\n💫 50% OFF sitewide\n🚚 FREE shipping above ₹999\n⏳ Limited time offer — don't miss out!\n\nShop now via the link in bio 🛍️\n\n#DiwaliSale #HandmadeJewellery #DiwaliOffers #FestiveFashion #IndianJewellery #DiwaliGifts #EthnicWear #FestiveVibes #ShopNow #Handcrafted`,
  },
  {
    id: 2,
    text: `🪔 Diwali is the perfect time to gift something special — and what's more special than handcrafted jewellery made just for her?\n\n👑 Our Diwali collection is LIVE with:\n✅ 50% discount on all pieces\n✅ Free shipping above ₹999\n✅ Gift wrapping available\n\nBecause she deserves the best this festive season 💖\n\nTap the link in bio to shop! 👆\n\n#DiwaliSpecial #JewelleryLovers #FestiveSale #Handmade #GiftIdeas #DiwaliGifting #WomensJewellery #FestiveCollection`,
  },
  {
    id: 3,
    text: `The wait is over! 🎉 Our Diwali Sale is HERE and it's BIGGER than ever!\n\n🔥 50% OFF on all handmade jewellery\n📦 Free delivery on orders above ₹999\n🕯️ Limited stock — first come, first served!\n\nFrom delicate earrings to statement necklaces — find your perfect festive look right here.\n\n👇 Link in bio | DM us to order!\n\n#DiwaliSale2024 #FestiveJewellery #HandcraftedWithLove #DiwaliVibes #EthnicJewellery #IndianFestival #SaleAlert #ShopLocal #Diwali`,
  },
];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
      style={
        copied
          ? { background: "rgba(52,211,153,0.15)", color: "#059669" }
          : { background: "rgba(192,132,252,0.1)", color: "#A855F7" }
      }
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
            className="flex items-center gap-1"
          >
            <RiCheckLine /> Copied!
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
            className="flex items-center gap-1"
          >
            <RiFileCopyLine /> Copy
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function CaptionResults({ captions = sampleCaptions, onRegenerate }) {
  const [saved, setSaved] = useState({});

  const results = captions.length > 0 ? captions : sampleCaptions;
  const toggleSave = (id) =>
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));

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
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <RiSparklingFill
            className="text-lg"
            style={{ color: "#C084FC" }}
          />
          <div>
            <h2 className="text-base font-bold text-gray-800">
              Generated Captions
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {captions.length} captions ready — copy or save
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRegenerate}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold"
          style={{
            background: "rgba(236,72,153,0.08)",
            color: "#EC4899",
            border: "1px solid rgba(236,72,153,0.2)",
          }}
        >
          <RiRefreshLine /> Regenerate
        </motion.button>
      </div>

      {/* Caption cards */}
      <div className="space-y-4">
        {captions.map((caption, i) => (
          <motion.div
            key={caption.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="rounded-xl p-4"
            style={{
              background: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(192,132,252,0.15)",
            }}
          >
            {/* Caption number badge */}
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
                style={{
                  background: "linear-gradient(90deg, #EC4899, #C084FC)",
                  color: "#fff",
                }}
              >
                Caption {i + 1}
              </span>

              <div className="flex items-center gap-2">
                {/* Save/Bookmark */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleSave(caption.id)}
                  className="p-1.5 rounded-lg transition-all"
                  style={{
                    color: saved[caption.id] ? "#EC4899" : "#D1D5DB",
                    background: saved[caption.id]
                      ? "rgba(236,72,153,0.1)"
                      : "transparent",
                  }}
                >
                  {saved[caption.id] ? (
                    <BsBookmarkFill className="text-sm" />
                  ) : (
                    <BsBookmark className="text-sm" />
                  )}
                </motion.button>

                <CopyButton text={caption.text} />
              </div>
            </div>

            {/* Caption text */}
            <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">
              {caption.text}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

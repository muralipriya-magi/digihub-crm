"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiDownloadLine, RiShareLine, RiCheckLine } from "react-icons/ri";
import { BsFiletypePng, BsFiletypeJpg, BsFiletypePdf } from "react-icons/bs";

const formats = [
  { id: "png", label: "PNG", icon: BsFiletypePng, desc: "Best for web & social" },
  { id: "jpg", label: "JPG", icon: BsFiletypeJpg, desc: "Smaller file size" },
  { id: "pdf", label: "PDF", icon: BsFiletypePdf, desc: "Best for print" },
];

const posterSizes = {
  square: { width: 1080, height: 1080 },
  portrait: { width: 1080, height: 1920 },
  landscape: { width: 1920, height: 1080 },
  a4: { width: 2480, height: 3508 },
};

const templateColors = {
  1: ["#EC4899", "#F97316"],
  2: ["#6366F1", "#C084FC"],
  3: ["#0F172A", "#1E3A5F"],
  4: ["#34D399", "#059669"],
  5: ["#F59E0B", "#EF4444"],
  6: ["#F1F5F9", "#E2E8F0"],
  7: ["#0F0F1A", "#1A0533"],
  8: ["#FDF2F8", "#EFF6FF"],
};

function applyGradient(ctx, width, height, colors) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(1, colors[1]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";

  for (let n = 0; n < words.length; n += 1) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, y);
      line = `${words[n]} `;
      y += lineHeight;
    } else {
      line = testLine;
    }
  }

  ctx.fillText(line, x, y);
}

async function buildPosterCanvas(templateId, data) {
  const size = posterSizes[data.size] || posterSizes.square;
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d");

  const colors = templateColors[templateId] || templateColors[1];
  applyGradient(ctx, size.width, size.height, colors);

  ctx.globalAlpha = 0.14;
  ctx.fillStyle = data.accentColor || "#FFFFFF";
  ctx.beginPath();
  ctx.arc(size.width * 0.75, size.height * 0.18, size.width * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(size.width * 0.18, size.height * 0.82, size.width * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  const isDark = [3, 7].includes(templateId);
  const textColor = isDark ? "#FFFFFF" : "#0F172A";
  ctx.fillStyle = textColor;

  ctx.font = "bold 64px Poppins, Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  wrapText(ctx, data.headline || "Your Headline Here", size.width / 2, size.height * 0.28, size.width * 0.78, 76);

  ctx.font = "600 32px Poppins, Inter, sans-serif";
  wrapText(
    ctx,
    data.subheadline || "Your subheadline goes here.",
    size.width / 2,
    size.height * 0.52,
    size.width * 0.78,
    44
  );

  ctx.font = "bold 28px Poppins, Inter, sans-serif";
  ctx.fillStyle = data.accentColor || "#FFFFFF";
  ctx.fillText(data.cta || "Shop Now", size.width / 2, size.height * 0.74);

  ctx.font = "bold 22px Poppins, Inter, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillStyle = textColor;
  ctx.fillText(data.brand || "Ragathisri Digihub", size.width / 2, size.height * 0.1);

  return canvas;
}

export default function PosterDownloadBar({ templateId = 1, data = {}, onDownloadSuccess }) {
  const [selectedFormat, setSelectedFormat] = useState("png");
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const saveFile = async (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownload = async () => {
    setDownloading(true);
    setDownloaded(false);

    try {
      const canvas = await buildPosterCanvas(templateId, data);
      const fileName = `poster-${Date.now()}.${selectedFormat}`;

      if (selectedFormat === "pdf") {
        const { jsPDF } = await import("jspdf");
        const pdf = new jsPDF({
          orientation: canvas.width >= canvas.height ? "landscape" : "portrait",
          unit: "px",
          format: [canvas.width, canvas.height],
        });
        const imageData = canvas.toDataURL("image/png");
        pdf.addImage(imageData, "PNG", 0, 0, canvas.width, canvas.height);
        pdf.save(fileName);
      } else {
        const mime = selectedFormat === "jpg" ? "image/jpeg" : "image/png";
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, 0.92));
        if (!blob) {
          throw new Error("Unable to create download file.");
        }
        await saveFile(blob, fileName);
      }

      setDownloaded(true);
      onDownloadSuccess?.();
      window.setTimeout(() => setDownloaded(false), 2500);
    } catch (error) {
      console.error(error);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(52,211,153,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-gray-800">Export Poster</h2>
          <p className="text-xs text-gray-400 mt-0.5">Choose format and download</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {formats.map((fmt) => {
          const Icon = fmt.icon;
          const isActive = selectedFormat === fmt.id;

          return (
            <motion.button
              key={fmt.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedFormat(fmt.id)}
              className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl transition-all"
              style={
                isActive
                  ? {
                      background: "rgba(192,132,252,0.12)",
                      border: "1.5px solid rgba(192,132,252,0.4)",
                    }
                  : {
                      background: "rgba(255,255,255,0.5)",
                      border: "1px solid rgba(0,0,0,0.06)",
                    }
              }
            >
              <Icon
                className="text-2xl"
                style={{ color: isActive ? "#A855F7" : "#9CA3AF" }}
              />
              <span
                className="text-xs font-black"
                style={{ color: isActive ? "#A855F7" : "#6B7280" }}
              >
                {fmt.label}
              </span>
              <span className="text-[10px] text-center text-gray-400 leading-tight">
                {fmt.desc}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold flex-1 justify-center"
          style={{
            background: "rgba(96,165,250,0.1)",
            color: "#3B82F6",
            border: "1px solid rgba(96,165,250,0.2)",
          }}
        >
          <RiShareLine />
          Share
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white flex-[2] justify-center disabled:opacity-70"
          style={{
            background: downloaded
              ? "linear-gradient(90deg, #34D399, #10B981)"
              : "linear-gradient(90deg, #EC4899, #C084FC)",
            boxShadow: "0 4px 14px rgba(192,132,252,0.35)",
          }}
        >
          <AnimatePresence mode="wait">
            {downloading ? (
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
                Exporting...
              </motion.div>
            ) : downloaded ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <RiCheckLine className="text-lg" />
                Downloaded!
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <RiDownloadLine className="text-lg" />
                Download {selectedFormat.toUpperCase()}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <p className="text-[11px] text-gray-400 text-center mt-3">
        Downloads are saved in your browser Downloads folder.
      </p>
    </motion.div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RiBellLine, RiMailLine, RiWhatsappLine, RiSmartphoneLine } from "react-icons/ri";

const notificationGroups = [
  {
    group: "Email Notifications",
    icon: RiMailLine,
    color: "#EC4899",
    items: [
      { id: "email_leads",     label: "New Lead Captured",       desc: "Get notified when a new lead is added",       default: true  },
      { id: "email_campaigns", label: "Campaign Performance",    desc: "Weekly campaign summary via email",            default: true  },
      { id: "email_seo",       label: "SEO Score Updates",       desc: "Alert when your SEO score changes",           default: false },
      { id: "email_billing",   label: "Billing & Invoices",      desc: "Payment receipts and renewal reminders",      default: true  },
    ],
  },
  {
    group: "WhatsApp Notifications",
    icon: RiWhatsappLine,
    color: "#25D366",
    items: [
      { id: "wa_leads",    label: "New Lead Alert",         desc: "Instant WhatsApp message for new leads",     default: true  },
      { id: "wa_captions", label: "Caption Generated",      desc: "Notify when AI captions are ready",          default: false },
      { id: "wa_poster",   label: "Poster Exported",        desc: "Alert when your poster download is ready",   default: false },
    ],
  },
  {
    group: "In-App Notifications",
    icon: RiSmartphoneLine,
    color: "#C084FC",
    items: [
      { id: "app_all",      label: "All Activity",          desc: "Show all platform activity in dashboard",    default: true  },
      { id: "app_mentions", label: "Team Mentions",         desc: "Notify when someone mentions you",           default: true  },
      { id: "app_updates",  label: "Product Updates",       desc: "New features and release notes",             default: false },
    ],
  },
];

function Toggle({ checked, onChange, color }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="relative w-10 h-5.5 rounded-full transition-all duration-300 shrink-0"
      style={{
        background: checked ? `linear-gradient(90deg, #EC4899, #C084FC)` : "rgba(0,0,0,0.12)",
        width: "40px",
        height: "22px",
        boxShadow: checked ? "0 2px 8px rgba(192,132,252,0.4)" : "none",
      }}
    >
      <motion.div
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
        style={{ width: "16px", height: "16px", top: "3px" }}
      />
    </button>
  );
}

export default function NotificationSettings() {
  const [settings, setSettings] = useState(() => {
    const initial = {};
    notificationGroups.forEach((g) =>
      g.items.forEach((item) => { initial[item.id] = item.default; })
    );
    return initial;
  });
  const [saved, setSaved] = useState(false);

  const toggle = (id) =>
    setSettings((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #EC4899, #C084FC)" }}
        >
          <RiBellLine className="text-white text-base" />
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-800">Notification Preferences</h2>
          <p className="text-xs text-gray-400 mt-0.5">Choose how you want to be notified</p>
        </div>
      </div>

      <div className="space-y-6">
        {notificationGroups.map((group, gi) => {
          const GroupIcon = group.icon;
          return (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.08 }}
            >
              {/* Group label */}
              <div className="flex items-center gap-2 mb-3">
                <GroupIcon style={{ color: group.color }} className="text-base" />
                <span className="text-xs font-black uppercase tracking-widest text-gray-500">
                  {group.group}
                </span>
              </div>

              {/* Items */}
              <div className="space-y-2">
                {group.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.5)",
                      border: "1px solid rgba(255,255,255,0.8)",
                    }}
                  >
                    <div className="flex-1 min-w-0 mr-4">
                      <p className="text-sm font-semibold text-gray-700">{item.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                    </div>
                    <Toggle
                      checked={settings[item.id]}
                      onChange={() => toggle(item.id)}
                      color={group.color}
                    />
                  </div>
                ))}
              </div>

              {gi < notificationGroups.length - 1 && (
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mt-5" />
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-end mt-5">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white"
          style={{
            background: saved
              ? "linear-gradient(90deg, #34D399, #10B981)"
              : "linear-gradient(90deg, #EC4899, #C084FC)",
            boxShadow: "0 4px 14px rgba(192,132,252,0.35)",
            transition: "background 0.3s ease",
          }}
        >
          {saved ? "✅ Saved!" : "Save Preferences"}
        </motion.button>
      </div>
    </motion.div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RiUserLine, RiShieldLine, RiBellLine, RiCreditCardLine } from "react-icons/ri";
import ProfileSettings from "@/components/dashboard/settings/ProfileSettings";
import PasswordSettings from "@/components/dashboard/settings/PasswordSettings";
import NotificationSettings from "@/components/dashboard/settings/NotificationSettings";
import BillingSettings from "@/components/dashboard/settings/BillingSettings";

const tabs = [
  { id: "profile",       label: "Profile",       icon: RiUserLine       },
  { id: "password",      label: "Password",      icon: RiShieldLine     },
  { id: "notifications", label: "Notifications", icon: RiBellLine       },
  { id: "billing",       label: "Billing",       icon: RiCreditCardLine },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const renderContent = () => {
    switch (activeTab) {
      case "profile":       return <ProfileSettings />;
      case "password":      return <PasswordSettings />;
      case "notifications": return <NotificationSettings />;
      case "billing":       return <BillingSettings />;
      default:              return <ProfileSettings />;
    }
  };

  return (
    <div
      className="min-h-screen w-full p-4 md:p-6 lg:p-8 space-y-6"
      style={{ background: "linear-gradient(135deg, #F8E7E7 0%, #EEF4FF 100%)" }}
    >
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Account{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg, #EC4899, #C084FC, #60A5FA)" }}
          >
            Settings
          </span>
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Manage your profile, security, notifications and billing.
        </p>
      </div>

      {/* Tab bar */}
      <div
        className="flex items-center gap-2 p-1.5 rounded-2xl overflow-x-auto scrollbar-none"
        style={{
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.7)",
          boxShadow: "0 4px 16px rgba(192,132,252,0.06)",
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: isActive ? 1 : 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0"
              style={
                isActive
                  ? { color: "#fff" }
                  : { color: "#9CA3AF" }
              }
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: "linear-gradient(90deg, #EC4899, #C084FC)",
                    boxShadow: "0 4px 12px rgba(192,132,252,0.35)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                />
              )}
              <Icon className="text-base relative z-10" />
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {renderContent()}
      </motion.div>
    </div>
  );
}
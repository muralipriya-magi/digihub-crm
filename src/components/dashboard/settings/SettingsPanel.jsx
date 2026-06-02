"use client";

import { useState } from "react";
import ProfileSettings from "./ProfileSettings";
import PasswordSettings from "./PasswordSettings";
import NotificationSettings from "./NotificationSettings";
import BillingSettings from "./BillingSettings";

const tabs = [
  { id: "profile", label: "Profile" },
  { id: "password", label: "Password" },
  { id: "notifications", label: "Notifications" },
  { id: "billing", label: "Billing" },
];

export default function SettingsPanel() {
  const [activeTab, setActiveTab] = useState("profile");

  const renderActivePanel = () => {
    switch (activeTab) {
      case "password":
        return <PasswordSettings />;
      case "notifications":
        return <NotificationSettings />;
      case "billing":
        return <BillingSettings />;
      default:
        return <ProfileSettings />;
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
      <aside className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm" style={{ backdropFilter: "blur(20px)" }}>
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-400">
            Settings Panel
          </p>
          <h2 className="mt-3 text-xl font-bold text-slate-900">
            Choose a section to update
          </h2>
        </div>

        <div className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-purple-600 text-white shadow-lg"
                  : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </aside>

      <main>{renderActivePanel()}</main>
    </div>
  );
}

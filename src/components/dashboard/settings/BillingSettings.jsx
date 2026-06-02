"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import {
  RiSparklingFill,
  RiCheckLine,
  RiDownloadLine,
  RiMastercardLine,
  RiLockLine,
} from "react-icons/ri";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "/month",
    features: ["5 AI Captions/day", "3 Poster exports", "Basic SEO scan", "10 Leads"],
    gradient: "linear-gradient(135deg, #F1F5F9, #E2E8F0)",
    textColor: "#475569",
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹999",
    period: "/month",
    features: ["Unlimited AI Captions", "Unlimited Posters", "Full SEO Analyzer", "Unlimited Leads", "WhatsApp Alerts", "Priority Support"],
    gradient: "linear-gradient(135deg, #EC4899, #C084FC, #60A5FA)",
    textColor: "#fff",
  },
  {
    id: "agency",
    name: "Agency",
    price: "₹2,499",
    period: "/month",
    features: ["Everything in Pro", "5 Team Members", "White Label Reports", "API Access", "Custom Domain", "Dedicated Manager"],
    gradient: "linear-gradient(135deg, #0F172A, #1E3A5F)",
    textColor: "#fff",
  },
];

const planDetails = {
  free: {
    renewalDate: "N/A",
    status: "Active (Free)",
    billingAmount: "₹0",
    features: [
      { label: "5 captions/day", available: true },
      { label: "Limited poster exports", available: true },
      { label: "Basic SEO scan", available: true },
      { label: "10 leads/month", available: true },
      { label: "WhatsApp alerts", available: false },
      { label: "Team member access", available: false },
      { label: "API & custom domain", available: false },
    ],
  },
  pro: {
    renewalDate: "1 June 2026",
    status: "Active",
    billingAmount: "₹999",
    features: [
      { label: "Unlimited captions", available: true },
      { label: "Unlimited poster exports", available: true },
      { label: "Full SEO analyzer", available: true },
      { label: "Unlimited leads", available: true },
      { label: "WhatsApp alerts", available: true },
      { label: "Team member access", available: false },
      { label: "API & custom domain", available: false },
    ],
  },
  agency: {
    renewalDate: "1 June 2026",
    status: "Active",
    billingAmount: "₹2,499",
    features: [
      { label: "Unlimited captions", available: true },
      { label: "Unlimited poster exports", available: true },
      { label: "Full SEO analyzer", available: true },
      { label: "Unlimited leads", available: true },
      { label: "WhatsApp alerts", available: true },
      { label: "Team member access", available: true },
      { label: "API & custom domain", available: true },
    ],
  },
};

const invoices = [
  { id: "INV-2026-05", date: "1 May 2026", amount: "₹999", status: "Paid" },
  { id: "INV-2026-04", date: "1 Apr 2026", amount: "₹999", status: "Paid" },
  { id: "INV-2026-03", date: "1 Mar 2026", amount: "₹999", status: "Paid" },
  { id: "INV-2026-02", date: "1 Feb 2026", amount: "₹999", status: "Paid" },
];

export default function BillingSettings() {
  const [activePlanId, setActivePlanId] = useState(() => {
    if (typeof window === "undefined") return "pro";
    const storedPlan = localStorage.getItem("digihub_plan");
    return storedPlan && planDetails[storedPlan] ? storedPlan : "pro";
  });
  const [processingPlan, setProcessingPlan] = useState("");

  const activePlan = useMemo(
    () => plans.find((plan) => plan.id === activePlanId) ?? plans[1],
    [activePlanId]
  );

  const currentDetails = planDetails[activePlanId];

  const handlePlanSwitch = (planId) => {
    if (planId === activePlanId || processingPlan) return;
    setProcessingPlan(planId);

    setTimeout(() => {
      setActivePlanId(planId);
      localStorage.setItem("digihub_plan", planId);
      toast.success(`Switched to ${planDetails[planId].status.includes("Free") ? "Free" : planId.charAt(0).toUpperCase() + planId.slice(1)} plan!`);
      setProcessingPlan("");
    }, 900);
  };

  const handleCancel = () => {
    if (activePlanId === "free" || processingPlan) return;
    setProcessingPlan("cancel");

    setTimeout(() => {
      setActivePlanId("free");
      localStorage.setItem("digihub_plan", "free");
      toast.success("Subscription canceled. You are now on the Free plan.");
      setProcessingPlan("");
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      className="rounded-2xl p-5 md:p-6 space-y-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <Toaster position="top-right" />

      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #34D399, #60A5FA)" }}
        >
          <RiMastercardLine className="text-white text-base" />
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-800">Billing & Plans</h2>
          <p className="text-xs text-gray-400 mt-0.5">Manage your subscription</p>
        </div>
      </div>

      <div
        className="relative overflow-hidden rounded-2xl p-4"
        style={{ background: "linear-gradient(90deg, #EC4899, #C084FC, #60A5FA)" }}
      >
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <RiSparklingFill className="text-white text-sm" />
              <span className="text-white/80 text-xs font-semibold">Current Plan</span>
            </div>
            <p className="text-white font-black text-lg">{activePlan.name} Plan</p>
            <p className="text-white/70 text-xs">
              {activePlanId === "free"
                ? "No payment required"
                : `Renews on ${currentDetails.renewalDate} · ₹${currentDetails.billingAmount}/month`}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-3xl bg-white/10 px-4 py-3 text-xs font-medium text-white/85 shadow-sm">
              Status: {currentDetails.status}
            </div>
            <div className="rounded-3xl bg-white/10 px-4 py-3 text-xs font-medium text-white/85 shadow-sm">
              Renewal: {currentDetails.renewalDate}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="rounded-3xl bg-white/12 px-4 py-3 text-sm font-semibold text-white/90 shadow-sm">
            {activePlanId === "free" ? "Demo billing active" : "Demo subscription active"}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCancel}
            disabled={activePlanId === "free" || processingPlan === "cancel"}
            className="rounded-xl px-4 py-2 text-xs font-black text-white transition"
            style={{
              background: activePlanId === "free" ? "rgba(255,255,255,0.24)" : "rgba(255,255,255,0.18)",
              border: "1px solid rgba(255,255,255,0.35)",
              opacity: activePlanId === "free" ? 0.6 : 1,
            }}
          >
            {processingPlan === "cancel" ? "Canceling..." : "Cancel Subscription"}
          </motion.button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {currentDetails.features.map((feature) => (
          <motion.div
            key={feature.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-slate-200 bg-white/70 px-4 py-3 text-sm shadow-sm"
          >
            <div className="flex items-center gap-2">
              {feature.available ? (
                <RiCheckLine className="text-emerald-500" />
              ) : (
                <RiLockLine className="text-slate-400" />
              )}
              <span className={feature.available ? "text-slate-700" : "text-slate-500"}>
                {feature.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div>
        <h3 className="text-sm font-bold text-gray-700 mb-3">All Plans</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {plans.map((plan, i) => {
            const isActive = plan.id === activePlanId;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="relative rounded-2xl p-4 overflow-hidden"
                style={{
                  background: plan.gradient,
                  border: isActive ? "2px solid rgba(192,132,252,0.5)" : "1px solid rgba(0,0,0,0.06)",
                  boxShadow: isActive ? "0 8px 24px rgba(192,132,252,0.25)" : "0 4px 12px rgba(0,0,0,0.06)",
                }}
              >
                {isActive && (
                  <span
                    className="absolute top-3 right-3 text-[10px] font-black px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm"
                    style={{ color: plan.textColor }}
                  >
                    Current
                  </span>
                )}
                <p className="font-black text-sm mb-0.5" style={{ color: plan.textColor }}>{plan.name}</p>
                <p className="font-black text-xl mb-0.5" style={{ color: plan.textColor }}>
                  {plan.price}
                  <span className="text-xs font-medium opacity-70">{plan.period}</span>
                </p>
                <div className="mt-3 space-y-1.5">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-1.5">
                      <RiCheckLine className="text-xs shrink-0" style={{ color: plan.textColor, opacity: 0.8 }} />
                      <span className="text-[11px] font-medium" style={{ color: plan.textColor, opacity: 0.85 }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handlePlanSwitch(plan.id)}
                  disabled={isActive || Boolean(processingPlan)}
                  className="w-full mt-4 py-2 rounded-xl text-xs font-black transition-all"
                  style={{
                    background: isActive ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.2)",
                    color: plan.textColor,
                    border: "1px solid rgba(255,255,255,0.3)",
                    backdropFilter: "blur(8px)",
                    opacity: isActive ? 0.7 : 1,
                  }}
                >
                  {processingPlan === plan.id
                    ? "Updating..."
                    : isActive
                    ? "Current plan"
                    : plan.id === "free"
                    ? "Switch to free"
                    : "Upgrade →"}
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-gray-700 mb-3">Invoice History</h3>
        <div className="space-y-2">
          {invoices.map((inv, i) => (
            <motion.div
              key={inv.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center justify-between p-3 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.5)",
                border: "1px solid rgba(255,255,255,0.8)",
              }}
            >
              <div>
                <p className="text-xs font-bold text-gray-700">{inv.id}</p>
                <p className="text-[10px] text-gray-400">{inv.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-gray-700">{inv.amount}</span>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(52,211,153,0.12)", color: "#059669" }}
                >
                  {inv.status}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-purple-500 transition-colors"
                >
                  <RiDownloadLine className="text-sm" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

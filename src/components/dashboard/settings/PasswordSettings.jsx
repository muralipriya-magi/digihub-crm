"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiLockLine, RiEyeLine, RiEyeOffLine, RiCheckLine, RiShieldCheckLine } from "react-icons/ri";

const passwordRules = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "One uppercase letter",  test: (p) => /[A-Z]/.test(p) },
  { label: "One number",            test: (p) => /[0-9]/.test(p) },
  { label: "One special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

function PasswordInput({ label, value, onChange, placeholder }) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1.5">
        {label}
      </label>
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
        style={{
          background: "rgba(255,255,255,0.7)",
          border: focused ? "1.5px solid rgba(192,132,252,0.5)" : "1.5px solid rgba(192,132,252,0.2)",
          boxShadow: focused ? "0 0 0 3px rgba(192,132,252,0.1)" : "none",
        }}
      >
        <RiLockLine className="text-gray-400 text-base shrink-0" />
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
        />
        <button
          onClick={() => setShow(!show)}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          {show ? <RiEyeOffLine className="text-base" /> : <RiEyeLine className="text-base" />}
        </button>
      </div>
    </div>
  );
}

export default function PasswordSettings() {
  const [form, setForm] = useState({ current: "", newPass: "", confirm: "" });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const strength = passwordRules.filter((r) => r.test(form.newPass)).length;
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#EF4444", "#F59E0B", "#60A5FA", "#34D399"][strength];

  const handleSave = () => {
    if (!form.current || !form.newPass || !form.confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.newPass !== form.confirm) {
      setError("New passwords do not match.");
      return;
    }
    if (strength < 2) {
      setError("Please choose a stronger password.");
      return;
    }
    setError("");
    setSaved(true);
    setForm({ current: "", newPass: "", confirm: "" });
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 32px rgba(192,132,252,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #C084FC, #60A5FA)" }}
        >
          <RiShieldCheckLine className="text-white text-base" />
        </div>
        <div>
          <h2 className="text-base font-bold text-gray-800">Change Password</h2>
          <p className="text-xs text-gray-400 mt-0.5">Keep your account secure</p>
        </div>
      </div>

      <div className="space-y-4">
        <PasswordInput
          label="Current Password"
          value={form.current}
          onChange={set("current")}
          placeholder="Enter current password"
        />

        <PasswordInput
          label="New Password"
          value={form.newPass}
          onChange={set("newPass")}
          placeholder="Enter new password"
        />

        {/* Strength indicator */}
        {form.newPass.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="space-y-2"
          >
            {/* Strength bar */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 flex-1">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-1.5 flex-1 rounded-full transition-all duration-300"
                    style={{ background: i < strength ? strengthColor : "rgba(0,0,0,0.08)" }}
                  />
                ))}
              </div>
              <span className="text-xs font-bold" style={{ color: strengthColor }}>
                {strengthLabel}
              </span>
            </div>

            {/* Rules checklist */}
            <div className="grid grid-cols-2 gap-1">
              {passwordRules.map((rule) => {
                const passed = rule.test(form.newPass);
                return (
                  <span
                    key={rule.label}
                    className="flex items-center gap-1 text-[10px] font-medium"
                    style={{ color: passed ? "#059669" : "#9CA3AF" }}
                  >
                    <RiCheckLine className={passed ? "text-emerald-500" : "text-gray-300"} />
                    {rule.label}
                  </span>
                );
              })}
            </div>
          </motion.div>
        )}

        <PasswordInput
          label="Confirm New Password"
          value={form.confirm}
          onChange={set("confirm")}
          placeholder="Repeat new password"
        />

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold text-red-500 px-3 py-2 rounded-lg"
              style={{ background: "rgba(239,68,68,0.08)" }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex justify-end">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white"
            style={{
              background: saved
                ? "linear-gradient(90deg, #34D399, #10B981)"
                : "linear-gradient(90deg, #C084FC, #60A5FA)",
              boxShadow: "0 4px 14px rgba(192,132,252,0.35)",
              transition: "background 0.3s ease",
            }}
          >
            {saved ? <><RiCheckLine /> Password Updated!</> : "Update Password"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

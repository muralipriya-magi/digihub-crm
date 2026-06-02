"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiCloseLine } from "react-icons/ri";

const inputClass =
  "w-full rounded-xl border border-violet-100 bg-white/75 px-4 py-2.5 text-sm text-gray-700 outline-none placeholder:text-gray-400";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-500">{label}</label>
      {children}
    </div>
  );
}

export default function AddLeadModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "Instagram",
    status: "New",
    value: "",
    notes: "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      setError("Lead name is required.");
      return;
    }

    try {
      setError("");
      await onSubmit(form);
      setForm({
        name: "",
        email: "",
        phone: "",
        source: "Instagram",
        status: "New",
        value: "",
        notes: "",
      });
    } catch (submitError) {
      setError(submitError.message || "Unable to save lead.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-sm"
          />

          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl">
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{
                  background: "linear-gradient(90deg,rgba(236,72,153,0.06),rgba(192,132,252,0.06))",
                  borderBottom: "1px solid rgba(192,132,252,0.12)",
                }}
              >
                <div>
                  <h2 className="text-base font-bold text-gray-800">Add New Lead</h2>
                  <p className="mt-0.5 text-xs text-gray-400">
                    This form will create a record in Zoho Creator.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-xl p-2 text-gray-400 transition-all hover:bg-gray-100/60 hover:text-gray-700"
                >
                  <RiCloseLine className="text-xl" />
                </button>
              </div>

              <div className="max-h-[70vh] space-y-4 overflow-y-auto px-6 py-5">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Full Name *">
                    <input
                      className={inputClass}
                      name="name"
                      placeholder="e.g. Priya Sharma"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </Field>
                  <Field label="Phone Number">
                    <input
                      className={inputClass}
                      name="phone"
                      placeholder="+91 98400 00000"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </Field>
                </div>

                <Field label="Email Address">
                  <input
                    className={inputClass}
                    name="email"
                    type="email"
                    placeholder="priya@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Lead Source">
                    <select
                      className={inputClass}
                      name="source"
                      value={form.source}
                      onChange={handleChange}
                    >
                      {["Instagram", "Facebook", "LinkedIn", "Website", "Referral", "Other"].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Status">
                    <select
                      className={inputClass}
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      {["New", "Contacted", "In Progress", "Converted", "Lost"].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Deal Value (INR)">
                  <input
                    className={inputClass}
                    name="value"
                    placeholder="e.g. 15000"
                    value={form.value}
                    onChange={handleChange}
                  />
                </Field>

                <Field label="Notes">
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Any additional notes about this lead..."
                    value={form.notes}
                    onChange={handleChange}
                    className={inputClass}
                    style={{ resize: "none" }}
                  />
                </Field>

                {error ? (
                  <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-500">
                    {error}
                  </p>
                ) : null}
              </div>

              <div
                className="flex items-center justify-end gap-3 px-6 py-4"
                style={{ borderTop: "1px solid rgba(192,132,252,0.12)" }}
              >
                <button
                  onClick={onClose}
                  className="rounded-xl px-5 py-2.5 text-sm font-semibold text-gray-500 transition-all hover:bg-gray-100/70"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="rounded-xl px-6 py-2.5 text-sm font-bold text-white disabled:opacity-70"
                  style={{
                    background: "linear-gradient(90deg,#EC4899,#C084FC)",
                    boxShadow: "0 4px 14px rgba(192,132,252,0.4)",
                  }}
                >
                  {isSubmitting ? "Saving..." : "Save Lead"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

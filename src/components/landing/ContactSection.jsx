"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { RiSendPlane2Line } from "react-icons/ri";
import { postApi } from "@/lib/api";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  businessType: "",
  message: "",
};

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());

const isValidPhone = (value) =>
  /^\+?[0-9\s-]{8,20}$/.test(String(value).trim());

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.businessType || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!isValidEmail(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!isValidPhone(form.phone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        source: "Website Contact",
        status: "New",
        value: 0,
        notes: `Business Type: ${form.businessType}\nMessage: ${form.message}`,
      };

      const data = await postApi("/api/leads/create", payload);

      if (!data?.lead) {
        throw new Error("Lead creation failed.");
      }

      toast.success("Inquiry sent successfully. We'll be in touch soon.");
      setForm(INITIAL_FORM);

      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("digihub:new-lead", {
            detail: { lead: data.lead },
          })
        );
      }
    } catch (error) {
      toast.error(error?.message || "Unable to send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="px-4 py-14 sm:px-6 lg:px-10 lg:py-18">
      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-[28px] bg-gradient-to-r from-[#EC4899] via-[#818CF8] to-[#60A5FA] p-[2px] shadow-[0_20px_60px_rgba(236,72,153,0.2)]"
        >
          <div className="relative overflow-hidden rounded-[26px] bg-white/95 p-8 backdrop-blur-2xl sm:p-12">
            <div className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-pink-200/20 blur-3xl" />
            <div className="absolute -right-10 -bottom-10 h-28 w-28 rounded-full bg-blue-200/20 blur-3xl" />

            <Toaster position="top-right" />

            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
              <div className="space-y-4">
                <div className="inline-flex rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-indigo-700 shadow-sm">
                  Contact Us
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Let us turn your marketing goals into growth.
                </h2>
                <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                  Share your business details and we will respond with a custom strategy, powered by AI, SEO, and lead automation.
                </p>
              </div>

              <motion.form
                onSubmit={handleSubmit}
                className="rounded-[24px] border border-slate-200 bg-white/90 p-6 shadow-[0_35px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Name
                    <input
                      value={form.name}
                      onChange={updateField("name")}
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-purple-300 focus:ring-2 focus:ring-purple-100"
                    />
                  </label>
                  <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Email
                    <input
                      type="email"
                      value={form.email}
                      onChange={updateField("email")}
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-purple-300 focus:ring-2 focus:ring-purple-100"
                    />
                  </label>
                  <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Phone
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={updateField("phone")}
                      placeholder="+91 98400 12345"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-purple-300 focus:ring-2 focus:ring-purple-100"
                    />
                  </label>
                  <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Business Type
                    <input
                      value={form.businessType}
                      onChange={updateField("businessType")}
                      placeholder="e.g. E-commerce, SaaS"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-purple-300 focus:ring-2 focus:ring-purple-100"
                    />
                  </label>
                </div>

                <label className="mt-4 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Message
                  <textarea
                    value={form.message}
                    onChange={updateField("message")}
                    rows={5}
                    placeholder="Tell us about your project or goals"
                    className="mt-2 w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-purple-300 focus:ring-2 focus:ring-purple-100 resize-none"
                  />
                </label>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#60A5FA] px-6 py-3 text-sm font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <RiSendPlane2Line className="mr-2 text-base" />
                    {submitting ? "Sending..." : "Submit Inquiry"}
                  </button>
                  <a
                    href="https://wa.me/YOUR_NUMBER"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-700 transition duration-200 hover:border-purple-300 hover:bg-purple-50"
                  >
                    WhatsApp Contact
                  </a>
                </div>
              </motion.form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

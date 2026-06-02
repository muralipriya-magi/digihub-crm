"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubmitted(true);
  }

  return (
    <section id="get-started" className="px-4 py-14 sm:px-6 lg:px-10 lg:py-18">
      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-[28px] bg-gradient-to-r from-[#EC4899] via-[#818CF8] to-[#60A5FA] p-[2px] shadow-[0_20px_60px_rgba(236,72,153,0.2)]"
        >
          <div className="relative overflow-hidden rounded-[26px] bg-white/95 px-6 py-12 text-center backdrop-blur-2xl sm:py-16">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-pink-200/20 blur-3xl" />
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-blue-200/20 blur-3xl" />

            <div className="mb-4 text-4xl">Launch</div>

            <h2 className="mb-4 text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-tight text-gray-900">
              Ready to Grow Smarter
              <span className="mt-1 block bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#60A5FA] bg-clip-text text-transparent">
                Start Free Today
              </span>
            </h2>

            <p className="mx-auto mb-8 max-w-md text-sm leading-7 text-gray-600">
              Join 500+ businesses and get full access to all AI marketing tools
              for 14 days with no credit card required.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto flex max-w-xs items-center justify-center gap-2 rounded-full border border-green-200 bg-green-50 px-6 py-3 text-sm font-semibold text-green-600"
              >
                Success. You&apos;re in and we&apos;ll be in touch soon.
              </motion.div>
            ) : (
              <div className="mx-auto max-w-md">
                <div className="flex gap-2 rounded-full border-2 border-gray-100 bg-white px-4 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition-all duration-200 focus-within:border-pink-300">
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    onKeyDown={(event) => event.key === "Enter" && handleSubmit()}
                    placeholder="Enter your email address"
                    className="flex-1 border-none bg-transparent py-1.5 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                  />
                  <button
                    onClick={handleSubmit}
                    className="whitespace-nowrap rounded-full bg-gradient-to-r from-[#EC4899] via-[#818CF8] to-[#60A5FA] px-5 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:scale-105 hover:opacity-90"
                  >
                    Start Free
                  </button>
                </div>

                {error ? <p className="mt-2 text-xs text-red-500">{error}</p> : null}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {["14-Day Free Trial", "No Credit Card", "Cancel Anytime"].map((perk) => (
                <div key={perk} className="flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="font-bold text-pink-500">OK</span>
                  {perk}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

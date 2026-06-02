"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiEyeLine,
  RiEyeOffLine,
  RiLockLine,
  RiMailLine,
  RiRocketLine,
  RiSparklingFill,
} from "react-icons/ri";
import { loginAdmin } from "@/lib/auth";

function InputField({
  icon: Icon,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  rightElement,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
        {label}
      </label>
      <div
        className="flex items-center gap-3 rounded-2xl px-4 py-3 transition-all"
        style={{
          background: "rgba(255,255,255,0.74)",
          border: focused
            ? "1.5px solid rgba(192,132,252,0.56)"
            : "1.5px solid rgba(192,132,252,0.18)",
          boxShadow: focused ? "0 0 0 4px rgba(192,132,252,0.11)" : "none",
        }}
      >
        <Icon className="shrink-0 text-base text-slate-400" />
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
        {rightElement}
      </div>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      try {
        loginAdmin({ email, password });
        const nextPath =
          typeof window !== "undefined"
            ? new URLSearchParams(window.location.search).get("next")
            : null;
        router.push(nextPath || "/dashboard");
      } catch (authError) {
        setError(authError.message);
      } finally {
        setLoading(false);
      }
    }, 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="w-full max-w-md"
    >
      <div className="glass-panel rounded-[2rem] p-8 md:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <div
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg"
            style={{
              background: "linear-gradient(135deg, #ec4899, #c084fc, #60a5fa)",
              boxShadow: "0 12px 30px rgba(192,132,252,0.32)",
            }}
          >
            <RiRocketLine className="rotate-45 text-2xl text-white" />
          </div>
          <h1 className="brand-gradient-text text-xl font-extrabold">
            Ragathisri Digihub
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            AI marketing workspace for modern campaigns
          </p>
        </div>

        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-slate-800">Welcome back</h2>
          <p className="mt-1 text-sm text-slate-400">
            Sign in to open your marketing dashboard.
          </p>
        </div>


        <div className="space-y-4">
          <InputField
            icon={RiMailLine}
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <InputField
            icon={RiLockLine}
            label="Password"
            type={showPass ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPass((current) => !current)}
                className="text-slate-400 transition-colors hover:text-slate-600"
              >
                {showPass ? <RiEyeOffLine className="text-base" /> : <RiEyeLine className="text-base" />}
              </button>
            }
          />

          <div className="flex justify-end">
            <Link href="#" className="text-xs font-semibold text-violet-500 transition-colors hover:text-rose-500">
              Forgot password?
            </Link>
          </div>

          <AnimatePresence>
            {error ? (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl bg-red-50 px-3 py-2 text-center text-xs font-semibold text-red-500"
              >
                {error}
              </motion.p>
            ) : null}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white disabled:opacity-70"
            style={{
              background: "linear-gradient(90deg, #ec4899, #c084fc, #60a5fa)",
              boxShadow: "0 10px 24px rgba(192,132,252,0.35)",
            }}
          >
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="h-4 w-4 rounded-full border-2 border-white/35 border-t-white"
                />
                Signing in...
              </>
            ) : (
              <>
                <RiSparklingFill />
                Sign In to Dashboard
              </>
            )}
          </motion.button>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Use admin credentials: admin@digihub.com / 123456
        </p>
      </div>
    </motion.div>
  );
}

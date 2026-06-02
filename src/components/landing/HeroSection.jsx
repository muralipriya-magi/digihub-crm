"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineArrowTrendingUp,
  HiOutlineChartBar,
  HiOutlineCurrencyDollar,
  HiOutlinePlay,
  HiOutlineSparkles,
  HiOutlineUsers,
} from "react-icons/hi2";

const stats = [
  { title: "Leads tracked", value: "1,248", icon: HiOutlineUsers, badge: "+12%" },
  { title: "SEO score", value: "92%", icon: HiOutlineChartBar, badge: "+5%" },
  { title: "Live campaigns", value: "28", icon: HiOutlineSparkles, badge: "+3" },
  { title: "Revenue", value: "₹24K", icon: HiOutlineCurrencyDollar, badge: "+18%" },
];

const insights = [
  "CRM for lead tracking",
  "AI captions in seconds",
  "SEO recommendations",
  "Social poster builder",
];

export default function HeroSection() {
  return (
    <section className="overflow-hidden px-4 pb-14 pt-[116px] sm:px-6 sm:pt-[126px] lg:px-10 lg:pb-18">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/65 px-4 py-2.5 shadow-[0_10px_30px_rgba(148,163,184,0.08)] backdrop-blur-xl">
            <HiOutlineSparkles className="shrink-0 text-base text-rose-500" />
            <span className="text-sm font-medium text-slate-700">
              One workspace for AI marketing execution
            </span>
          </div>

          <h1 className="text-[clamp(2.4rem,5vw,4.7rem)] font-black leading-[0.98] tracking-[-0.06em] text-slate-900">
            Run smarter
            <span className="brand-gradient-text block pt-2">marketing from one dashboard</span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-7 text-slate-600 sm:text-[17px] sm:leading-8">
            Ragathisri Digihub helps you capture leads, generate captions, improve
            SEO, and create campaign posters without jumping between tools.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/login"
              className="rounded-full bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#60A5FA] px-7 py-3.5 text-center text-sm font-semibold text-white shadow-[0_12px_30px_rgba(192,132,252,0.28)] transition-all hover:-translate-y-0.5 hover:opacity-95"
            >
              Admin Login
            </Link>
            <Link
              href="/login"
              className="flex items-center justify-center gap-3 rounded-full border border-white/55 bg-white/68 px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-[0_10px_30px_rgba(148,163,184,0.08)] backdrop-blur-xl transition-all hover:-translate-y-0.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#C084FC] to-[#60A5FA] text-white">
                <HiOutlinePlay size={14} />
              </span>
              Explore login flow
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {insights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/55 bg-white/62 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-[0_6px_20px_rgba(148,163,184,0.06)]"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="relative"
        >
          <div className="absolute -left-8 top-8 hidden h-28 w-28 rounded-full bg-rose-200/40 blur-3xl lg:block" />
          <div className="absolute -right-10 bottom-8 hidden h-32 w-32 rounded-full bg-sky-200/40 blur-3xl lg:block" />

          <div className="glass-panel relative overflow-hidden rounded-[30px] p-4 sm:p-5">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-rose-100/45 via-violet-100/40 to-sky-100/45" />

            <div className="relative">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                    Growth cockpit
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-slate-800">
                    Campaign performance snapshot
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#60A5FA] shadow-md">
                  <HiOutlineArrowTrendingUp className="text-white" size={20} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {stats.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/65 bg-white/78 p-3.5 shadow-[0_10px_25px_rgba(148,163,184,0.07)]"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                          {item.title}
                        </p>
                        <Icon className="text-violet-400" size={15} />
                      </div>
                      <p className="text-2xl font-black tracking-[-0.04em] text-slate-800">
                        {item.value}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-500">
                        {item.badge}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-[22px] border border-white/65 bg-gradient-to-br from-rose-50/80 via-white/55 to-sky-50/75 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-slate-700">Weekly momentum</p>
                    <p className="text-xs text-slate-400">Lead quality and campaign output</p>
                  </div>
                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-slate-500">
                    Last 7 days
                  </span>
                </div>

                <div className="rounded-2xl bg-white/75 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                  <svg width="100%" height="150" viewBox="0 0 340 150" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="heroLineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#EC4899" />
                        <stop offset="52%" stopColor="#818CF8" />
                        <stop offset="100%" stopColor="#60A5FA" />
                      </linearGradient>
                      <linearGradient id="heroFillGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C084FC" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,118 C30,112 55,88 85,94 C116,100 138,70 170,60 C204,50 226,66 256,42 C286,18 308,28 340,10 L340,150 L0,150 Z"
                      fill="url(#heroFillGrad)"
                    />
                    <path
                      d="M0,118 C30,112 55,88 85,94 C116,100 138,70 170,60 C204,50 226,66 256,42 C286,18 308,28 340,10"
                      fill="none"
                      stroke="url(#heroLineGrad)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    {[0, 85, 170, 256, 340].map((point, index) => {
                      const positions = [118, 94, 60, 42, 10];
                      return <circle key={point} cx={point} cy={positions[index]} r="4.5" fill="#fff" stroke="#C084FC" strokeWidth="3" />;
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

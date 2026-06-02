"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineArrowTrendingUp,
  HiOutlineChatBubbleLeftRight,
  HiOutlineMagnifyingGlass,
  HiOutlinePhoto,
  HiOutlineUsers,
} from "react-icons/hi2";

const workflowSteps = [
  {
    title: "Capture and organize leads",
    description: "Keep every enquiry in a clear CRM pipeline instead of scattered spreadsheets.",
    icon: HiOutlineUsers,
  },
  {
    title: "Generate campaign-ready copy",
    description: "Use AI to draft captions and promotional text in a few seconds.",
    icon: HiOutlineChatBubbleLeftRight,
  },
  {
    title: "Review SEO opportunities",
    description: "Spot weak pages and convert them into quick website improvement tasks.",
    icon: HiOutlineMagnifyingGlass,
  },
  {
    title: "Launch visual creatives",
    description: "Turn campaign ideas into social posters without leaving your workspace.",
    icon: HiOutlinePhoto,
  },
  {
    title: "Track what actually grows",
    description: "See the effect of your work through one dashboard of useful metrics.",
    icon: HiOutlineArrowTrendingUp,
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="px-4 py-14 sm:px-6 lg:px-10 lg:py-18">
      <div className="mx-auto grid max-w-[1240px] gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/62 px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <span className="text-sm text-violet-500">Flow</span>
            <span className="text-sm font-medium text-slate-700">How the platform works</span>
          </div>

          <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] font-black leading-[1.03] tracking-[-0.05em] text-slate-900">
            A simple workflow your team can actually follow
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
            The landing page now explains the product clearly: leads come in, AI helps
            create work, and the dashboard shows what is improving.
          </p>

          <div className="glass-panel-soft mt-6 rounded-[24px] p-5">
            <p className="text-sm font-semibold text-slate-700">
              Better first impression
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Cleaner spacing, clearer sections, and direct login actions make
              the homepage feel much more complete.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-flex rounded-full bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#60A5FA] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(192,132,252,0.28)]"
            >
              Go to Login
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === workflowSteps.length - 1;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="flex gap-4"
              >
                <div className="flex flex-col items-center">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EC4899] via-[#818CF8] to-[#60A5FA] text-sm font-bold text-white shadow-[0_4px_14px_rgba(236,72,153,0.3)]">
                    {index + 1}
                  </div>
                  {!isLast ? (
                    <div className="my-2 w-[2px] flex-1 rounded-full bg-gradient-to-b from-[#EC4899] via-[#818CF8] to-[#60A5FA] opacity-25" />
                  ) : null}
                </div>

                <div className={`flex-1 ${!isLast ? "pb-2" : ""}`}>
                  <div className="glass-panel-soft flex items-start gap-4 rounded-[22px] p-5 transition-all duration-300 hover:-translate-y-0.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#60A5FA] shadow-md">
                      <Icon className="text-white" size={19} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{step.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


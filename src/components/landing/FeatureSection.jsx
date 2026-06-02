"use client";

import { motion } from "framer-motion";
import {
  HiOutlineChartBar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineMagnifyingGlass,
  HiOutlinePhoto,
  HiOutlineSparkles,
  HiOutlineUsers,
} from "react-icons/hi2";

const features = [
  {
    title: "Lead CRM",
    description: "Track enquiries, follow-ups, and customer status in one clean sales view.",
    icon: HiOutlineUsers,
  },
  {
    title: "SEO Analyzer",
    description: "Audit websites quickly and turn weak pages into actionable SEO tasks.",
    icon: HiOutlineMagnifyingGlass,
  },
  {
    title: "AI Caption Studio",
    description: "Generate platform-ready captions and hooks that still feel on-brand.",
    icon: HiOutlineChatBubbleLeftRight,
  },
  {
    title: "Poster Builder",
    description: "Create social creatives fast for offers, launches, and local campaigns.",
    icon: HiOutlinePhoto,
  },
  {
    title: "Analytics View",
    description: "See lead growth, campaign movement, and marketing health at a glance.",
    icon: HiOutlineChartBar,
  },
  {
    title: "Workflow Automation",
    description: "Reduce repetitive marketing work with simple AI-assisted execution.",
    icon: HiOutlineSparkles,
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="px-4 py-14 sm:px-6 lg:px-10 lg:py-18">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/62 px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <span className="text-sm text-rose-500">Tools</span>
            <span className="text-sm font-medium text-slate-700">Built for modern marketing teams</span>
          </div>

          <h2 className="text-[clamp(1.9rem,3.6vw,3.2rem)] font-black leading-[1.02] tracking-[-0.05em] text-slate-900">
            A cleaner stack for
            <span className="brand-gradient-text block pt-2">daily marketing work</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Instead of switching between scattered tools, your team gets one polished
            workflow from lead capture to content execution.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: index * 0.06 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass-panel-soft group rounded-[26px] p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#60A5FA] shadow-md transition-transform duration-300 group-hover:scale-105">
                  <Icon className="text-white" size={21} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

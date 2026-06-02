"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiBarChartBoxLine,
  RiCloseLine,
  RiContactsLine,
  RiDashboardLine,
  RiLayoutMasonryLine,
  RiMagicLine,
  RiRocketLine,
  RiSearchEyeLine,
  RiSettings4Line,
  RiSparklingLine,
} from "react-icons/ri";

const navItems = [
  { label: "Dashboard", icon: RiDashboardLine, href: "/dashboard" },
  { label: "CRM", icon: RiContactsLine, href: "/dashboard/crm" },
  { label: "SEO Analyzer", icon: RiSearchEyeLine, href: "/dashboard/seo" },
  { label: "AI Captions", icon: RiMagicLine, href: "/dashboard/captions" },
  { label: "Poster Generator", icon: RiLayoutMasonryLine, href: "/dashboard/poster" },
  { label: "Analytics", icon: RiBarChartBoxLine, href: "/dashboard/analytics" },
  { label: "Settings", icon: RiSettings4Line, href: "/dashboard/settings" },
];

function SidebarContent({ onClose }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#EC4899] via-[#C084FC] to-[#60A5FA] shadow-lg shadow-pink-300/40">
            <RiRocketLine className="rotate-45 text-base text-white" />
          </div>
          <span className="brand-gradient-text text-[15px] font-extrabold tracking-tight">
            Ragathisri Digihub
          </span>
        </Link>

        {onClose ? (
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-all hover:bg-slate-100/60 hover:text-slate-600 lg:hidden"
          >
            <RiCloseLine className="text-xl" />
          </button>
        ) : null}
      </div>

      <div className="mx-5 mb-4 h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent" />

      <p className="mb-2 px-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
        Main Menu
      </p>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200"
            >
              {isActive ? (
                <motion.div
                  layoutId="activeNavBg"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#EC4899] via-[#C084FC] to-[#60A5FA] shadow-md shadow-pink-300/40"
                />
              ) : (
                <span className="absolute inset-0 rounded-xl bg-slate-100/0 transition-all duration-200 group-hover:bg-slate-100/70" />
              )}

              <item.icon
                className={`relative z-10 shrink-0 text-xl transition-colors ${
                  isActive ? "text-white" : "text-slate-400 group-hover:text-[#EC4899]"
                }`}
              />
              <span
                className={`relative z-10 transition-colors ${
                  isActive
                    ? "font-semibold text-white"
                    : "text-slate-600 group-hover:text-slate-800"
                }`}
              >
                {item.label}
              </span>
              {isActive ? (
                <RiSparklingLine className="relative z-10 ml-auto text-xs text-white/75" />
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="m-4">
        <div
          className="relative overflow-hidden rounded-2xl p-4"
          style={{ background: "linear-gradient(135deg, #EC4899, #C084FC, #60A5FA)" }}
        >
          <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-white/10" />
          <div className="absolute -bottom-3 -left-3 h-12 w-12 rounded-full bg-white/10" />
          <div className="absolute inset-0 rounded-2xl shadow-xl shadow-pink-400/30" />

          <div className="relative z-10">
            <div className="mb-2 flex items-center gap-1.5">
              <RiSparklingLine className="text-base text-white" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                Pro Plan
              </span>
            </div>
            <p className="mb-0.5 text-sm font-bold text-white">Upgrade to Pro</p>
            <p className="mb-3 text-[11px] text-white/70">Unlock more AI workflows and insights.</p>
            <button className="w-full rounded-xl bg-white py-2 text-xs font-bold text-violet-500 shadow-sm transition-all hover:bg-white/90">
              Get Pro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  return (
    <>
      <aside className="hidden lg:flex fixed left-0 top-0 z-30 h-screen w-64 flex-col">
        <div className="absolute inset-0 border-r border-white/80 bg-white/70 shadow-xl shadow-pink-100/20 backdrop-blur-2xl" />
        <div className="relative z-10 flex h-full flex-col">
          <SidebarContent />
        </div>
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed left-0 top-0 z-50 h-screen w-72 lg:hidden"
            >
              <div className="absolute inset-0 border-r border-white/80 bg-white/85 shadow-2xl shadow-pink-100/30 backdrop-blur-2xl" />
              <div className="relative z-10 flex h-full flex-col">
                <SidebarContent onClose={() => setMobileOpen(false)} />
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}

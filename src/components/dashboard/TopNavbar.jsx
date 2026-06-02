"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiBellLine,
  RiCheckLine,
  RiCloseLine,
  RiMenuLine,
  RiSearchLine,
  RiSparklingLine,
  RiTimeLine,
} from "react-icons/ri";
import { clearSession, getSession } from "@/lib/auth";

const notifications = [
  {
    id: 1,
    icon: RiSparklingLine,
    color: "text-pink-500",
    bg: "bg-pink-50",
    title: "AI caption generated",
    desc: "Your Instagram caption pack is ready",
    time: "2 min ago",
    unread: true,
  },
  {
    id: 2,
    icon: RiCheckLine,
    color: "text-purple-500",
    bg: "bg-purple-50",
    title: "SEO report complete",
    desc: "Website score improved to 92%",
    time: "1 hr ago",
    unread: true,
  },
  {
    id: 3,
    icon: RiTimeLine,
    color: "text-blue-400",
    bg: "bg-blue-50",
    title: "Campaign scheduled",
    desc: "Festival campaign set for tomorrow",
    time: "Yesterday",
    unread: false,
  },
];

function NotifDropdown({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.18 }}
      className="absolute right-0 top-full z-50 mt-3 w-80"
    >
      <div className="overflow-hidden rounded-2xl border border-white/90 bg-white/80 shadow-2xl shadow-purple-100/60 backdrop-blur-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <p className="text-sm font-semibold text-slate-700">Notifications</p>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-pink-50 px-2 py-0.5 text-[10px] font-medium text-pink-500">
              2 new
            </span>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
              <RiCloseLine className="text-base" />
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-50">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex cursor-pointer items-start gap-3 px-4 py-3 transition-colors hover:bg-white/60 ${
                notification.unread ? "bg-pink-50/30" : ""
              }`}
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${notification.bg}`}
              >
                <notification.icon className={`text-sm ${notification.color}`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold leading-snug text-slate-700">
                  {notification.title}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-400">{notification.desc}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <span className="text-[10px] text-slate-400">{notification.time}</span>
                {notification.unread ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-400" />
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProfileDropdown({ user, onClose, onSignOut }) {
  const initial = user?.name?.charAt(0)?.toUpperCase() || "D";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ duration: 0.18 }}
      className="absolute right-0 top-full z-50 mt-3 w-60"
    >
      <div className="overflow-hidden rounded-2xl border border-white/90 bg-white/80 shadow-2xl shadow-purple-100/60 backdrop-blur-2xl">
        <div className="border-b border-slate-100 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 shadow-md shadow-pink-200">
              <span className="text-sm font-bold text-white">{initial}</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">
                {user?.name || "Digihub User"}
              </p>
              <p className="text-[11px] text-slate-400">{user?.email || "workspace@digihub.in"}</p>
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-2.5 py-1.5">
            <RiSparklingLine className="text-xs text-pink-400" />
            <span className="text-[11px] font-semibold text-pink-500">Workspace Active</span>
          </div>
        </div>

        <div className="py-1.5">
          {["My Profile", "Billing", "Team Members", "API Keys"].map((item) => (
            <button
              key={item}
              onClick={onClose}
              className="w-full px-4 py-2 text-left text-xs font-medium text-slate-600 transition-colors hover:bg-white/70 hover:text-slate-800"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="border-t border-slate-100 py-1.5">
          <button
            onClick={onSignOut}
            className="w-full px-4 py-2 text-left text-xs font-medium text-pink-500 transition-colors hover:bg-pink-50"
          >
            Sign Out
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function TopNavbar({ onMenuClick }) {
  const router = useRouter();
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [user] = useState(() => getSession());

  const closeAll = () => {
    setShowNotif(false);
    setShowProfile(false);
  };

  const handleSignOut = () => {
    clearAuthUser();
    setShowProfile(false);
    router.push("/login");
  };

  const initial = user?.name?.charAt(0)?.toUpperCase() || "D";

  return (
    <header className="sticky top-0 z-20 lg:pl-64">
      <div className="mx-3 mb-0 mt-3">
        <div className="relative flex items-center gap-3 rounded-2xl border border-white/90 bg-white/70 px-4 py-2.5 shadow-lg shadow-slate-100/60 backdrop-blur-xl">
          <button
            onClick={onMenuClick}
            className="shrink-0 rounded-xl p-2 text-slate-500 transition-all hover:bg-white/80 hover:text-slate-700 lg:hidden"
          >
            <RiMenuLine className="text-xl" />
          </button>

          <motion.div animate={{ width: searchFocused ? "100%" : "auto" }} className="relative flex flex-1 items-center">
            <RiSearchLine
              className={`absolute left-3 text-base transition-colors ${
                searchFocused ? "text-pink-400" : "text-slate-400"
              }`}
            />
            <input
              type="text"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search tools, clients, campaigns..."
              className={`w-full rounded-xl border bg-slate-50/80 py-2 pl-9 pr-4 text-sm font-medium text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 ${
                searchFocused
                  ? "border-pink-200 bg-white shadow-md shadow-pink-100/40"
                  : "border-transparent hover:border-slate-200"
              }`}
            />
          </motion.div>

          <div className="flex shrink-0 items-center gap-1.5">
            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  setShowNotif((current) => !current);
                  setShowProfile(false);
                }}
                className="relative rounded-xl p-2.5 text-slate-500 transition-all hover:bg-white/80 hover:text-slate-700"
              >
                <RiBellLine className="text-xl" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 ring-2 ring-white" />
              </motion.button>

              <AnimatePresence>{showNotif ? <NotifDropdown onClose={() => setShowNotif(false)} /> : null}</AnimatePresence>
            </div>

            <div className="mx-1 h-6 w-px bg-slate-200" />

            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setShowProfile((current) => !current);
                  setShowNotif(false);
                }}
                className="group flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-3 transition-all hover:bg-white/80"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 shadow-md shadow-pink-200">
                  <span className="text-xs font-bold text-white">{initial}</span>
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold leading-none text-slate-700">
                    {user?.name || "Digihub User"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    {user?.role || "Workspace Admin"}
                  </p>
                </div>
              </motion.button>

              <AnimatePresence>
                {showProfile ? (
                  <ProfileDropdown
                    user={user}
                    onClose={() => setShowProfile(false)}
                    onSignOut={handleSignOut}
                  />
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          {showNotif || showProfile ? (
            <div className="fixed inset-0 z-40" onClick={closeAll} />
          ) : null}
        </div>
      </div>
    </header>
  );
}

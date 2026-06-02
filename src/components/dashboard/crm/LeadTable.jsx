"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsFunnelFill, BsSearch, BsThreeDots } from "react-icons/bs";
import { HiChevronUpDown } from "react-icons/hi2";
import { RiMailLine, RiWhatsappLine } from "react-icons/ri";

const statusConfig = {
  New: { bg: "rgba(96,165,250,0.12)", text: "#2563EB", dot: "#60A5FA" },
  Contacted: { bg: "rgba(245,158,11,0.12)", text: "#D97706", dot: "#F59E0B" },
  "In Progress": { bg: "rgba(192,132,252,0.12)", text: "#7C3AED", dot: "#C084FC" },
  Converted: { bg: "rgba(52,211,153,0.12)", text: "#059669", dot: "#34D399" },
  Lost: { bg: "rgba(239,68,68,0.12)", text: "#DC2626", dot: "#EF4444" },
};

const sourceColors = {
  Instagram: "#EC4899",
  LinkedIn: "#2563EB",
  Website: "#C084FC",
  Referral: "#10B981",
  Facebook: "#3B82F6",
  Other: "#94A3B8",
};

const avatarGradients = [
  "linear-gradient(135deg,#EC4899,#C084FC)",
  "linear-gradient(135deg,#C084FC,#60A5FA)",
  "linear-gradient(135deg,#60A5FA,#34D399)",
  "linear-gradient(135deg,#F59E0B,#EC4899)",
  "linear-gradient(135deg,#34D399,#60A5FA)",
  "linear-gradient(135deg,#EC4899,#F472B6)",
];

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.04, duration: 0.28, ease: "easeOut" },
  }),
};

export default function LeadTable({ leads = [], loading = false, onAddLead }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setFilter] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);

  const filters = ["All", "New", "Contacted", "In Progress", "Converted", "Lost"];

  const filtered = leads.filter((lead) => {
    const haystack = `${lead.name} ${lead.email} ${lead.phone}`.toLowerCase();
    const matchSearch = haystack.includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || lead.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const bodyRows = loading ? (
    <motion.tr
      key="loading"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-gray-50"
    >
      <td colSpan={7} className="px-5 py-16 text-center text-sm text-gray-500">
        Syncing leads from Zoho Creator...
      </td>
    </motion.tr>
  ) : filtered.length === 0 ? (
    <motion.tr
      key="empty"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-gray-50"
    >
      <td colSpan={7} className="px-5 py-16 text-center text-sm text-gray-500">
        No leads match your search or filter. Add a lead to begin tracking activity.
      </td>
    </motion.tr>
  ) : (
    filtered.map((lead, index) => {
      const status = statusConfig[lead.status] || statusConfig.New;

      return (
        <motion.tr
          key={lead.id}
          custom={index}
          variants={rowVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0 }}
          className="group border-b border-gray-50 transition-colors hover:bg-pink-50/30"
        >
          <td className="px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold text-white"
                style={{ background: avatarGradients[index % avatarGradients.length] }}
              >
                {lead.avatar}
              </div>
              <span className="whitespace-nowrap text-sm font-semibold text-gray-700">
                {lead.name}
              </span>
            </div>
          </td>

          <td className="px-5 py-3.5">
            <div className="flex items-center gap-2">
              {lead.email ? (
                <a
                  href={`mailto:${lead.email}`}
                  className="text-gray-400 transition-colors hover:text-pink-500"
                  title={lead.email}
                >
                  <RiMailLine className="text-base" />
                </a>
              ) : null}
              {lead.phone ? (
                <a
                  href={`https://wa.me/${lead.phone.replace(/\D/g, "")}`}
                  className="text-gray-400 transition-colors hover:text-green-500"
                  title={lead.phone}
                  target="_blank"
                  rel="noreferrer"
                >
                  <RiWhatsappLine className="text-base" />
                </a>
              ) : null}
              <span className="hidden text-xs text-gray-400 md:block">
                {lead.phone || lead.email || "-"}
              </span>
            </div>
          </td>

          <td className="px-5 py-3.5">
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-bold"
              style={{
                background: `${sourceColors[lead.source] || sourceColors.Other}18`,
                color: sourceColors[lead.source] || sourceColors.Other,
              }}
            >
              {lead.source}
            </span>
          </td>

          <td className="px-5 py-3.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold"
              style={{ background: status.bg, color: status.text }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: status.dot }}
              />
              {lead.status}
            </span>
          </td>

          <td className="px-5 py-3.5 text-sm font-bold text-gray-700">{lead.value}</td>
          <td className="whitespace-nowrap px-5 py-3.5 text-xs text-gray-400">{lead.date}</td>

          <td className="relative px-5 py-3.5">
            <button
              onClick={() => setOpenMenu(openMenu === lead.id ? null : lead.id)}
              className="rounded-lg p-1.5 text-gray-400 transition-all hover:bg-gray-100/60 hover:text-gray-700"
            >
              <BsThreeDots />
            </button>

            <AnimatePresence>
              {openMenu === lead.id ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-4 top-10 z-30 min-w-[130px] overflow-hidden rounded-xl text-xs shadow-xl"
                  style={{
                    background: "rgba(255,255,255,0.95)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(192,132,252,0.2)",
                  }}
                >
                  {['View Details', 'Edit Lead', 'Mark Converted'].map((action) => (
                    <button
                      key={action}
                      onClick={() => setOpenMenu(null)}
                      className="w-full px-4 py-2.5 text-left font-medium text-gray-700 transition-colors hover:bg-pink-50"
                    >
                      {action}
                    </button>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </td>
        </motion.tr>
      );
    })
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-panel-soft overflow-hidden rounded-2xl"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-gray-100/80 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-gray-800">Lead Management</h2>
          <p className="mt-0.5 text-xs text-gray-400">
            {loading ? "Syncing leads from Zoho Creator..." : `${filtered.length} leads found`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <BsSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search leads..."
              className="w-44 rounded-xl border border-violet-100 bg-white/70 py-2 pl-8 pr-3 text-xs text-gray-700 outline-none placeholder:text-gray-400"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onAddLead}
            className="rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm"
            style={{
              background: "linear-gradient(90deg,#EC4899,#C084FC)",
              boxShadow: "0 4px 12px rgba(192,132,252,0.35)",
            }}
          >
            + Add Lead
          </motion.button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto px-5 pb-2 pt-4">
        <div className="flex items-center gap-2 pr-1 text-[11px] font-semibold text-slate-400">
          <BsFunnelFill className="text-[10px]" />
          Filter
        </div>
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setFilter(filter)}
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
            style={
              statusFilter === filter
                ? {
                    background: "linear-gradient(90deg,#EC4899,#C084FC)",
                    color: "#fff",
                    boxShadow: "0 3px 10px rgba(192,132,252,0.3)",
                  }
                : {
                    background: "rgba(255,255,255,0.5)",
                    color: "#6B7280",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }
            }
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100/80">
              {["Lead", "Contact", "Source", "Status", "Value", "Date", ""].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-widest text-gray-400"
                >
                  <span className="flex items-center gap-1">
                    {heading}
                    {heading ? <HiChevronUpDown className="text-gray-300" /> : null}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <AnimatePresence>{bodyRows}</AnimatePresence>
          </tbody>
        </table>

        {!loading && filtered.length === 0 ? (
          <div className="empty-state">No leads match your current search.</div>
        ) : null}
        {loading ? <div className="empty-state">Loading leads...</div> : null}
      </div>
    </motion.div>
  );
}


"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiErrorWarningLine, RiCheckboxCircleLine, RiInformationLine, RiArrowDownSLine } from "react-icons/ri";

const issues = [
  {
    id: 1, severity: "error",
    title: "Missing meta descriptions",
    detail: "4 pages are missing meta descriptions. Meta descriptions help search engines understand your page content and improve CTR.",
    pages: ["/about", "/services", "/blog/post-1", "/contact"],
  },
  {
    id: 2, severity: "warning",
    title: "Images missing alt text",
    detail: "12 images don't have alt attributes. Alt text improves accessibility and helps search engines index your images.",
    pages: ["/home (8 images)", "/gallery (4 images)"],
  },
  {
    id: 3, severity: "error",
    title: "Slow page load speed",
    detail: "Your homepage loads in 4.2s. Google recommends under 2.5s for good Core Web Vitals. Consider compressing images and enabling caching.",
    pages: ["/home → 4.2s", "/services → 3.8s"],
  },
  {
    id: 4, severity: "warning",
    title: "Duplicate title tags",
    detail: "3 pages share the same title tag. Unique, descriptive titles help search engines differentiate your pages.",
    pages: ["/blog/post-2", "/blog/post-3", "/blog/post-4"],
  },
  {
    id: 5, severity: "info",
    title: "No sitemap.xml found",
    detail: "A sitemap helps search engines discover and index your pages faster. Submit it to Google Search Console after adding.",
    pages: [],
  },
  {
    id: 6, severity: "success",
    title: "SSL certificate is valid",
    detail: "Your site uses HTTPS. Google gives a ranking boost to secure sites.",
    pages: [],
  },
  {
    id: 7, severity: "success",
    title: "Mobile-friendly layout",
    detail: "Your site passes Google's mobile-friendliness test. Great for mobile-first indexing.",
    pages: [],
  },
];

const severityConfig = {
  error:   { bg: "rgba(239,68,68,0.08)",   border: "rgba(239,68,68,0.2)",   text: "#DC2626", icon: RiErrorWarningLine,    label: "Error"   },
  warning: { bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.2)",  text: "#D97706", icon: RiInformationLine,     label: "Warning" },
  info:    { bg: "rgba(96,165,250,0.08)",  border: "rgba(96,165,250,0.2)",  text: "#2563EB", icon: RiInformationLine,     label: "Info"    },
  success: { bg: "rgba(52,211,153,0.08)",  border: "rgba(52,211,153,0.2)",  text: "#059669", icon: RiCheckboxCircleLine,  label: "Passed"  },
};

function IssueRow({ issue, index }) {
  const [open, setOpen] = useState(false);
  const cfg = severityConfig[issue.severity];
  const Icon = cfg.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="rounded-xl overflow-hidden"
      style={{ border: `1px solid ${cfg.border}`, background: cfg.bg }}
    >
      {/* Row header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
      >
        <Icon style={{ color: cfg.text }} className="text-lg shrink-0" />

        <div className="flex-1 min-w-0">
          <span className="text-sm font-semibold text-gray-700">{issue.title}</span>
        </div>

        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
          style={{ background: `${cfg.text}18`, color: cfg.text }}
        >
          {cfg.label}
        </span>

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <RiArrowDownSLine className="text-gray-400 text-lg shrink-0" />
        </motion.div>
      </button>

      {/* Expandable detail */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 border-t border-white/60">
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">{issue.detail}</p>
              {issue.pages.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {issue.pages.map((p) => (
                    <span
                      key={p}
                      className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md"
                      style={{
                        background: "rgba(255,255,255,0.7)",
                        border: "1px solid rgba(0,0,0,0.08)",
                        color: "#4B5563",
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SeoIssuesList({ issues: propIssues = null }) {
  const [filter, setFilter] = useState("all");

  const effectiveIssues = Array.isArray(propIssues) && propIssues.length > 0 ? propIssues : null;
  const normalizedIssues = Array.isArray(effectiveIssues) && effectiveIssues.length > 0
    ? effectiveIssues.map((issue, index) => {
        if (typeof issue === "string") {
          return {
            id: `issue-${index}`,
            title: issue,
            detail: issue,
            severity: "warning",
            pages: [],
          };
        }
        return {
          id: issue.id || `issue-${index}`,
          severity: issue.severity || "warning",
          title: issue.title || issue.name || "SEO issue",
          detail: issue.detail || issue.description || issue.title || "Review this issue.",
          pages: issue.pages || [],
        };
      })
    : issues;

  const issueList = normalizedIssues || propIssues || issues;
  const counts = {
    all: issueList?.length || 0,
    error: (issueList || []).filter((i) => i.severity === "error").length,
    warning: (issueList || []).filter((i) => i.severity === "warning").length,
    success: (issueList || []).filter((i) => i.severity === "success").length,
  };

  const filtered =
    filter === "all"
      ? issueList
      : (issueList || []).filter((i) => i.severity === filter);

  const tabs = [
    { key: "all",     label: `All (${counts.all})` },
    { key: "error",   label: `Errors (${counts.error})` },
    { key: "warning", label: `Warnings (${counts.warning})` },
    { key: "success", label: `Passed (${counts.success})` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="rounded-2xl p-5 md:p-6"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.88), rgba(255,255,255,0.65))",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow:
          "0 8px 32px rgba(236,72,153,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-gray-800">SEO Issues</h2>
          <p className="text-xs text-gray-400 mt-0.5">Click any issue to expand details</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto scrollbar-none">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={
              filter === t.key
                ? {
                    background: "linear-gradient(90deg, #EC4899, #C084FC)",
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
            {t.label}
          </button>
        ))}
      </div>

      {/* Issues list */}
      <div className="space-y-2">
        {filtered && filtered.length > 0 ? (
          filtered.map((issue, i) => (
            <IssueRow key={issue.id} issue={issue} index={i} />
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-white/70 px-5 py-12 text-center text-sm text-gray-500">
            No SEO issues were detected yet. Submit a URL to see the audit results.
          </div>
        )}
      </div>
    </motion.div>
  );
}

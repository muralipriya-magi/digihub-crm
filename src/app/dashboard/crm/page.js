"use client";

import { useEffect, useMemo, useState } from "react";
import LeadStatsBar from "@/components/dashboard/crm/LeadStatsBar";
import LeadTable from "@/components/dashboard/crm/LeadTable";
import LeadPipelineCard from "@/components/dashboard/crm/LeadPipelineCard";
import AddLeadModal from "@/components/dashboard/crm/AddLeadModel";
import Toast from "@/components/ui/Toast";
import { getApi, postApi } from "@/lib/api";
import { buildLeadStats } from "@/lib/leads";

const fallbackLeads = [
  {
    id: "sample-1",
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "+91 98400 11111",
    source: "Instagram",
    status: "New",
    value: "₹8,500",
    date: "23 May 2026",
    avatar: "PS",
  },
  {
    id: "sample-2",
    name: "Arjun Mehta",
    email: "arjun@startup.in",
    phone: "+91 98400 22222",
    source: "LinkedIn",
    status: "Contacted",
    value: "₹22,000",
    date: "22 May 2026",
    avatar: "AM",
  },
];

export default function CRMPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [toasts, setToasts] = useState([]);
  const [leads, setLeads] = useState(fallbackLeads);

  const stats = useMemo(() => buildLeadStats(leads), [leads]);

  const pushToast = (type, text) => {
    const id = `${type}-${Date.now()}`;
    setToasts((current) => [...current, { id, type, text }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3600);
  };

  useEffect(() => {
    const controller = new AbortController();

    async function loadLeads() {
      try {
        setLoading(true);
        setError("");

        const data = await getApi("/api/leads/get", { signal: controller.signal });

        if (Array.isArray(data.leads) && data.leads.length) {
          setLeads(data.leads);
        } else {
          setLeads([]);
        }
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message);
          pushToast("error", fetchError.message || "Unable to load leads.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadLeads();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const handleNewLead = (event) => {
      const newLead = event?.detail?.lead;
      if (!newLead || !newLead.id) return;

      setLeads((current) => {
        if (current.some((lead) => lead.id === newLead.id)) {
          return current;
        }
        return [newLead, ...current];
      });

      pushToast("success", "New lead captured from the website.");
    };

    window.addEventListener("digihub:new-lead", handleNewLead);
    return () => window.removeEventListener("digihub:new-lead", handleNewLead);
  }, []);

  const pipeline = useMemo(() => {
    const grouped = leads.reduce((accumulator, lead) => {
      const status = lead.status || "New";
      accumulator[status] = accumulator[status] || [];
      accumulator[status].push(lead);
      return accumulator;
    }, {});

    const config = {
      New: "#60a5fa",
      Contacted: "#f59e0b",
      "In Progress": "#c084fc",
      Converted: "#34d399",
      Lost: "#ef4444",
    };

    const total = leads.length || 1;

    return Object.entries(config).map(([status, color]) => {
      const items = grouped[status] || [];
      const amount = items.reduce((sum, item) => {
        const numeric = Number(String(item.valueRaw ?? item.value).replace(/[^\d.-]/g, ""));
        return sum + (Number.isFinite(numeric) ? numeric : 0);
      }, 0);

      return {
        label: status,
        count: items.length,
        value:
          amount > 0
            ? new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(amount)
            : "-",
        color,
        bg: `${color}18`,
        border: `${color}40`,
        width: `${Math.max(18, Math.round((items.length / total) * 100))}%`,
      };
    });
  }, [leads]);

  async function handleCreateLead(form) {
    try {
      setSubmitting(true);
      setError("");

      const data = await postApi("/api/leads/create", form);

      setLeads((current) => [data.lead, ...current]);
      setStats((current) => ({
        ...current,
        total: current.total + 1,
        inProgress:
          data.lead.status === "New" || data.lead.status === "Contacted"
            ? current.inProgress + 1
            : current.inProgress,
        converted:
          data.lead.status === "Converted"
            ? current.converted + 1
            : current.converted,
        lost: data.lead.status === "Lost" ? current.lost + 1 : current.lost,
      }));
      setModalOpen(false);
      pushToast("success", "Lead added successfully.");
    } catch (submitError) {
      setError(submitError.message);
      pushToast("error", submitError.message || "Unable to create lead.");
      throw submitError;
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="dashboard-page space-y-6">
      <div className="page-intro">
        <h1 className="page-title">
          CRM <span className="brand-gradient-text">Lead Management</span>
        </h1>
        <p>Track, organize, and sync leads with Zoho Creator from one place.</p>
      </div>

      {error ? (
        <div className="glass-panel-soft rounded-2xl px-4 py-3 text-sm text-rose-500">
          {error}
        </div>
      ) : null}

      <LeadStatsBar stats={stats} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LeadTable
            leads={leads}
            loading={loading}
            onAddLead={() => setModalOpen(true)}
          />
        </div>
        <div className="lg:col-span-1">
          <LeadPipelineCard pipeline={pipeline} total={stats.total} />
        </div>
      </div>

      <Toast messages={toasts} />

      <AddLeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateLead}
        isSubmitting={submitting}
      />
    </div>
  );
}

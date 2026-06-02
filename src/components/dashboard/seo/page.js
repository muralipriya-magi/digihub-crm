"use client";

import { useState } from "react";
import SeoCheckerForm from "@/components/dashboard/seo/SeoCheckerForm";
import SeoScoreCard from "@/components/dashboard/seo/SeoScoreCard";
import SeoIssuesList from "@/components/dashboard/seo/SeoIssuesList";
import SeoKeywordTable from "@/components/dashboard/seo/SeoKeywordTable";
import Toast from "@/components/ui/Toast";
import { postApi } from "@/lib/api";

export default function SeoPage() {
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedUrl, setAnalyzedUrl] = useState("");
  const [error, setError] = useState("");
  const [toastMessages, setToastMessages] = useState([]);

  const pushToast = (type, text) => {
    const id = `${type}-${Date.now()}`;
    setToastMessages((current) => [...current, { id, type, text }]);
    window.setTimeout(() => {
      setToastMessages((current) => current.filter((toast) => toast.id !== id));
    }, 3600);
  };

  const normalizeUrl = (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      throw new Error("Please enter a website URL to analyze.");
    }

    let normalized = trimmed;
    if (!/^https?:\/\//i.test(normalized)) {
      normalized = `https://${normalized}`;
    }

    try {
      return new URL(normalized).toString();
    } catch {
      throw new Error("Enter a valid website URL, for example https://example.com.");
    }
  };

  const handleAnalyze = async (url) => {
    setIsAnalyzing(true);
    setError("");

    try {
      const validUrl = normalizeUrl(url);
      setAnalyzedUrl(new URL(validUrl).host || validUrl.replace(/^https?:\/\//, ""));

      const data = await postApi("/api/seo/analyze", { url: validUrl });
      if (!data?.analysis) {
        throw new Error("No analysis data returned.");
      }
      setAnalysis(data.analysis);
      pushToast("success", "SEO audit completed successfully.");
    } catch (analyzeError) {
      setError(analyzeError.message || "Unable to analyze SEO.");
      pushToast("error", analyzeError.message || "Unable to analyze SEO.");
      setAnalysis(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const issueList = Array.isArray(analysis?.issues)
    ? analysis.issues.map((issue, index) =>
        typeof issue === "string"
          ? {
              id: `issue-${index}`,
              title: issue,
              detail: issue,
              severity: index === 0 ? "error" : "warning",
              pages: [],
            }
          : { id: issue.id || `issue-${index}`, severity: issue.severity || "warning", ...issue }
      )
    : [];

  return (
    <div className="dashboard-page space-y-6">
      <div className="page-intro">
        <h1 className="page-title">
          SEO <span className="brand-gradient-text">Analyzer</span>
        </h1>
        <p>Audit your website and fix issues to rank higher on Google.</p>
      </div>

      {error ? (
        <div className="glass-panel-soft rounded-2xl px-4 py-3 text-sm text-rose-500">
          {error}
        </div>
      ) : null}

      <SeoCheckerForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

      {analysis ? (
        <>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <SeoScoreCard
                url={analyzedUrl || "Website"}
                analysis={analysis}
                demo={analysis.provider === "local-fallback"}
              />
            </div>
            <div className="lg:col-span-2">
              <SeoIssuesList issues={issueList} />
            </div>
          </div>

          <SeoKeywordTable />
        </>
      ) : (
        <div className="glass-panel-soft rounded-2xl p-8 text-center text-sm text-gray-500">
          {isAnalyzing
            ? "Running SEO checks. This can take a few seconds..."
            : "Enter a website URL to generate a full SEO audit and actionable recommendations."}
        </div>
      )}

      <Toast messages={toastMessages} />
    </div>
  );
}

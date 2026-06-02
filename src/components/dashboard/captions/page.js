"use client";

import { useState } from "react";
import CaptionForm from "@/components/dashboard/captions/CaptionForm";
import CaptionResults from "@/components/dashboard/captions/CaptionResults";
import CaptionHistory from "@/components/dashboard/captions/CaptionHistory";
import Toast from "@/components/ui/Toast";
import { postApi } from "@/lib/api";

export default function CaptionsPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [captions, setCaptions] = useState([]);
  const [lastInput, setLastInput] = useState(null);
  const [error, setError] = useState("");
  const [toastMessages, setToastMessages] = useState([]);

  const pushToast = (type, text) => {
    const id = `${type}-${Date.now()}`;
    setToastMessages((current) => [...current, { id, type, text }]);
    window.setTimeout(() => {
      setToastMessages((current) => current.filter((toast) => toast.id !== id));
    }, 3600);
  };

  const handleGenerate = async (input) => {
    setIsGenerating(true);
    setError("");
    setLastInput(input);

    try {
      const data = await postApi("/api/captions/generate", input);
      const results = Array.isArray(data.captions)
        ? data.captions
        : typeof data.captions === "string"
        ? [data.captions]
        : [];

      setCaptions(results.map((text, index) => ({ id: `caption-${index}`, text })));
      pushToast("success", "Captions generated successfully.");
    } catch (generateError) {
      setError(generateError.message || "Unable to generate captions.");
      pushToast("error", generateError.message || "Unable to generate captions.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    if (!lastInput) return;
    setIsGenerating(true);
    setError("");

    try {
      const data = await postApi("/api/captions/generate", lastInput);
      const results = Array.isArray(data.captions)
        ? data.captions
        : typeof data.captions === "string"
        ? [data.captions]
        : [];

      setCaptions(results.map((text, index) => ({ id: `caption-${index}`, text })));
      pushToast("success", "Captions regenerated successfully.");
    } catch (generateError) {
      setError(generateError.message || "Unable to regenerate captions.");
      pushToast("error", generateError.message || "Unable to regenerate captions.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="dashboard-page space-y-6">
      <div className="page-intro">
        <h1 className="page-title">
          AI <span className="brand-gradient-text">Caption Generator</span>
        </h1>
        <p>Generate platform-ready captions with hashtags in seconds using AI.</p>
      </div>

      {error ? (
        <div className="glass-panel-soft rounded-2xl px-4 py-3 text-sm text-rose-500">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <CaptionForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        </div>

        <div>
          {captions.length > 0 ? (
            <CaptionResults captions={captions} onRegenerate={handleRegenerate} />
          ) : (
            <div className="glass-panel-soft rounded-2xl p-8 text-center text-sm text-gray-500">
              {isGenerating ? "Generating captions, please wait..." : "Start by entering a topic to generate caption suggestions."}
            </div>
          )}
        </div>
      </div>

      <CaptionHistory />
      <Toast messages={toastMessages} />
    </div>
  );
}

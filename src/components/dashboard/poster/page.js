"use client";

import { useState } from "react";
import PosterTemplateGrid from "@/components/dashboard/poster/PosterTemplateGrid";
import PosterEditor from "@/components/dashboard/poster/PosterEditor";
import PosterPreview from "@/components/dashboard/poster/PosterPreview";
import PosterDownloadBar from "@/components/dashboard/poster/PosterDownloadBar";
import Toast from "@/components/ui/Toast";

const defaultData = {
  headline: "Diwali Mega Sale",
  subheadline: "Up to 50% off on all products",
  cta: "Shop Now",
  brand: "Ragathisri Digihub",
  font: "Poppins",
  accentColor: "#FFFFFF",
  size: "square",
};

export default function PosterPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [posterData, setPosterData] = useState(defaultData);
  const [toastMessages, setToastMessages] = useState([]);

  const pushToast = (type, text) => {
    const id = `${type}-${Date.now()}`;
    setToastMessages((current) => [...current, { id, type, text }]);
    window.setTimeout(() => {
      setToastMessages((current) => current.filter((toast) => toast.id !== id));
    }, 3600);
  };

  return (
    <div className="dashboard-page space-y-6">
      <div className="page-intro">
        <h1 className="page-title">
          Poster <span className="brand-gradient-text">Generator</span>
        </h1>
        <p>Design stunning social media posters in minutes without leaving the dashboard.</p>
      </div>

      <PosterTemplateGrid selected={selectedTemplate} onSelect={setSelectedTemplate} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PosterEditor data={posterData} onChange={setPosterData} />

        <div className="space-y-6">
          <PosterPreview templateId={selectedTemplate} data={posterData} />
          <PosterDownloadBar
            templateId={selectedTemplate}
            data={posterData}
            onDownloadSuccess={() => pushToast("success", "Poster downloaded successfully")}
          />
        </div>
      </div>

      <Toast messages={toastMessages} />
    </div>
  );
}

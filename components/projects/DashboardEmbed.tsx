"use client";

import { useState } from "react";
import { BarChart3, ExternalLink, Play } from "lucide-react";
import type { ProjectDashboard } from "@/types/project";

export default function DashboardEmbed({
  dashboard,
  githubUrl,
}: {
  dashboard: ProjectDashboard;
  githubUrl: string;
}) {
  const [active, setActive] = useState(false);

  if (dashboard.embedUrl && active) {
    return (
      <div className="animate-fade-in-up touch-pan-y overflow-hidden rounded-xl border border-line bg-white shadow-sm">
        <iframe
          src={dashboard.embedUrl}
          title={`Dashboard ${dashboard.tool}`}
          className="aspect-video w-full sm:aspect-video"
          style={{ minHeight: "220px" }}
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-surface-alt px-6 text-center">
      <BarChart3 size={28} className="text-mist" aria-hidden="true" />
      <p className="text-sm font-medium text-ink">Dashboard en {dashboard.tool}</p>
      <p className="max-w-sm text-xs text-mist">{dashboard.note}</p>
      <div className="mt-2 flex items-center gap-3">
        {dashboard.embedUrl && (
          <button
            onClick={() => setActive(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-white transition-all duration-200 hover:bg-accent-strong hover:shadow-md hover:shadow-accent/20"
          >
            <Play size={14} aria-hidden="true" />
            Abrir dashboard interactivo
          </button>
        )}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition-all duration-200 hover:border-ink hover:shadow-sm"
        >
          Ver repositorio
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

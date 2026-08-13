import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/types/project";
import Badge from "@/components/ui/Badge";
import MetricStat from "@/components/ui/MetricStat";
import DashboardEmbed from "@/components/projects/DashboardEmbed";

const blocks: { key: keyof Project; title: string }[] = [
  { key: "problem", title: "Problema de negocio" },
  { key: "architecture", title: "Arquitectura del pipeline" },
  { key: "methodology", title: "Metodología y decisiones" },
  { key: "results", title: "Resultados" },
];

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-14">
      <Link
        href="/#proyectos"
        className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a proyectos
      </Link>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag} tone="accent">
            {tag}
          </Badge>
        ))}
      </div>

      <h1 className="mt-4 font-heading text-3xl font-semibold text-ink sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate">
        {project.shortDescription}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink-soft"
        >
          <GithubIcon size={16} />
          Ver repositorio
          <ExternalLink size={14} aria-hidden="true" />
        </a>
        {project.datasetNote && (
          <span className="text-xs text-mist">{project.datasetNote}</span>
        )}
      </div>

      <div className="mt-10 grid grid-cols-3 gap-6 rounded-xl border border-line bg-white p-6">
        {project.metrics.map((metric) => (
          <MetricStat key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </div>

      <div className="mt-10">
        <DashboardEmbed dashboard={project.dashboard} githubUrl={project.githubUrl} />
      </div>

      <div className="mt-12 space-y-10">
        {blocks.map((block) => (
          <div key={block.key}>
            <h2 className="font-heading text-lg font-semibold text-ink">
              {block.title}
            </h2>
            <p className="mt-3 leading-relaxed text-slate">
              {project[block.key] as string}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <h2 className="font-heading text-sm font-semibold text-ink">
          Stack utilizado
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge key={tech} tone="neutral">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </article>
  );
}

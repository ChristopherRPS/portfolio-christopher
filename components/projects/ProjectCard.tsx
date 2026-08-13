import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/types/project";
import Badge from "@/components/ui/Badge";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg hover:shadow-ink/5">
      <div className="relative flex aspect-[16/9] flex-col items-center justify-center gap-2 overflow-hidden border-b border-line bg-surface-alt">
        {project.thumbnailUrl ? (
          <Image
            src={project.thumbnailUrl}
            alt={`Captura del dashboard de ${project.title}`}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        ) : (
          <>
            <BarChart3 size={24} className="text-mist" aria-hidden="true" />
            <span className="text-xs text-mist">{project.dashboard.tool}</span>
          </>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-sm">
          {project.dashboard.tool}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} tone="accent">
              {tag}
            </Badge>
          ))}
        </div>

        <h3 className="mt-3 font-heading text-base font-semibold text-ink transition-colors duration-200 group-hover:text-accent-strong">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex gap-6 border-t border-line pt-4">
          {project.metrics.slice(0, 2).map((metric) => (
            <div key={metric.label}>
              <div className="font-mono text-sm font-medium text-accent-strong">
                {metric.value}
              </div>
              <div className="text-xs text-mist">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <Link
            href={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-accent-strong transition-all duration-200 hover:gap-1.5 hover:underline"
          >
            Ver caso completo
            <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Repositorio en GitHub"
            className="text-mist transition-colors duration-200 hover:text-ink"
          >
            <GithubIcon size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}

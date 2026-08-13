import { getProjects } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectsGrid() {
  const projects = getProjects();

  return (
    <section id="proyectos" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading
        eyebrow="Proyectos destacados"
        title="Pipelines, modelos y dashboards de punta a punta"
        description="Cada proyecto va desde la ingesta de datos crudos hasta un dashboard ejecutivo, pasando por decisiones de modelado explicadas en términos de negocio."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

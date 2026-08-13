import fs from "fs";
import path from "path";
import type { Project, ExperienceItem, SkillGroup } from "@/types/project";

const projectsDir = path.join(process.cwd(), "content/projects");

export function getProjects(): Project[] {
  const files = fs.readdirSync(projectsDir).filter((f) => f.endsWith(".json"));
  const projects = files.map((file) => {
    const raw = fs.readFileSync(path.join(projectsDir, file), "utf-8");
    return JSON.parse(raw) as Project;
  });
  return projects.sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getExperience(): ExperienceItem[] {
  const raw = fs.readFileSync(
    path.join(process.cwd(), "content/experience.json"),
    "utf-8"
  );
  return JSON.parse(raw) as ExperienceItem[];
}

export function getSkills(): SkillGroup[] {
  const raw = fs.readFileSync(
    path.join(process.cwd(), "content/skills.json"),
    "utf-8"
  );
  return JSON.parse(raw) as SkillGroup[];
}

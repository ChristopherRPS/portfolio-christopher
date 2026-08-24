export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectDashboard {
  tool: "Power BI" | "Tableau Public" | "Metabase" | "Databricks Workflow" | "Terraform + Azure" | "Ninguno";
  embedUrl?: string;
  note: string;
}

export interface Project {
  slug: string;
  thumbnailUrl?: string;
  title: string;
  shortDescription: string;
  problem: string;
  architecture: string;
  methodology: string;
  results: string;
  metrics: ProjectMetric[];
  tech: string[];
  tags: string[];
  githubUrl: string;
  datasetNote?: string;
  dashboard: ProjectDashboard;
  order: number;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  achievements: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

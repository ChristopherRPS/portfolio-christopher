import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://christopherperez.dev";
  const projectRoutes = getProjects().map((project) => ({
    url: `${base}/proyectos/${project.slug}`,
    lastModified: new Date(),
  }));

  return [{ url: base, lastModified: new Date() }, ...projectRoutes];
}

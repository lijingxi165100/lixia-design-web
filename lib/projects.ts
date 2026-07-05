import { projectCategories, projects } from "@/data/projects";

export function getAllProjects() {
  return projects;
}

export function getProjectCategories() {
  return projectCategories;
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

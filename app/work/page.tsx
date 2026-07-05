import { ProjectFilter } from "@/components/ProjectFilter";
import { getAllProjects, getProjectCategories } from "@/lib/projects";

export default function WorkPage() {
  const projects = getAllProjects();
  const categories = getProjectCategories();

  return (
<main className="flex w-full flex-1 flex-col px-[2em] py-16 sm:py-24">
        <ProjectFilter projects={projects} categories={categories} />
    </main>
  );
}

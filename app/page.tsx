import { HeroSlogan } from "@/components/HeroSlogan";
import { ProjectFilter } from "@/components/ProjectFilter";
import { getAllProjects, getProjectCategories } from "@/lib/projects";

export default function HomePage() {
  const projects = getAllProjects();
  const categories = getProjectCategories();

  return (
    <main className="flex w-full flex-1 flex-col px-[2em] pt-28 pb-20 sm:pt-36 sm:pb-24">
      <section className="flex min-h-[34vh] w-full items-end justify-end">
        <HeroSlogan />
      </section>

      <section className="mt-12 sm:mt-14">
        <ProjectFilter projects={projects} categories={categories} />
      </section>
    </main>
  );
}

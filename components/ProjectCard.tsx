import Link from "next/link";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="border-t border-neutral-200 py-6">
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className="grid gap-5 sm:grid-cols-[160px_1fr]">
          {project.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              className="h-auto w-full"
            />
          ) : null}
          <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-medium text-neutral-950">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-neutral-600">
                  {project.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

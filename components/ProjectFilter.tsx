"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type {
  Project,
  ProjectCategory,
  ProjectCategoryOption,
} from "@/types/project";

type FilterValue = "ALL" | ProjectCategory;

type ProjectFilterProps = {
  projects: Project[];
  categories: ProjectCategoryOption[];
};

function useColumnCount() {
  const [columnCount, setColumnCount] = useState(3);

  useEffect(() => {
    const updateColumnCount = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setColumnCount(3);
      } else if (window.matchMedia("(min-width: 640px)").matches) {
        setColumnCount(2);
      } else {
        setColumnCount(1);
      }
    };

    updateColumnCount();
    window.addEventListener("resize", updateColumnCount);

    return () => {
      window.removeEventListener("resize", updateColumnCount);
    };
  }, []);

  return columnCount;
}

function getProjectRows(projects: Project[], columnCount: number) {
  const rows: Project[][] = [];

  for (let index = 0; index < projects.length; index += columnCount) {
    rows.push(projects.slice(index, index + columnCount));
  }

  return rows;
}

function ProjectGridCard({ project }: { project: Project }) {
  return (
    <article>
      <Link href={`/projects/${project.slug}`} className="block">
        {project.coverImage ? (
          <div className="group mb-4 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              className="h-auto w-full transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]"
            />
          </div>
        ) : null}
        <h2 className="text-lg font-medium text-neutral-950">
          {project.title}
        </h2>
        <p className="mt-2 text-sm text-neutral-500">{project.year}</p>
        <p className="mt-2 text-sm leading-6 text-neutral-600">
          {project.summary}
        </p>
      </Link>
    </article>
  );
}

function ProjectGridRow({ projects }: { projects: Project[] }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isEnhanced, setIsEnhanced] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !rowRef.current) {
      return;
    }

    const row = rowRef.current;
    setIsEnhanced(true);
    setIsVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(row);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={rowRef}
      className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 ${
        isEnhanced
          ? "transition-[opacity,transform] duration-700 ease-out"
          : ""
      }`}
      style={
        isEnhanced
          ? {
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(16px)",
            }
          : undefined
      }
    >
      {projects.map((project) => (
        <ProjectGridCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

export function ProjectFilter({ projects, categories }: ProjectFilterProps) {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("ALL");
  const columnCount = useColumnCount();
  const filterOptions = [
    { value: "ALL", label: "All" },
    ...categories,
  ] satisfies Array<{ value: FilterValue; label: string }>;

  const visibleProjects = useMemo(() => {
    if (activeCategory === "ALL") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const projectRows = useMemo(
    () => getProjectRows(visibleProjects, columnCount),
    [columnCount, visibleProjects],
  );

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-neutral-500"
        aria-label="Project categories"
      >
        {filterOptions.map((option, index) => (
          <span key={option.value} className="flex items-center gap-x-2">
            {index > 0 ? <span aria-hidden="true">|</span> : null}
            <button
              type="button"
              aria-pressed={activeCategory === option.value}
              onClick={() => setActiveCategory(option.value)}
              className={
                activeCategory === option.value
                  ? "text-neutral-950"
                  : "text-neutral-500"
              }
            >
              {option.label}
            </button>
          </span>
        ))}
      </div>

      {visibleProjects.length ? (
        <div className="space-y-12">
          {projectRows.map((row) => (
            <ProjectGridRow
              key={row.map((project) => project.slug).join("-")}
              projects={row}
            />
          ))}
        </div>
      ) : (
        <p className="border-t border-neutral-200 py-6 text-sm text-neutral-500">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}

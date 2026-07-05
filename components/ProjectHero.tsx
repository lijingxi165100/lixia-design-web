import type { ReactNode } from "react";
import { cn } from "@/lib/classNames";

type ProjectHeroProps = {
  statement: string;
  children?: ReactNode;
  className?: string;
  statementClassName?: string;
  contentClassName?: string;
};

export function ProjectHero({
  statement,
  children,
  className,
  statementClassName,
  contentClassName,
}: ProjectHeroProps) {
  return (
    <section className={cn("space-y-16", className)}>
      <div className={cn("grid gap-16 lg:grid-cols-[1.1fr_0.9fr]", contentClassName)}>
        <h1
          className={cn(
            "max-w-4xl text-5xl font-medium leading-none text-neutral-950 sm:text-6xl",
            statementClassName,
          )}
        >
          {statement}
        </h1>
        {children ? <div className="space-y-12">{children}</div> : null}
      </div>
    </section>
  );
}

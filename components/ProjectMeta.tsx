import { cn } from "@/lib/classNames";

type ProjectMetaItem = {
  label: string;
  values?: string[];
};

type ProjectMetaProps = {
  items: ProjectMetaItem[];
  className?: string;
  itemClassName?: string;
};

export function ProjectMeta({ items, className, itemClassName }: ProjectMetaProps) {
  return (
    <dl className={cn("grid gap-6 sm:grid-cols-3", className)}>
      {items.map((item) => (
        <div key={item.label} className={itemClassName}>
          <dt className="text-sm text-neutral-500">{item.label}</dt>
          <dd className="mt-3 space-y-1 text-sm text-neutral-950">
            {item.values?.length ? (
              item.values.map((value) => <div key={value}>{value}</div>)
            ) : (
              <div>To be added</div>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

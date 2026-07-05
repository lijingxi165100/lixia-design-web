type PageShellProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
};

export function PageShell({ eyebrow, title, intro, children }: PageShellProps) {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-16 sm:px-8">
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className="mb-3 text-sm font-medium text-neutral-500">{eyebrow}</p>
        ) : null}
        <h1 className="text-3xl font-semibold text-neutral-950">{title}</h1>
        {intro ? (
          <p className="mt-5 text-base leading-7 text-neutral-700">{intro}</p>
        ) : null}
      </div>
      {children ? <div className="mt-12">{children}</div> : null}
    </main>
  );
}

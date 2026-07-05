const awards = [
  {
    year: "2025",
    recognition: "iF Design Award, User Experience",
    project: "Ocean X",
  },
  {
    year: "2025",
    recognition: "iF Design Award, Professional Concept",
    project: "Shipping Analytics",
  },
  {
    year: "2023",
    recognition: "iF Design Award, User Experience",
    project: "Wind Analytics",
  },
  {
    year: "2023",
    recognition: "iF Design Award, Professional Concept",
    project: "Soliga+",
  },
  {
    year: "2022",
    recognition: "iF Design Award, User Experience",
    project: "Empower Tracking",
  },
  {
    year: "2022",
    recognition: "UX Design Awards Nominee",
    project: "Empower Tracking",
  },
  {
    year: "2022",
    recognition: "Red Dot Design Concept Award Finalist",
    project: "Empower Product Passport",
  },
  {
    year: "2022",
    recognition: "Red Dot Design Concept Award Finalist",
    project: "Soliga+",
  },
  {
    year: "2022",
    recognition: "A' Design Award, UX Design Runner-Up",
    project: "Empower Tracking",
  },
];

const talks = [
  {
    year: "2022",
    venue: "Zhejiang Sci-Tech University",
  },
  {
    year: "2022",
    venue: "Central Academy of Fine Arts",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-20 sm:px-8 sm:py-28">
      <section className="grid gap-10  pt-8 md:grid-cols-[1fr_2fr]">
        <h1 className="text-sm font-medium text-neutral-500">About</h1>
        <div className="space-y-8">
  <p className="text-base leading-8 text-neutral-700">
    Li Xia is a Lead Product Designer based in Norway, specializing in UX/UI and SaaS product design.
  </p>

  <p className="text-base leading-8 text-neutral-700">
    Her work bridges thoughtful user experiences with clean, scalable interfaces,
    transforming complex systems into intuitive digital products. She is particularly
    interested in designing for technology, sustainability, and data-driven products
    where design helps people understand complexity.
  </p>
</div>
      </section>

      <section className="mt-28 grid gap-10  pt-8 md:grid-cols-[1fr_2fr]">
        <h2 className="text-sm font-medium text-neutral-500">
          Selected Awards
        </h2>
        <div className=" ">
          {awards.map((award) => (
            <div
              key={`${award.year}-${award.recognition}-${award.project}`}
              className="grid gap-2 py-4 text-sm leading-6 sm:grid-cols-[72px_1fr]"
            >
              <p className="text-neutral-500">{award.year}</p>
              <p className="text-neutral-950">
                {award.recognition} — {award.project}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-28 grid gap-10  pt-8 md:grid-cols-[1fr_2fr]">
        <h2 className="text-sm font-medium text-neutral-500">Talks</h2>
        <div className="divide-y divide-neutral-200">
          {talks.map((talk) => (
            <div
              key={`${talk.year}-${talk.venue}`}
              className="grid gap-2 py-4 text-sm leading-6 sm:grid-cols-[72px_1fr]"
            >
              <p className="text-neutral-500">{talk.year}</p>
              <p className="text-neutral-950">{talk.venue}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

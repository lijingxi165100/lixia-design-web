/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ProjectHero } from "@/components/ProjectHero";
import { ProjectMeta } from "@/components/ProjectMeta";
import { ProjectPageScrollReveal } from "@/components/ProjectPageScrollReveal";

export const metadata: Metadata = {
  title: "Analytics platform for the offshore wind | Lixia Design",
  description:
    "An analytics platform for offshore wind development, helping teams explore spatial data, monitor project activity, and make informed decisions throughout the planning process.",
};

export default function WindFarmProjectPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1550px] flex-1 flex-col px-6 py-16 sm:px-8 sm:py-24">
      <ProjectPageScrollReveal />

      <ProjectHero statement="A comprehensive analytics platform that structures the global offshore wind market and provides high-quality data">
        <div className="space-y-6 text-lg leading-7 text-neutral-700">
          <p>
            Wind Analytics provides exclusive offshore wind-related news,
            commentary, and data that benefit stakeholders including wind farm
            developers, vessel operators, and equipment manufacturers, helping
            them better optimize their operations.
          </p>
          <p>
            By closing the knowledge gap, Wind Analytics encourages businesses
            at different levels to be part of the offshore wind industry,
            generate more green energy, boost the renewable energy industry, and
            act against climate change.
          </p>
        </div>

        <ProjectMeta
          items={[
            {
              label: "Product type",
              values: [
                "B2B",
                "SaaS product",
                "Analytical tool",
                "Data visualization",
              ],
            },
            {
              label: "Capabilities",
              values: [
                "UX strategy",
                "UX research",
                "UX/UI Design",
                "Prototyping",
                "Usability testing",
                "Design System",
              ],
            },
            {
              label: "Design awards",
              values: ["iF Design Award 2023"],
            },
          ]}
        />
      </ProjectHero>

      <figure className="mt-28 w-full">
        <img
          src="/project/wind-farm/hero.png"
          alt="Wind Analytics hero"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Business opportunity
          </h2>
        </div>
        <div className="space-y-6">
          <p>
            This project is driven by a forward-looking vision aligned with
            Europe&apos;s energy and environmental priorities. With the EU&apos;s
            increasingly stringent carbon emission targets and the growing
            demand for renewable energy sources, wind power is rapidly becoming
            a cornerstone of the continent&apos;s energy transition. Recognizing
            this market potential, the company is investing in a data-driven
            solution to support the development of wind energy across Europe and
            globally.
          </p>
          <p>
            Currently, the wind development market faces several inefficiencies.
            Project-related information is often scattered across multiple
            sources, requiring developers to spend a significant amount of time
            searching for relevant data. In addition, there is no centralized
            platform for connecting with suppliers, which slows down
            communication and decision-making.
          </p>
          <p>
            The Wind Analytics project addresses these challenges by offering an
            all-in-one consulting and data platform. It provides stage-specific
            insights and streamlines access to key information and stakeholders,
            helping wind developers plan more effectively, bid more
            competitively, and engage with suppliers more efficiently.
          </p>
        </div>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/wind-farm/background.webp"
          alt="Offshore wind farm background"
          className="h-auto w-full"
        />
      </figure>

      <figure className="mx-auto mt-20 w-full max-w-6xl">
        <img
          src="/project/wind-farm/overview.png"
          alt="Wind Analytics ideation map"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Design challenge
          </h2>
        </div>
        <div className="space-y-6">
          <p>
            The platform covers all key stages of the wind farm lifecycle, from
            tendering and bidding rounds to installation, operation, and
            decommissioning. This broad scope involves numerous steps,
            stakeholders, and complex data.
          </p>
          <p>
            The main challenge was to make this large-scale, multi-layered
            information accessible and actionable for different user types and
            use cases.
          </p>
        </div>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/wind-farm/process1.png"
          alt="Wind Analytics analysis map"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Approaches</h2>
        </div>
        <div className="space-y-6">
          <p>
            Through a series of UX workshops with the core team, I mapped out
            the full lifecycle, identified key personas, and defined their
            needs. A major part of the work involved organizing scattered
            information and establishing a clear structure.
          </p>
          <p>
            Our solution centered on an interactive map that visualizes all
            relevant data layers, enabling users to easily navigate across
            stages and access the right level of detail.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/wind-farm/process2.png"
          alt="Wind Analytics key steps"
          className="h-auto w-full"
        />
        <img
          src="/project/wind-farm/process3.png"
          alt="Wind Analytics user journey map"
          className="h-auto w-full"
        />
        <img
          src="/project/wind-farm/process4.png"
          alt="Wind Analytics persona workshop takeaway"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Solution</h2>
        </div>
        <div className="space-y-6">
          <p>
            The product brings offshore wind market information into a
            structured analytics platform, using interactive maps,
            lifecycle-based views, and data visualization to help users navigate
            complex market information and make better decisions.
          </p>
        </div>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/wind-farm/product%20.png"
          alt="Wind Analytics product view"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Results</h2>
        </div>
        <div>
          <p>
            The project received strong positive feedback internally. The design
            also received the prestigious iF Design Award 2023, recognizing its
            functionality, usability, and impact.
          </p>
        </div>
      </section>
    </main>
  );
}

/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ProjectHero } from "@/components/ProjectHero";
import { ProjectMeta } from "@/components/ProjectMeta";
import { ProjectPageScrollReveal } from "@/components/ProjectPageScrollReveal";

export const metadata: Metadata = {
  title: "SaaS-based analytics tool for shipping | Lixia Design",
  description:
    "Fleet intelligence platform helping operators benchmark voyages, analyze performance, and reduce operational costs.",
};

export default function ShippingProjectPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1550px] flex-1 flex-col px-6 py-16 sm:px-8 sm:py-24">
      <ProjectPageScrollReveal />

      <ProjectHero statement="A leading voyage benchmarking tool for comparing voyages across shipping lines">
        <div className="space-y-6 text-lg leading-7 text-neutral-700">
          <p>
            Esgian Shipping Analytics offers detailed voyage and emission data,
            enabling users to quickly understand market trends, calculate
            emissions and ETS costs for completed voyages, and generate reports.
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
              values: ["iF Design Award 2025"],
            },
          ]}
        />
      </ProjectHero>

      <figure className="mt-28 w-full">
        <img
          src="/project/shipping/hero.png"
          alt="Shipping Analytics hero"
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
            To reduce emissions, the EU has introduced the ETS policy for
            shipping. Industry stakeholders are now seeking tools and insights
            to optimize their fleets, cut emissions, and reduce ETS-related
            costs.
          </p>
          <p>
            The Esgian shipping team focuses on a niche market, aiming to build
            a leading benchmarking tool for shipping clients. The tool provides
            actionable insights on voyages, emissions, and ETS costs for RoRo
            and MPP shipping.
          </p>
        </div>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/shipping/background.jpeg"
          alt="Shipping Analytics background"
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
            The task was to redesign the existing website and introduce new
            features. The structure of the current website could no longer
            accommodate the team&apos;s ever-expanding features and
            functionalities.
          </p>
          <p>
            The design challenge was to propose a more scalable structure and
            clear navigation system, along with improved data visualization to
            effectively present complex information.
          </p>
          <p>
            The information encompassed four main information assets: voyage,
            port, operator, and vessel. It aimed to provide relevant information
            to primary users including operators and cargo owners.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Approaches</h2>
        </div>
        <div className="space-y-6">
          <p>
            The design process was intensive and rapid, including research,
            wireframing, prototyping, testing, and validation, both internally
            and through client meetings.
          </p>
          <p>
            A key part of the approach was creating a scalable information
            structure for voyage, port, operator, and vessel data. The work
            focused on making complex shipping and emissions data easier to
            navigate, compare, and turn into actionable insight.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Access real-time data and generate graphs or reports.</li>
            <li>Stay updated with the latest market trends.</li>
            <li>
              Compare horizontally and vertically to position themselves on the
              competitive map.
            </li>
            <li>Simulate parameters to explore the optimal solution.</li>
          </ul>
        </div>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/shipping/process1.png"
          alt="Shipping Analytics lifecycle map"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Solution</h2>
        </div>
        <div className="space-y-6">
          <p>
            The final product direction introduced clearer navigation, improved
            data visualization, and reporting tools that support voyage
            benchmarking, emissions calculation, ETS cost analysis, and market
            comparison.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/shipping/product1.png"
          alt="Shipping Analytics product screen 1"
          className="h-auto w-full"
        />
        <img
          src="/project/shipping/product2.png"
          alt="Shipping Analytics product screen 2"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Results</h2>
        </div>
        <div>
          <p>
            The project received strong positive feedback internally. The design
            also received the prestigious iF Design Award 2025, recognizing its
            functionality, usability, and impact.
          </p>
        </div>
      </section>
    </main>
  );
}

/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ProjectHero } from "@/components/ProjectHero";
import { ProjectMeta } from "@/components/ProjectMeta";
import { ProjectPageScrollReveal } from "@/components/ProjectPageScrollReveal";

export const metadata: Metadata = {
  title: "Ocean X | Lixia Design",
  description:
    "ESG analytics platform for drilling companies to monitor emissions, optimize operations, and automate sustainability reporting.",
};

export default function OceanXProjectPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1550px] flex-1 flex-col px-6 py-16 sm:px-8 sm:py-24">
      <ProjectPageScrollReveal />

      <ProjectHero statement="Reduce energy and emissions through actionable insights">
        <div className="space-y-6 text-lg leading-7 text-neutral-700">
          <p>
            Ocean X is an innovative platform built by Esgian for the Oil &amp;
            Gas sector. It is designed to help operators and rig companies
            reduce energy consumption and emissions. The product places a strong
            emphasis on data visualization, allowing users to monitor, analyze,
            compare, and simulate data to gain actionable insights.
          </p>
          <p>
            I was the lead product designer, working closely with the core team
            to build the product from 0 - 1 through a thorough design process.
            This is a long-term, ongoing project, with a total design time of
            approximately 9 months so far.
          </p>
        </div>

        <ProjectMeta
          items={[
            {
              label: "Product type",
              values: ["B2B", "SaaS product", "Data visualization", "Dashboard"],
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
          src="/project/oceanx/hero.png"
          alt="Ocean X hero"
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
            With the EU&apos;s latest ESG directives setting stricter
            requirements for sustainability reporting, companies face growing
            pressure to measure and reduce their environmental footprint. Ocean X
            was designed to meet this challenge, providing the oil and gas
            industry with powerful tools to visualize data, track performance,
            and make informed decisions that align with ESG goals.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/oceanx/background1.png"
          alt="Ocean X offshore rig context"
          className="h-auto w-full"
        />
        <img
          src="/project/oceanx/background2.png"
          alt="Ocean X technology context"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">
            Design challenge
          </h2>
        </div>
        <div className="space-y-6">
          <p>
            Working closely with the core team, I led the design process for
            Ocean X built entirely from scratch. As it was a pioneering solution
            with few comparable products in the market, this required a deep
            understanding of a highly complex context in order to deliver a
            product that feels simple and intuitive to use.
          </p>
          <p>
            While SaaS products are inherently complex, the platform is heavily
            focused on data visualization. Therefore, providing precise
            information and ensuring ease of use is key to its success.
          </p>
          <p>
            A big part of my role as a designer was to define user needs,
            clarify the purpose of the dashboard, extract relevant information,
            determine the optimal interactions, and design the most effective
            way to present data. I also collaborated closely with the front-end
            team to figure out implementable solutions that balance usability
            and technical feasibility.
          </p>
        </div>
      </section>

      <figure className="mx-auto mt-12 w-full max-w-6xl">
        <img
          src="/project/oceanx/challenge.png"
          alt="Ocean X product use case"
          className="h-auto w-full"
        />
      </figure>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Approaches</h2>
        </div>
        <div className="space-y-6">
          <p>
            The design journey involved strategic brainstorming and workshops,
            translating abstract concepts into tangible solutions, prioritizing
            core features, and rapidly iterating to deliver a functional and
            intuitive product.
          </p>
          <p>
            The process adopted a user-centered design approach, aiming to gain
            a holistic understanding of the big picture by mapping out the
            lifecycle map, stakeholder map, personas, and user journeys. Since
            this was a brand-new project, I leveraged information architecture
            and user flows to create clear navigation and ensure the product
            could scale effectively.
          </p>
          <p>
            This project is not a one-off initiative, but rather a multi-phase,
            evolving product. To deliver the most effective design proposals,
            different design methods were applied at different stages.
          </p>
          <p>
            As the product matured and required more detailed refinement, we
            conducted in-depth research to better understand the client
            organizations. This involved mapping the internal hierarchy of the
            users&apos; companies and gaining insights into their roles,
            workflows, and responsibilities. These findings enabled us to refine
            the design to meet real-world operational needs more precisely.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/oceanx/designprocess1.png"
          alt="Ocean X user journey map"
          className="h-auto w-full"
        />
        <img
          src="/project/oceanx/designprocess2.png"
          alt="Ocean X internal hierarchy map"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Solution</h2>
        </div>
        <div className="space-y-6">
          <p>
            The final product direction brings core energy and emissions data
            into a cleaner interface system, balancing high-level orientation
            with detailed interaction moments.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-12 grid w-full max-w-6xl gap-12">
        <img
          src="/project/oceanx/Solution1.png"
          alt="Ocean X monitor and analytics"
          className="h-auto w-full"
        />
        <img
          src="/project/oceanx/Solution2.png"
          alt="Ocean X baseline comparison"
          className="h-auto w-full"
        />
        <img
          src="/project/oceanx/Solution3.gif"
          alt="Ocean X product animation"
          className="h-auto w-full"
        />
        <img
          src="/project/oceanx/Solution4.png"
          alt="Ocean X simulation"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto mt-28 grid max-w-6xl gap-12 text-base leading-7 text-neutral-800 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-sm font-medium text-neutral-500">Results</h2>
        </div>
        <div>
          <p>
            The platform is currently in pilot with multiple drilling companies
            in Norway and the Middle East and has won the iF Design Award 2025,
            demonstrating recognition from both users and the industry.
          </p>
        </div>
      </section>
    </main>
  );
}
